import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";

// Lecture seule : uniquement les contenus au statut PUBLIE.
// `select` explicite : on n'expose jamais un champ interne par accident (OWASP A01).
const published = { statut: "PUBLIE" as const };
const byPosition = [{ position: "asc" as const }, { id: "asc" as const }];

export async function publicRoutes(app: FastifyInstance) {
  // Contenu quasi statique : mise en cache côté CDN/navigateur pour la vitesse.
  app.addHook("onSend", async (_req, reply) => {
    reply.header("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
  });

  app.get("/sliders", () => prisma.slider.findMany({ where: published, orderBy: byPosition }));
  app.get("/programmes", () => prisma.programme.findMany({ where: published, orderBy: byPosition }));
  // Jamais l'e-mail de la personne : il ne sert qu'à l'équipe.
  app.get("/temoignages", () =>
    prisma.temoignage.findMany({
      where: { ...published, aValider: false },
      orderBy: byPosition,
      select: { id: true, nom: true, roleFr: true, roleEn: true, temoignageFr: true, temoignageEn: true, image: true, note: true },
    }),
  );
  app.get("/ambassadrices", () => prisma.ambassadrice.findMany({ where: published, orderBy: byPosition }));
  app.get("/partenaires", () => prisma.partenaire.findMany({ where: published, orderBy: byPosition }));
  app.get("/galerie", () => prisma.galerieItem.findMany({ where: published, orderBy: byPosition }));
  app.get("/equipe", () => prisma.equipe.findMany({ where: published, orderBy: byPosition }));
  app.get("/territoires", () => prisma.territoire.findMany({ where: published, orderBy: byPosition }));
  app.get("/evenements", () => prisma.evenement.findMany({ where: published, orderBy: { dateEvt: "desc" } }));

  app.get("/actualites", () =>
    prisma.actualite.findMany({
      where: published,
      orderBy: { datePub: "desc" },
      select: {
        id: true, slug: true, titreFr: true, titreEn: true,
        extraitFr: true, extraitEn: true, image: true, video: true, photos: true, datePub: true,
      },
    }),
  );

  app.get<{ Params: { slug: string } }>("/actualites/:slug", async (req, reply) => {
    const slug = req.params.slug;
    if (!/^[a-z0-9-]{1,160}$/.test(slug)) return reply.code(404).send({ error: "Introuvable" });
    const item = await prisma.actualite.findFirst({ where: { slug, ...published } });
    if (!item) return reply.code(404).send({ error: "Introuvable" });
    return item;
  });

  app.get<{ Params: { slug: string } }>("/programmes/:slug", async (req, reply) => {
    const slug = req.params.slug;
    if (!/^[a-z0-9-]{1,160}$/.test(slug)) return reply.code(404).send({ error: "Introuvable" });
    const item = await prisma.programme.findFirst({ where: { slug, ...published } });
    if (!item) return reply.code(404).send({ error: "Introuvable" });
    return item;
  });
}
