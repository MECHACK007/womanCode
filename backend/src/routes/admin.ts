import type { Prisma, Role, User } from "@prisma/client";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { prisma } from "../db.js";
import { SESSION_COOKIE, findSessionUser } from "../security/session.js";
import { adminContenusRoutes } from "./admin-contenus.js";
import { adminGestionRoutes } from "./admin-gestion.js";

// Espace d'administration : toute route exige une session valide (OWASP A01).
// Les actions réservées au rôle ADMIN passent en plus par `requireRole`.

declare module "fastify" {
  interface FastifyRequest {
    adminUser?: User;
  }
}

const DEMANDE_TYPES = ["contact", "candidature", "ambassadrice", "partenaire", "intervention", "don"] as const;
const DEMANDE_STATUTS = ["NOUVEAU", "EN_COURS", "TRAITE", "CLOS"] as const;
const PAGE_SIZE = 10;

const listSchema = z.object({
  type: z.enum(DEMANDE_TYPES).optional(),
  statut: z.enum(DEMANDE_STATUTS).optional(),
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
});

const idSchema = z.object({ id: z.coerce.number().int().positive() });

const updateSchema = z
  .object({
    statut: z.enum(DEMANDE_STATUTS).optional(),
    notes: z.string().max(5000).nullable().optional(),
  })
  .strict()
  .refine((d) => d.statut !== undefined || d.notes !== undefined, "Rien à modifier");

function requireRole(role: Role) {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    if (req.adminUser?.role !== role) return reply.code(403).send({ error: "Accès refusé" });
  };
}

const audit = (req: FastifyRequest, action: string, entity: string, entityId: number | string) =>
  prisma.auditLog.create({
    data: { userId: req.adminUser?.id, action, entity, entityId: String(entityId), ip: req.ip.slice(0, 45) },
  });

export async function adminRoutes(app: FastifyInstance) {
  // Jamais de mise en cache des données d'administration.
  app.addHook("onSend", async (_req, reply) => {
    reply.header("Cache-Control", "no-store");
  });

  app.addHook("preHandler", async (req, reply) => {
    const user = await findSessionUser(req.cookies[SESSION_COOKIE]);
    if (!user) return reply.code(401).send({ error: "Non authentifié" });
    req.adminUser = user;
  });

  // ---------- Tableau de bord ----------
  app.get("/stats", async () => {
    const depuis = new Date(Date.now() - 13 * 86_400_000);
    depuis.setUTCHours(0, 0, 0, 0);
    const compte = (m: { count: (a?: { where?: { statut: "PUBLIE" } }) => Promise<number> }) =>
      Promise.all([m.count(), m.count({ where: { statut: "PUBLIE" } })]);
    const [parStatut, parType, abonnes, recentes, recues, abonnesRecents, contenus, medias] = await Promise.all([
      prisma.demande.groupBy({ by: ["statut"], _count: { _all: true } }),
      prisma.demande.groupBy({ by: ["type"], where: { statut: { in: ["NOUVEAU", "EN_COURS"] } }, _count: { _all: true } }),
      prisma.newsletterAbonne.count(),
      prisma.demande.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        select: { id: true, type: true, nom: true, email: true, statut: true, createdAt: true },
      }),
      prisma.demande.findMany({ where: { createdAt: { gte: depuis } }, select: { createdAt: true } }),
      prisma.newsletterAbonne.count({ where: { createdAt: { gte: depuis } } }),
      Promise.all([
        compte(prisma.actualite), compte(prisma.programme), compte(prisma.temoignage), compte(prisma.ambassadrice),
        compte(prisma.equipe), compte(prisma.partenaire), compte(prisma.galerieItem),
      ]),
      prisma.media.count(),
    ]);

    // Demandes reçues par jour sur les 14 derniers jours (UTC), jours vides compris.
    const jours = Array.from({ length: 14 }, (_, i) => new Date(depuis.getTime() + i * 86_400_000).toISOString().slice(0, 10));
    const parJour = Object.fromEntries(jours.map((j) => [j, 0]));
    for (const d of recues) {
      const j = d.createdAt.toISOString().slice(0, 10);
      if (parJour[j] !== undefined) parJour[j] += 1;
    }
    const cles = ["actualites", "programmes", "temoignages", "ambassadrices", "equipe", "partenaires", "galerie"];

    return {
      demandesParStatut: Object.fromEntries(parStatut.map((s) => [s.statut, s._count._all])),
      demandesOuvertesParType: Object.fromEntries(parType.map((t) => [t.type, t._count._all])),
      abonnes,
      abonnesRecents,
      recentes,
      activite: jours.map((j) => ({ jour: j, n: parJour[j] })),
      contenus: Object.fromEntries(cles.map((c, i) => [c, { total: contenus[i]?.[0] ?? 0, publies: contenus[i]?.[1] ?? 0 }])),
      medias,
    };
  });

  // ---------- Demandes ----------
  app.get("/demandes", async (req, reply) => {
    const parsed = listSchema.safeParse(req.query);
    if (!parsed.success) return reply.code(400).send({ error: "Filtres invalides" });
    const { type, statut, q, page } = parsed.data;

    const where: Prisma.DemandeWhereInput = {
      ...(type ? { type } : {}),
      ...(statut ? { statut } : {}),
      ...(q ? { OR: [{ nom: { contains: q } }, { email: { contains: q } }, { message: { contains: q } }] } : {}),
    };
    const [total, items] = await Promise.all([
      prisma.demande.count({ where }),
      prisma.demande.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        select: { id: true, type: true, nom: true, email: true, telephone: true, statut: true, createdAt: true },
      }),
    ]);
    return { items, total, page, pageSize: PAGE_SIZE };
  });

  app.get("/demandes/:id", async (req, reply) => {
    const parsed = idSchema.safeParse(req.params);
    if (!parsed.success) return reply.code(404).send({ error: "Introuvable" });
    const demande = await prisma.demande.findUnique({
      where: { id: parsed.data.id },
      select: {
        id: true, type: true, nom: true, email: true, telephone: true, message: true,
        donnees: true, statut: true, notes: true, createdAt: true,
      },
    });
    if (!demande) return reply.code(404).send({ error: "Introuvable" });
    return demande;
  });

  app.patch("/demandes/:id", async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    const body = updateSchema.safeParse(req.body);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    if (!body.success) return reply.code(400).send({ error: "Données invalides" });

    const exists = await prisma.demande.findUnique({ where: { id: id.data.id }, select: { id: true } });
    if (!exists) return reply.code(404).send({ error: "Introuvable" });

    await prisma.demande.update({ where: { id: id.data.id }, data: body.data });
    await audit(req, "demande_update", "Demande", id.data.id);
    return { ok: true };
  });

  app.delete("/demandes/:id", { preHandler: requireRole("ADMIN") }, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const { count } = await prisma.demande.deleteMany({ where: { id: id.data.id } });
    if (!count) return reply.code(404).send({ error: "Introuvable" });
    await audit(req, "demande_delete", "Demande", id.data.id);
    return { ok: true };
  });

  // ---------- Contenus (actualités, programmes) ----------
  // Enregistré ici pour hériter du contrôle de session ci-dessus.
  await app.register(adminContenusRoutes);
  await app.register(adminGestionRoutes);
}
