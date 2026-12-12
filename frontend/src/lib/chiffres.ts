// Les chiffres clés de WomanCode, chacun expliqué sur sa propre page (/impact/[slug]).
// Tout le contenu est repris de lib/programmes.ts (documents officiels de WomanCode) :
// rien n'est inventé ici, on ne fait que rassembler ce qui explique chaque chiffre.

import { impactDepuis2019, intro, programmesPhares, type ProgrammeDetail } from "./programmes";

function prog(slug: string): ProgrammeDetail {
  const p = programmesPhares.find((x) => x.slug === slug);
  if (!p) throw new Error(`Programme inconnu : ${slug}`);
  return p;
}

const academy = prog("womancode-academy");
const elenge = prog("elenge-mwasi-connekt");
const nana = prog("nana-digital-tour");
const digiElle = prog("digi-elle");
const afrique = prog("womancode-afrique");

export type Chiffre = {
  slug: string;
  valeur: number;
  libelle: string;
  /** Phrase d'explication affichée sous le chiffre. */
  accroche: string;
  image: string;
  imageAlt: string;
  paragraphes: string[];
  listeTitre?: string;
  liste?: string[];
  note?: string;
  /** Programmes qui produisent ce chiffre (slugs de lib/programmes.ts). */
  programmes: string[];
  /** Chiffres plus précis qui composent celui-ci (slugs de cette liste). */
  details?: string[];
  lien?: { href: string; label: string };
};

export const chiffres: Chiffre[] = [
  {
    slug: "femmes-formees",
    valeur: 2500,
    libelle: "femmes et jeunes filles formées",
    accroche: impactDepuis2019[0]!.texte,
    image: "/assets/img/community/classe.jpg",
    imageAlt: "Une salle de formation WomanCode remplie de participantes sur ordinateur",
    paragraphes: [intro.paragraphes[1]!, `${academy.nom} est ${academy.accroche.charAt(0).toLowerCase()}${academy.accroche.slice(1)} ${academy.paragraphes[0]}`],
    listeTitre: academy.listeTitre,
    liste: academy.liste,
    programmes: ["womancode-academy", "elenge-mwasi-connekt", "digi-elle", "femme-elite"],
    details: ["elenge-mwasi-connekt", "ambassadrices"],
  },
  {
    slug: "sensibilisees",
    valeur: 5000,
    libelle: "femmes et jeunes sensibilisées",
    accroche: impactDepuis2019[1]!.texte,
    image: "/assets/img/schedule/02.jpg",
    imageAlt: "Une formatrice accompagne une participante lors d'une conférence",
    paragraphes: [
      "Au-delà de la formation, WomanCode va à la rencontre des femmes et des jeunes pour leur faire découvrir les opportunités du numérique.",
      nana.paragraphes[0]!,
    ],
    listeTitre: "Les formats de sensibilisation",
    liste: [
      "Conférences",
      "Masterclasses",
      "Campagnes dans les établissements scolaires",
      "Ateliers",
      "Forums",
      "Événements dédiés au numérique",
    ],
    programmes: ["nana-digital-tour"],
    details: ["nana-digital-tour"],
  },
  {
    slug: "elenge-mwasi-connekt",
    valeur: 1000,
    libelle: `jeunes filles formées en deux ans`,
    accroche: `Grâce au programme ${elenge.nom}, plus de 1 000 jeunes filles ont été formées en deux ans ${elenge.chiffre!.detail}`,
    image: elenge.image,
    imageAlt: "Une formatrice accompagne une participante pendant une séance Elenge Mwasi Connekt",
    paragraphes: [elenge.accroche, ...elenge.paragraphes],
    programmes: ["elenge-mwasi-connekt"],
  },
  {
    slug: "nana-digital-tour",
    valeur: 800,
    libelle: nana.chiffre!.libelle,
    accroche: `Plus de 800 jeunes filles sensibilisées ${nana.chiffre!.detail}`,
    image: nana.image,
    imageAlt: "Des participantes WomanCode en séance de formation",
    paragraphes: [nana.accroche, ...nana.paragraphes],
    listeTitre: nana.listeTitre,
    liste: nana.liste,
    note: nana.note,
    programmes: ["nana-digital-tour"],
  },
  {
    slug: "ambassadrices",
    valeur: 200,
    libelle: "ambassadrices formées",
    accroche: `Avec ${digiElle.nom}, plus de 200 jeunes femmes formées ${digiElle.chiffre!.detail}`,
    image: digiElle.image,
    imageAlt: "Des participantes du programme Digi'Elle en formation",
    paragraphes: [digiElle.accroche, ...digiElle.paragraphes],
    listeTitre: digiElle.listeTitre,
    liste: digiElle.liste,
    programmes: ["digi-elle"],
    lien: { href: "/ambassadrices", label: "Rencontrer nos ambassadrices" },
  },
  {
    slug: "localites",
    valeur: 10,
    libelle: "localités couvertes",
    accroche: `${impactDepuis2019[2]!.texte} ${impactDepuis2019[3]!.texte}`,
    image: afrique.image,
    imageAlt: "Participantes attentives pendant une formation WomanCode",
    paragraphes: [nana.paragraphes[0]!, ...afrique.paragraphes, afrique.note!],
    listeTitre: "Villes du Congo où intervient le Nana Digital Tour",
    liste: nana.liste,
    note: nana.note,
    programmes: ["nana-digital-tour", "womancode-afrique"],
  },
];

export function getChiffre(slug: string) {
  return chiffres.find((c) => c.slug === slug);
}
