import { PrismaClient } from "@prisma/client";
import { bureauFallback, fallback, galerieFallback } from "../../frontend/src/lib/contenus-repli.js";
import { programmesPhares } from "../../frontend/src/lib/programmes.js";

// Copie dans la base les contenus affichés aujourd'hui par le site
// (contenus écrits en dur dans le frontend), pour les gérer ensuite depuis l'admin.
// Usage : npm run db:import-site
// Sans risque : un contenu dont le slug existe déjà n'est jamais modifié, et une table
// qui contient déjà des lignes (témoignages, galerie…) n'est pas complétée.
const prisma = new PrismaClient();

const actualites = [
  { slug: "womancode-forme-200-nouvelles-ambassadrices", titreFr: "WomanCode forme 200 nouvelles ambassadrices", image: "/assets/img/blog/01.jpg" },
  { slug: "le-nana-digital-tour-fait-etape-a-pointe-noire", titreFr: "Le Nana Digital Tour fait étape à Pointe-Noire", image: "/assets/img/blog/02.jpg" },
  { slug: "womancode-s-ouvre-a-l-afrique-cap-sur-le-togo", titreFr: "WomanCode s'ouvre à l'Afrique : cap sur le Togo", image: "/assets/img/blog/03.jpg" },
];

async function main() {
  let ajoutes = 0;

  for (const [i, p] of programmesPhares.entries()) {
    const existe = await prisma.programme.findUnique({ where: { slug: p.slug }, select: { id: true } });
    if (existe) continue;
    await prisma.programme.create({
      data: {
        slug: p.slug,
        nomFr: p.nom,
        descriptionFr: p.accroche,
        contenuFr: p.paragraphes.join("\n\n"),
        listeTitreFr: p.listeTitre ?? null,
        listeFr: p.liste?.join("\n") ?? null,
        noteFr: p.note ?? null,
        chiffreValeur: p.chiffre?.valeur ?? null,
        chiffreLibelleFr: p.chiffre?.libelle ?? null,
        chiffreDetailFr: p.chiffre?.detail ?? null,
        image: p.image,
        position: i + 1,
      },
    });
    ajoutes++;
    console.log(`Programme ajouté : ${p.nom}`);
  }

  for (const [i, a] of actualites.entries()) {
    const existe = await prisma.actualite.findUnique({ where: { slug: a.slug }, select: { id: true } });
    if (existe) continue;
    await prisma.actualite.create({ data: { ...a, position: i + 1 } });
    ajoutes++;
    console.log(`Actualité ajoutée : ${a.titreFr}`);
  }

  // Tables sans slug : importées seulement si elles sont encore vides.
  const tables: [string, () => Promise<number>, () => Promise<unknown>][] = [
    ["Témoignages", () => prisma.temoignage.count(), () =>
      prisma.temoignage.createMany({ data: fallback.temoignages.map((t, i) => ({ ...t, position: i + 1 })) })],
    ["Ambassadrices", () => prisma.ambassadrice.count(), () =>
      prisma.ambassadrice.createMany({ data: fallback.ambassadrices.map((a, i) => ({ ...a, position: i + 1 })) })],
    ["Partenaires", () => prisma.partenaire.count(), () =>
      prisma.partenaire.createMany({ data: fallback.partenaires.map((p, i) => ({ ...p, position: i + 1 })) })],
    ["Bureau", () => prisma.equipe.count(), () =>
      prisma.equipe.createMany({ data: bureauFallback.map((m, i) => ({ ...m, position: i + 1 })) })],
    ["Galerie", () => prisma.galerieItem.count(), () =>
      prisma.galerieItem.createMany({ data: galerieFallback.map((g, i) => ({ ...g, position: i + 1 })) })],
  ];
  for (const [nom, compter, importer] of tables) {
    if ((await compter()) > 0) continue;
    await importer();
    ajoutes++;
    console.log(`${nom} : importé(e)s`);
  }

  console.log(ajoutes ? `${ajoutes} contenu(s) importé(s).` : "Rien à importer : tout est déjà dans la base.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
