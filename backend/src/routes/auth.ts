import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { config } from "../config.js";
import { prisma } from "../db.js";
import { getDummyHash, verifyPassword } from "../security/password.js";
import { SESSION_COOKIE, createSession, destroySession, findSessionUser } from "../security/session.js";

const loginSchema = z
  .object({ email: z.string().trim().toLowerCase().email().max(190), password: z.string().min(1).max(200) })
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
}
