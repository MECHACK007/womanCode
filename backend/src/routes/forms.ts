import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { prisma } from "../db.js";
import { alerterNouveauTemoignage } from "../mails/temoignage.js";
import { creerJeton, verifierJeton } from "../security/antirobot.js";

// Toutes les entrées sont validées (OWASP A03) : types, longueurs, formats.
// `.strict()` rejette les champs inconnus (anti mass-assignment, OWASP A04).
const clean = (max: number) => z.string().trim().min(1).max(max);

const contactSchema = z
  .object({
    type: z.enum(["contact", "candidature", "ambassadrice", "partenaire", "intervention", "don"]),
    nom: clean(190),
    email: z.string().trim().toLowerCase().email().max(190),
    telephone: z.string().trim().max(60).optional(),
    message: clean(5000),
    website: z.string().max(200).optional(), // champ piège anti-robot (honeypot) : doit rester vide
    jeton: z.string().max(200).optional(),
  })
  .strict();

const newsletterSchema = z
  .object({ email: z.string().trim().toLowerCase().email().max(190) })
  .strict();

// Une seule ligne, sans caractères de contrôle (le nom part aussi dans l'objet d'un e-mail).
const ligne = (min: number, max: number) =>
  z.string().trim().min(min).max(max).refine((v) => !/[\u0000-\u001f\u007f<>]/.test(v));

const temoignageSchema = z
  .object({
    nom: ligne(2, 120),
    roleFr: z.union([ligne(1, 150), z.literal("")]).optional(),
    email: z.string().trim().toLowerCase().email().max(190),
    temoignageFr: z.string().trim().min(30).max(1200),
    note: z.coerce.number().int().min(1).max(5),
    consentement: z.literal(true),
    website: z.string().max(200).optional(), // champ piège anti-robot : doit rester vide
    jeton: z.string().max(200).optional(),
  })
  .strict();

// Contrôle anti-robot commun. Renvoie true si la requête a déjà reçu sa réponse (refus ou faux succès).
// - Champ piège rempli : on répond « 201 » sans rien enregistrer, pour que le robot croie avoir réussi.
// - Jeton absent, faux, périmé ou déjà utilisé : refus (400 « jeton »).
// - Envoi trop rapide pour un humain : refus (400 « trop-tot »), la personne peut réessayer tout de suite.
function controleRobot(
  req: FastifyRequest,
  reply: FastifyReply,
  { website, jeton }: { website?: string; jeton?: string },
  delaiMinMs: number,
): boolean {
  if (website) {
    req.log.warn({ ip: req.ip }, "Anti-robot : champ piège rempli, envoi ignoré");
    void reply.code(201).send({ ok: true });
    return true;
  }
  const verdict = verifierJeton(jeton, delaiMinMs);
  if (verdict !== "ok") {
    req.log.warn({ ip: req.ip, verdict }, "Anti-robot : envoi refusé");
    void reply.code(400).send({ error: verdict === "trop-tot" ? "trop-tot" : "jeton" });
    return true;
  }
  return false;
}

const il_y_a = (ms: number) => new Date(Date.now() - ms);
const JOUR = 24 * 60 * 60 * 1000;

export async function formRoutes(app: FastifyInstance) {
  // Limite stricte pour ces routes : 5 envois / 10 minutes / IP.
  const limit = { config: { rateLimit: { max: 5, timeWindow: "10 minutes" } } };

  // Jeton anti-robot, demandé par le navigateur à l'ouverture d'un formulaire (jamais mis en cache).
  app.get("/jeton", { config: { rateLimit: { max: 60, timeWindow: "10 minutes" } } }, async (_req, reply) => {
    return reply.header("Cache-Control", "no-store").send({ jeton: creerJeton() });
  });

  app.post("/demandes", limit, async (req, reply) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "Données invalides" });
    const { website, jeton, ...data } = parsed.data;
    if (controleRobot(req, reply, { website, jeton }, 2500)) return reply;
    // Même message envoyé deux fois dans la journée : on confirme sans le re-enregistrer.
    const doublon = await prisma.demande.findFirst({
      where: { email: data.email, message: data.message, createdAt: { gte: il_y_a(JOUR) } },
      select: { id: true },
    });
    if (doublon) return reply.code(201).send({ ok: true });
    await prisma.demande.create({ data: { ...data, ip: req.ip.slice(0, 45) } });
    return reply.code(201).send({ ok: true });
  });

  // Témoignage déposé par un visiteur : enregistré en brouillon « à valider »,
  // jamais publié sans l'accord de l'équipe, qui est prévenue par e-mail.
  app.post("/temoignages", limit, async (req, reply) => {
    const parsed = temoignageSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "Données invalides" });
    const { website, jeton, consentement: _ok, ...d } = parsed.data;
    if (controleRobot(req, reply, { website, jeton }, 6000)) return reply;
    const roleFr = d.roleFr || null;
    const temoignageFr = d.temoignageFr.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n");
    const doublon = await prisma.temoignage.findFirst({
      where: { email: d.email, temoignageFr, createdAt: { gte: il_y_a(JOUR) } },
      select: { id: true },
    });
    if (doublon) return reply.code(201).send({ ok: true });
    const item = await prisma.temoignage.create({
      data: { nom: d.nom, roleFr, email: d.email, temoignageFr, note: d.note, statut: "BROUILLON", aValider: true, position: 100 },
      select: { id: true },
    });
    void alerterNouveauTemoignage({ id: item.id, nom: d.nom, roleFr, email: d.email, temoignageFr, note: d.note })
      .catch((err) => req.log.error(err, "Alerte « nouveau témoignage » non envoyée"));
    return reply.code(201).send({ ok: true });
  });

  app.post("/newsletter", limit, async (req, reply) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "E-mail invalide" });
    // upsert : même réponse que l'e-mail existe ou non (pas de fuite d'information).
    await prisma.newsletterAbonne.upsert({
      where: { email: parsed.data.email },
      update: {},
      create: { email: parsed.data.email },
    });
    return reply.code(201).send({ ok: true });
  });
}
