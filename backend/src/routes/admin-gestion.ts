import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { prisma } from "../db.js";
import { hashPassword, verifyPassword } from "../security/password.js";
import { SESSION_COOKIE } from "../security/session.js";
import { createHash } from "node:crypto";

// Gestion : médias, newsletter, mon compte (tous les rôles) ; utilisateurs et
// journal d'audit (ADMIN uniquement). Monté sous /api/admin, session déjà vérifiée.

const PAGE_SIZE = 10;
const pageSchema = z.object({
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
});
const idSchema = z.object({ id: z.coerce.number().int().positive() });

const audit = (req: FastifyRequest, action: string, entity: string | null, entityId: number | null) =>
  prisma.auditLog.create({
    data: {
      userId: req.adminUser?.id,
      action,
      entity,
      entityId: entityId === null ? null : String(entityId),
      ip: req.ip.slice(0, 45),
    },
  });

const adminSeulement = async (req: FastifyRequest, reply: FastifyReply) => {
  if (req.adminUser?.role !== "ADMIN") return reply.code(403).send({ error: "Réservé aux administrateurs" });
};

// ---------- Médias ----------
// Le fichier est écrit sur disque par le serveur Next.js (qui le sert ensuite) ;
// l'API ne garde que sa fiche. Chemin imposé : /uploads/<nom aléatoire>.<ext>.
const mediaSchema = z
  .object({
    nom: z.string().trim().min(1).max(255),
    chemin: z.string().regex(/^\/uploads\/[a-z0-9-]{8,80}\.(jpg|png|webp|gif|mp4|webm|mov)$/),
    mime: z.enum(["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/webm", "video/quicktime"]),
    taille: z.number().int().min(1).max(300 * 1024 * 1024),
  })
  .strict();

// ---------- Utilisateurs ----------
const motDePasse = z.string().min(8, "Mot de passe : 8 caractères minimum").max(200);
const nouvelUtilisateur = z
  .object({
    fullname: z.string().trim().min(1, "Nom obligatoire").max(120),
    email: z.string().trim().toLowerCase().email("E-mail invalide").max(190),
    role: z.enum(["ADMIN", "EDITEUR"]),
    password: motDePasse,
  })
  .strict();
const majUtilisateur = z
  .object({
    fullname: z.string().trim().min(1).max(120).optional(),
    role: z.enum(["ADMIN", "EDITEUR"]).optional(),
    actif: z.boolean().optional(),
  })
  .strict();
const changementMdp = z.object({ actuel: z.string().min(1).max(200), nouveau: motDePasse }).strict();

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
const premiereErreur = (e: z.ZodError) => e.issues[0]?.message ?? "Données invalides";

export async function adminGestionRoutes(app: FastifyInstance) {
  // ======== Médias ========
  app.get("/medias", async (req, reply) => {
    const p = pageSchema.safeParse(req.query);
    if (!p.success) return reply.code(400).send({ error: "Filtres invalides" });
    const where = p.data.q ? { nom: { contains: p.data.q } } : {};
    const [total, items] = await Promise.all([
      prisma.media.count({ where }),
      prisma.media.findMany({ where, orderBy: { id: "desc" }, skip: (p.data.page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    ]);
    return { items, total, page: p.data.page, pageSize: PAGE_SIZE };
  });

  app.post("/medias", async (req, reply) => {
    const body = mediaSchema.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: "Fichier invalide" });
    const media = await prisma.media.create({ data: body.data });
    await audit(req, "media_upload", "Media", media.id);
    return reply.code(201).send(media);
  });

  // Renvoie le chemin : c'est le serveur Next.js qui efface le fichier.
  app.delete("/medias/:id", async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const media = await prisma.media.findUnique({ where: { id: id.data.id } });
    if (!media) return reply.code(404).send({ error: "Introuvable" });
    await prisma.media.delete({ where: { id: media.id } });
    await audit(req, "media_delete", "Media", media.id);
    return { ok: true, chemin: media.chemin };
  });

  // ======== Newsletter ========
  app.get("/newsletter", async (req, reply) => {
    const p = pageSchema.safeParse(req.query);
    if (!p.success) return reply.code(400).send({ error: "Filtres invalides" });
    const where = p.data.q ? { email: { contains: p.data.q } } : {};
    const [total, items] = await Promise.all([
      prisma.newsletterAbonne.count({ where }),
      prisma.newsletterAbonne.findMany({ where, orderBy: { id: "desc" }, skip: (p.data.page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    ]);
    return { items, total, page: p.data.page, pageSize: PAGE_SIZE };
  });

  app.get("/newsletter/export", async (req) => {
    const items = await prisma.newsletterAbonne.findMany({ orderBy: { id: "asc" }, select: { email: true, createdAt: true } });
    await audit(req, "newsletter_export", null, null);
    return items;
  });

  app.delete("/newsletter/:id", async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const { count } = await prisma.newsletterAbonne.deleteMany({ where: { id: id.data.id } });
    if (!count) return reply.code(404).send({ error: "Introuvable" });
    await audit(req, "newsletter_delete", "NewsletterAbonne", id.data.id);
    return { ok: true };
  });

  // ======== Mon compte ========
  app.get("/compte", async (req) => {
    const u = req.adminUser!;
    return { id: u.id, fullname: u.fullname, email: u.email, role: u.role };
  });

  app.post("/compte/mot-de-passe", { config: { rateLimit: { max: 10, timeWindow: "15 minutes" } } }, async (req, reply) => {
    const body = changementMdp.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: premiereErreur(body.error) });
    const u = req.adminUser!;
    if (!(await verifyPassword(u.passwordHash, body.data.actuel))) {
      return reply.code(400).send({ error: "Mot de passe actuel incorrect" });
    }
    await prisma.user.update({ where: { id: u.id }, data: { passwordHash: await hashPassword(body.data.nouveau) } });
    // Les autres appareils sont déconnectés ; la session en cours est gardée.
    const token = req.cookies[SESSION_COOKIE];
    await prisma.session.deleteMany({ where: { userId: u.id, ...(token ? { NOT: { tokenHash: sha256(token) } } : {}) } });
    await audit(req, "password_change", "User", u.id);
    return { ok: true };
  });

  // ======== Utilisateurs (ADMIN) ========
  app.get("/utilisateurs", { preHandler: adminSeulement }, async () => {
    const items = await prisma.user.findMany({
      orderBy: { id: "asc" },
      select: { id: true, fullname: true, email: true, role: true, actif: true, lockedUntil: true, createdAt: true },
    });
    return { items };
  });

  app.post("/utilisateurs", { preHandler: adminSeulement }, async (req, reply) => {
    const body = nouvelUtilisateur.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: premiereErreur(body.error) });
    const existe = await prisma.user.findUnique({ where: { email: body.data.email }, select: { id: true } });
    if (existe) return reply.code(409).send({ error: "Un compte existe déjà avec cet e-mail" });
    const { password, ...data } = body.data;
    const u = await prisma.user.create({ data: { ...data, passwordHash: await hashPassword(password) }, select: { id: true } });
    await audit(req, "user_create", "User", u.id);
    return reply.code(201).send({ id: u.id });
  });

  app.patch("/utilisateurs/:id", { preHandler: adminSeulement }, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    const body = majUtilisateur.safeParse(req.body);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    if (!body.success) return reply.code(400).send({ error: premiereErreur(body.error) });
    // On ne peut ni se rétrograder ni se désactiver soi-même (risque de se verrouiller dehors).
    if (id.data.id === req.adminUser!.id && (body.data.role === "EDITEUR" || body.data.actif === false)) {
      return reply.code(400).send({ error: "Vous ne pouvez pas modifier votre propre rôle ou vous désactiver" });
    }
    const { count } = await prisma.user.updateMany({
      where: { id: id.data.id },
      // Réactiver un compte lève aussi un éventuel verrouillage.
      data: { ...body.data, ...(body.data.actif ? { failedLogins: 0, lockedUntil: null } : {}) },
    });
    if (!count) return reply.code(404).send({ error: "Introuvable" });
    // Rôle changé ou compte désactivé : les sessions ouvertes sont fermées.
    if (body.data.role !== undefined || body.data.actif === false) {
      await prisma.session.deleteMany({ where: { userId: id.data.id } });
    }
    await audit(req, "user_update", "User", id.data.id);
    return { ok: true };
  });

  app.delete("/utilisateurs/:id", { preHandler: adminSeulement }, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    if (id.data.id === req.adminUser!.id) return reply.code(400).send({ error: "Vous ne pouvez pas supprimer votre propre compte" });
    const { count } = await prisma.user.deleteMany({ where: { id: id.data.id } });
    if (!count) return reply.code(404).send({ error: "Introuvable" });
    await audit(req, "user_delete", "User", id.data.id);
    return { ok: true };
  });

  // ======== Journal d'audit (ADMIN) ========
  app.get("/journal", { preHandler: adminSeulement }, async (req, reply) => {
    const p = pageSchema.safeParse(req.query);
    if (!p.success) return reply.code(400).send({ error: "Filtres invalides" });
    const where = p.data.q ? { action: { contains: p.data.q } } : {};
    const [total, items] = await Promise.all([
      prisma.auditLog.count({ where }),
      prisma.auditLog.findMany({
        where,
        orderBy: { id: "desc" },
        skip: (p.data.page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        select: { id: true, action: true, entity: true, entityId: true, ip: true, createdAt: true, user: { select: { fullname: true } } },
      }),
    ]);
    return { items, total, page: p.data.page, pageSize: PAGE_SIZE };
  });
}
