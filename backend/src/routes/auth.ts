import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { config } from "../config.js";
import { prisma } from "../db.js";
import { escapeHtml, sendMail } from "../mailer.js";
import { getDummyHash, hashPassword, verifyPassword } from "../security/password.js";
import { consumeResetToken, createResetToken, findValidReset } from "../security/reset.js";
import { SESSION_COOKIE, createSession, destroySession, findSessionUser } from "../security/session.js";

const loginSchema = z
  .object({ email: z.string().trim().toLowerCase().email().max(190), password: z.string().min(1).max(200) })
  .strict();

const forgotSchema = z.object({ email: z.string().trim().toLowerCase().email().max(190) }).strict();
const tokenSchema = z.object({ token: z.string().min(20).max(128) }).strict();
const resetSchema = z
  .object({ token: z.string().min(20).max(128), password: z.string().min(8).max(200) })
  .strict();

const MAX_FAILS = 5;
const LOCK_MINUTES = 15;

export async function authRoutes(app: FastifyInstance) {
  app.post(
    "/login",
    { config: { rateLimit: { max: 10, timeWindow: "15 minutes" } } },
    async (req, reply) => {
      const parsed = loginSchema.safeParse(req.body);
      // Message identique pour toute erreur : on ne dit jamais « e-mail inconnu » (OWASP A07).
      const fail = () => reply.code(401).send({ error: "Identifiants incorrects" });
      if (!parsed.success) return fail();

      const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
      if (!user || !user.actif) {
        await verifyPassword(await getDummyHash(), parsed.data.password);
        return fail();
      }
      if (user.lockedUntil && user.lockedUntil > new Date()) return fail();

      const ok = await verifyPassword(user.passwordHash, parsed.data.password);
      if (!ok) {
        const fails = user.failedLogins + 1;
        await prisma.user.update({
          where: { id: user.id },
          data: {
            failedLogins: fails >= MAX_FAILS ? 0 : fails,
            lockedUntil: fails >= MAX_FAILS ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null,
          },
        });
        await prisma.auditLog.create({ data: { userId: user.id, action: "login_failed", ip: req.ip.slice(0, 45) } });
        return fail();
      }

      await prisma.user.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null } });
      const { token, expiresAt } = await createSession(user.id, req.ip, req.headers["user-agent"]);
      await prisma.auditLog.create({ data: { userId: user.id, action: "login", ip: req.ip.slice(0, 45) } });

      reply.setCookie(SESSION_COOKIE, token, {
        httpOnly: true, // inaccessible au JavaScript (anti-vol par XSS)
        secure: config.isProd, // HTTPS uniquement en production
        sameSite: "lax", // protège contre le CSRF
        path: "/",
        expires: expiresAt,
        ...(config.COOKIE_DOMAIN ? { domain: config.COOKIE_DOMAIN } : {}),
      });
      return { ok: true, user: { fullname: user.fullname, role: user.role } };
    },
  );

  app.post("/logout", async (req, reply) => {
    await destroySession(req.cookies[SESSION_COOKIE]);
    reply.clearCookie(SESSION_COOKIE, { path: "/", ...(config.COOKIE_DOMAIN ? { domain: config.COOKIE_DOMAIN } : {}) });
    return { ok: true };
  });

  app.get("/me", async (req, reply) => {
    const user = await findSessionUser(req.cookies[SESSION_COOKIE]);
    if (!user) return reply.code(401).send({ error: "Non authentifié" });
    return { fullname: user.fullname, role: user.role };
  });

  // ---------- Mot de passe oublié ----------
  // Réponse identique que le compte existe ou non (pas d'énumération, OWASP A07),
  // et l'e-mail part en arrière-plan pour que le temps de réponse ne trahisse rien.
  app.post(
    "/forgot",
    { config: { rateLimit: { max: 3, timeWindow: "15 minutes" } } },
    async (req, reply) => {
      const parsed = forgotSchema.safeParse(req.body);
      if (!parsed.success) return reply.code(400).send({ error: "E-mail invalide" });
      if (!config.ADMIN_URL) {
        req.log.error("ADMIN_URL absent : lien de réinitialisation impossible");
        return reply.code(503).send({ error: "Service indisponible" });
      }

      const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
      if (user?.actif) {
        const ip = req.ip.slice(0, 45);
        void (async () => {
          const token = await createResetToken(user.id);
          const lien = `${config.ADMIN_URL!.replace(/\/$/, "")}/reinitialiser?token=${token}`;
          await sendMail({
            to: user.email,
            subject: "WomanCode : réinitialisation de votre mot de passe",
            text: `Bonjour ${user.fullname},\n\nPour choisir un nouveau mot de passe, ouvrez ce lien (valable 30 minutes, une seule fois) :\n${lien}\n\nSi vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail : votre mot de passe reste inchangé.\n\nL'équipe WomanCode`,
            html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#12261b">
<h2 style="color:#1f9d55">Réinitialisation du mot de passe</h2>
<p>Bonjour ${escapeHtml(user.fullname)},</p>
<p>Pour choisir un nouveau mot de passe, cliquez sur le bouton ci-dessous. Le lien est valable <strong>30 minutes</strong> et ne sert qu'une fois.</p>
<p style="margin:28px 0"><a href="${escapeHtml(lien)}" style="background:#1f9d55;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Choisir un nouveau mot de passe</a></p>
<p style="color:#5b6b62;font-size:13px">Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail : votre mot de passe reste inchangé.</p>
</div>`,
          });
          await prisma.auditLog.create({ data: { userId: user.id, action: "password_reset_request", ip } });
        })().catch((err) => req.log.error(err, "Envoi du lien de réinitialisation impossible"));
      }
      return { ok: true };
    },
  );

  // Vérifie un lien avant d'afficher le formulaire (lien expiré ou déjà utilisé).
  app.post(
    "/reset/verify",
    { config: { rateLimit: { max: 20, timeWindow: "15 minutes" } } },
    async (req, reply) => {
      const parsed = tokenSchema.safeParse(req.body);
      if (!parsed.success || !(await findValidReset(parsed.data.token))) {
        return reply.code(400).send({ error: "Lien invalide ou expiré" });
      }
      return { ok: true };
    },
  );

  app.post(
    "/reset",
    { config: { rateLimit: { max: 10, timeWindow: "15 minutes" } } },
    async (req, reply) => {
      const parsed = resetSchema.safeParse(req.body);
      if (!parsed.success) return reply.code(400).send({ error: "Mot de passe invalide (8 caractères minimum)" });

      const passwordHash = await hashPassword(parsed.data.password);
      const userId = await consumeResetToken(parsed.data.token, passwordHash);
      if (!userId) return reply.code(400).send({ error: "Lien invalide ou expiré" });

      await prisma.auditLog.create({ data: { userId, action: "password_reset", ip: req.ip.slice(0, 45) } });
      return { ok: true };
    },
  );
}
