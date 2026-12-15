import { Prisma } from "@prisma/client";
import type { FastifyInstance, FastifyRequest } from "fastify";
import { z } from "zod";
import { prisma } from "../db.js";
import { remercierPublication } from "../mails/temoignage.js";

// Gestion des contenus (actualités, programmes, témoignages, ambassadrices, bureau,
// partenaires, galerie) : ADMIN et EDITEUR.
// Monté sous /api/admin : la session est déjà vérifiée par le hook de admin.ts.

const PAGE_SIZE = 20;
const STATUTS = ["PUBLIE", "BROUILLON"] as const;

// Champs texte : espaces retirés, vide → null (on n'enregistre pas de chaînes vides).
const texte = (max: number) =>
  z.string().max(max).transform((s) => s.trim() || null).nullable().optional();
const titre = (max: number) => z.string().trim().min(1, "Titre obligatoire").max(max);
const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Adresse invalide : lettres minuscules, chiffres et tirets")
  .max(160);
// Image : chemin local (/assets/…, /uploads/…) ou URL https. Jamais de javascript: ni data:.
const image = z
  .string()
  .trim()
  .max(255)
  .refine((v) => v === "" || /^\/[A-Za-z0-9/_.-]+$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v), "Image invalide")
  .transform((v) => v || null)
  .nullable()
  .optional();
const lien = z
  .string()
  .trim()
  .max(255)
  .refine((v) => v === "" || /^\/[^\s]*$/.test(v) || /^https?:\/\/[^\s"'<>]+$/.test(v), "Lien invalide")
  .transform((v) => v || null)
  .nullable()
  .optional();
const position = z.coerce.number().int().min(0).max(10_000).optional();
const statut = z.enum(STATUTS).optional();

const listSchema = z.object({
  q: z.string().trim().max(100).optional(),
  statut: z.enum(STATUTS).optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  attente: z.literal("1").optional(), // témoignages déposés depuis le site, à valider
});
const idSchema = z.object({ id: z.coerce.number().int().positive() });

// Vidéo d'une actualité : fichier téléversé, ou lien YouTube / Facebook (https uniquement).
const HOTES_VIDEO = /^(?:(?:www\.|m\.)?youtube\.com|youtu\.be|(?:www\.|m\.|web\.)?facebook\.com|fb\.watch)$/;
const estLienVideo = (v: string) => {
  try {
    const u = new URL(v);
    return u.protocol === "https:" && HOTES_VIDEO.test(u.hostname) && !/["'<>\s]/.test(v);
  } catch {
    return false;
  }
};
const video = z
  .string()
  .trim()
  .max(500)
  .refine(
    (v) => v === "" || /^\/uploads\/[a-z0-9-]{8,80}\.(mp4|webm|mov)$/.test(v) || estLienVideo(v),
    "Vidéo invalide : collez un lien YouTube ou Facebook, ou téléversez un fichier",
  )
  .transform((v) => v || null)
  .nullable()
  .optional();
// Photos à l'appui : chemins d'images, dans l'ordre d'affichage.
const photos = z
  .array(
    z.string().trim().max(255)
      .refine((v) => /^\/[A-Za-z0-9/_.-]+$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v), "Photo invalide"),
  )
  .max(60, "60 photos au maximum")
  .optional();

const actualiteSchema = z
  .object({
    slug,
    titreFr: titre(255),
    extraitFr: texte(2000),
    contenuFr: texte(100_000),
    image,
    video,
    photos,
    datePub: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide")
      .or(z.literal(""))
      .transform((v) => (v ? new Date(`${v}T00:00:00Z`) : null))
      .nullable()
      .optional(),
    statut,
  })
  .strict();

const programmeSchema = z
  .object({
    slug,
    nomFr: titre(255),
    descriptionFr: texte(2000),
    contenuFr: texte(100_000),
    listeTitreFr: texte(190),
    listeFr: texte(5000),
    noteFr: texte(2000),
    chiffreValeur: texte(40),
    chiffreLibelleFr: texte(190),
    chiffreDetailFr: texte(1000),
    image,
    lien,
    position,
    statut,
  })
  .strict();

const nom = titre(190);
const role = texte(190);
const longTexte = texte(5000);

// Étoiles : de 1 à 5, ou aucune.
const note = z
  .union([z.literal("").transform(() => null), z.coerce.number().int().min(1, "Note invalide").max(5, "Note invalide")])
  .nullable()
  .optional();
const temoignageSchema = z
  .object({ nom, roleFr: role, temoignageFr: longTexte, image, note, position, statut })
  .strict();
const ambassadriceSchema = z
  .object({ nom, roleFr: role, bioFr: longTexte, image, position, statut })
  .strict();
const equipeSchema = ambassadriceSchema;
const partenaireSchema = z.object({ nom, image, lien, position, statut }).strict();
const galerieSchema = z
  .object({
    titreFr: texte(255),
    image: z.string().trim().min(1, "Image obligatoire").max(255)
      .refine((v) => /^\/[A-Za-z0-9/_.-]+$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v), "Image invalide"),
    position,
    statut,
  })
  .strict();

type Modele = "actualite" | "programme" | "temoignage" | "ambassadrice" | "equipe" | "partenaire" | "galerieItem";

// Contenus simples : triés par position, recherche sur le nom (ou le titre).
const simple = (schema: z.ZodTypeAny, entite: string, champ: "nom" | "titreFr", liste: Record<string, true>) => ({
  schema,
  entite,
  recherche: (q: string) => ({ [champ]: { contains: q } }),
  tri: [{ position: "asc" as const }, { id: "asc" as const }],
  liste: { id: true, image: true, position: true, statut: true, updatedAt: true, ...liste },
});

const config = {
  actualite: {
    schema: actualiteSchema,
    entite: "Actualite",
    recherche: (q: string) => ({ OR: [{ titreFr: { contains: q } }, { slug: { contains: q } }] }),
    tri: [{ datePub: "desc" as const }, { id: "desc" as const }],
    liste: { id: true, slug: true, titreFr: true, image: true, video: true, photos: true, datePub: true, statut: true, updatedAt: true },
  },
  programme: {
    schema: programmeSchema,
    entite: "Programme",
    recherche: (q: string) => ({ OR: [{ nomFr: { contains: q } }, { slug: { contains: q } }] }),
    tri: [{ position: "asc" as const }, { id: "asc" as const }],
    liste: { id: true, slug: true, nomFr: true, image: true, position: true, statut: true, updatedAt: true },
  },
  temoignage: simple(temoignageSchema, "Temoignage", "nom", { nom: true, roleFr: true, note: true, aValider: true, createdAt: true }),
  ambassadrice: simple(ambassadriceSchema, "Ambassadrice", "nom", { nom: true, roleFr: true }),
  equipe: simple(equipeSchema, "Equipe", "nom", { nom: true, roleFr: true }),
  partenaire: simple(partenaireSchema, "Partenaire", "nom", { nom: true, lien: true }),
  galerieItem: simple(galerieSchema, "GalerieItem", "titreFr", { titreFr: true }),
} as const;

// Accès Prisma générique (les deux modèles ont la même forme d'API).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const table = (m: Modele) => prisma[m] as any;

const audit = (req: FastifyRequest, action: string, entity: string, entityId: number) =>
  prisma.auditLog.create({
    data: { userId: req.adminUser?.id, action, entity, entityId: String(entityId), ip: req.ip.slice(0, 45) },
  });

const premiereErreur = (e: z.ZodError) => e.issues[0]?.message ?? "Données invalides";
const slugPris = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";
const nomAction = (m: Modele) => (m === "galerieItem" ? "galerie" : m);

function routesPour(app: FastifyInstance, prefixe: string, m: Modele) {
  const c = config[m];

  app.get(prefixe, async (req, reply) => {
    const parsed = listSchema.safeParse(req.query);
    if (!parsed.success) return reply.code(400).send({ error: "Filtres invalides" });
    const { q, statut: st, page, attente } = parsed.data;
    const where = {
      ...(st ? { statut: st } : {}),
      ...(q ? c.recherche(q) : {}),
      ...(attente && m === "temoignage" ? { aValider: true } : {}),
    };
    const [total, items] = await Promise.all([
      table(m).count({ where }),
      table(m).findMany({ where, orderBy: c.tri, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, select: c.liste }),
    ]);
    return { items, total, page, pageSize: PAGE_SIZE };
  });

  app.get(`${prefixe}/:id`, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const item = await table(m).findUnique({ where: { id: id.data.id } });
    if (!item) return reply.code(404).send({ error: "Introuvable" });
    return item;
  });

  // Les articles peuvent être longs : 512 Ko au lieu des 100 Ko par défaut.
  const gros = { bodyLimit: 512 * 1024 };

  app.post(prefixe, gros, async (req, reply) => {
    const body = c.schema.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: premiereErreur(body.error) });
    try {
      const item = await table(m).create({ data: body.data, select: { id: true } });
      await audit(req, `${nomAction(m)}_create`, c.entite, item.id);
      return reply.code(201).send({ id: item.id });
    } catch (e) {
      if (slugPris(e)) return reply.code(409).send({ error: "Cette adresse (slug) est déjà utilisée" });
      throw e;
    }
  });

  app.put(`${prefixe}/:id`, gros, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const body = c.schema.safeParse(req.body);
    if (!body.success) return reply.code(400).send({ error: premiereErreur(body.error) });
    try {
      // Un témoignage enregistré par l'équipe a été relu : il n'est plus « à valider ».
      const data = m === "temoignage" ? { ...body.data, aValider: false } : body.data;
      const { count } = await table(m).updateMany({ where: { id: id.data.id }, data });
      if (!count) return reply.code(404).send({ error: "Introuvable" });
      await audit(req, `${nomAction(m)}_update`, c.entite, id.data.id);
      return { ok: true };
    } catch (e) {
      if (slugPris(e)) return reply.code(409).send({ error: "Cette adresse (slug) est déjà utilisée" });
      throw e;
    }
  });

  app.delete(`${prefixe}/:id`, async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const { count } = await table(m).deleteMany({ where: { id: id.data.id } });
    if (!count) return reply.code(404).send({ error: "Introuvable" });
    await audit(req, `${nomAction(m)}_delete`, c.entite, id.data.id);
    return { ok: true };
  });
}

export async function adminContenusRoutes(app: FastifyInstance) {
  // Nombre d'éléments qui attendent l'équipe (pastille du menu, tableau de bord).
  app.get("/attente", async () => ({ temoignages: await prisma.temoignage.count({ where: { aValider: true } }) }));

  // Publication d'un témoignage déposé depuis le site : la personne est remerciée par e-mail.
  app.post("/temoignages/:id/publier", async (req, reply) => {
    const id = idSchema.safeParse(req.params);
    if (!id.success) return reply.code(404).send({ error: "Introuvable" });
    const t = await prisma.temoignage.findUnique({ where: { id: id.data.id } });
    if (!t) return reply.code(404).send({ error: "Introuvable" });
    await prisma.temoignage.update({ where: { id: t.id }, data: { statut: "PUBLIE", aValider: false } });
    await audit(req, "temoignage_publish", "Temoignage", t.id);
    if (t.aValider && t.email && t.temoignageFr && t.note) {
      void remercierPublication({ nom: t.nom, roleFr: t.roleFr, email: t.email, temoignageFr: t.temoignageFr, note: t.note })
        .catch((err) => req.log.error(err, "Remerciement de publication non envoyé"));
    }
    return { ok: true, remercie: Boolean(t.aValider && t.email) };
  });

  routesPour(app, "/actualites", "actualite");
  routesPour(app, "/programmes", "programme");
  routesPour(app, "/temoignages", "temoignage");
  routesPour(app, "/ambassadrices", "ambassadrice");
  routesPour(app, "/equipe", "equipe");
  routesPour(app, "/partenaires", "partenaire");
  routesPour(app, "/galerie", "galerieItem");
}
