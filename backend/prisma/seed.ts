import { readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/security/password.js";

// Usage :
//   ADMIN_EMAIL=... ADMIN_PASSWORD=... SEED_JSON=chemin/vers/seed.json npm run db:seed
// Aucun compte ni mot de passe par défaut : tout vient de l'environnement (OWASP A07).
const prisma = new PrismaClient();

type Item = {
  title?: string; title_en?: string;
  description?: string; description_en?: string;
  role?: string; role_en?: string;
  body?: string; body_en?: string;
  image?: string; link?: string; date?: string; location?: string;
};

const slugify = (s: string, fallback: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 150) || fallback;

// Les images historiques sont servies telles quelles depuis /public (même chemin qu'avant).
const img = (p?: string) => (p ? `/${p.replace(/^\/+/, "")}` : null);
const nn = (s?: string) => (s && s.trim() ? s.trim() : null);

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return console.log("ADMIN_EMAIL / ADMIN_PASSWORD absents : aucun administrateur créé.");
  if (password.length < 12) throw new Error("ADMIN_PASSWORD : 12 caractères minimum.");
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return console.log("Administrateur déjà existant : inchangé.");
  await prisma.user.create({
    data: { fullname: process.env.ADMIN_NAME?.trim() || "Administrateur", email, passwordHash: await hashPassword(password), role: "ADMIN" },
  });
  console.log(`Administrateur créé : ${email}`);
}

async function importContent(path: string) {
  // Protection : on n'écrase jamais des contenus déjà présents, sauf FORCE_SEED=1.
  const existing = (await prisma.programme.count()) + (await prisma.slider.count()) + (await prisma.actualite.count());
  if (existing > 0 && process.env.FORCE_SEED !== "1")
    return console.log("Des contenus existent déjà : import ignoré (FORCE_SEED=1 pour écraser).");

  const c = JSON.parse(readFileSync(path, "utf8")).collections as Record<string, Item[]>;
  const list = (k: string) => c[k] ?? [];

  await prisma.$transaction([
    prisma.slider.deleteMany(), prisma.programme.deleteMany(), prisma.actualite.deleteMany(),
    prisma.temoignage.deleteMany(), prisma.ambassadrice.deleteMany(), prisma.partenaire.deleteMany(),
    prisma.galerieItem.deleteMany(), prisma.territoire.deleteMany(),
  ]);

  for (const [i, x] of list("sliders").entries())
    await prisma.slider.create({ data: {
      titreFr: x.title || `Slide ${i + 1}`, titreEn: nn(x.title_en), sousTitreFr: nn(x.role), sousTitreEn: nn(x.role_en),
      descriptionFr: nn(x.description), descriptionEn: nn(x.description_en), image: img(x.image), lien: nn(x.link), position: i } });

  for (const [i, x] of list("programmes").entries())
    await prisma.programme.create({ data: {
      slug: slugify(x.title ?? "", `programme-${i + 1}`), nomFr: x.title || `Programme ${i + 1}`, nomEn: nn(x.title_en),
      descriptionFr: nn(x.description), descriptionEn: nn(x.description_en), contenuFr: nn(x.body), contenuEn: nn(x.body_en),
      image: img(x.image), lien: nn(x.link), position: i } });

  for (const [i, x] of list("actualites").entries())
    await prisma.actualite.create({ data: {
      slug: slugify(x.title ?? "", `actualite-${i + 1}`), titreFr: x.title || `Actualité ${i + 1}`, titreEn: nn(x.title_en),
      extraitFr: nn(x.description), extraitEn: nn(x.description_en), contenuFr: nn(x.body), contenuEn: nn(x.body_en),
      image: img(x.image), datePub: x.date ? new Date(x.date) : null, position: i } });

  for (const [i, x] of list("temoignages").entries())
    await prisma.temoignage.create({ data: {
      nom: x.title || "Anonyme", roleFr: nn(x.role), roleEn: nn(x.role_en),
      temoignageFr: nn(x.description), temoignageEn: nn(x.description_en), image: img(x.image), position: i } });

  for (const [i, x] of list("ambassadrices").entries())
    await prisma.ambassadrice.create({ data: {
      nom: x.title || `Ambassadrice ${i + 1}`, roleFr: nn(x.role), roleEn: nn(x.role_en),
      bioFr: nn(x.description), bioEn: nn(x.description_en), image: img(x.image), position: i } });

  for (const [i, x] of list("partenaires").entries())
    await prisma.partenaire.create({ data: { nom: x.title || `Partenaire ${i + 1}`, image: img(x.image), lien: nn(x.link), position: i } });

  for (const [i, x] of list("galerie").entries())
    await prisma.galerieItem.create({ data: { titreFr: nn(x.title), titreEn: nn(x.title_en), image: img(x.image) ?? "", position: i } });

  for (const [i, x] of list("territoires").entries())
    await prisma.territoire.create({ data: {
      nom: x.title || `Territoire ${i + 1}`, descriptionFr: nn(x.description), descriptionEn: nn(x.description_en), image: img(x.image), position: i } });

  console.log("Contenus importés.");
}

try {
  await createAdmin();
  if (process.env.SEED_JSON) await importContent(process.env.SEED_JSON);
} finally {
  await prisma.$disconnect();
}
