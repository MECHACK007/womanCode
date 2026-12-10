import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../db.js";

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
    website: z.string().max(0).optional(), // champ piège anti-robot (honeypot)
  })
  .strict();

const newsletterSchema = z
  .object({ email: z.string().trim().toLowerCase().email().max(190) })
  .strict();

export async function formRoutes(app: FastifyInstance) {
  // Limite stricte pour ces routes : 5 envois / 10 minutes / IP.
  const limit = { config: { rateLimit: { max: 5, timeWindow: "10 minutes" } } };

  app.post("/demandes", limit, async (req, reply) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "Données invalides" });
    const { website: _honeypot, ...data } = parsed.data;
    await prisma.demande.create({ data: { ...data, ip: req.ip.slice(0, 45) } });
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
