// Fiches des ambassadrices WomanCode (contenu repris du site de Do-Justel PIANDA).
// Les ambassadrices gérées depuis l'admin sans fiche ici affichent une page minimale.

export type Profil = {
  slug: string;
  nom: string;
  titre: string; // rôle affiché sur la carte
  metier: string;
  lieu?: string;
  citation?: string;
  histoire: string[];
  domaines: string[];
  initiatives: { nom: string; texte?: string }[];
  reseaux: { nom: string; label?: string; url?: string }[];
};

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const profils: Profil[] = [
  {
    slug: "jess-emmanuelle-ipari-bouanga",
    nom: "Jess Emmanuelle IPARI BOUANGA",
    titre: "Présidente des Ambassadrices WomanCode",
    metier: "Entrepreneure & Formatrice",
    lieu: "Brazzaville, République du Congo",
    citation:
      "Pour moi, WomanCode représente la force de la solidarité féminine : avancer ensemble, révéler nos talents et transformer notre potentiel en opportunités concrètes.",
    histoire: [
      "Passionnée par la beauté et l'entrepreneuriat, je suis maquilleuse professionnelle, coiffeuse, formatrice et promotrice de Manue Makeup Academy, un espace dédié à la formation et à l'autonomisation des jeunes filles et des femmes dans les métiers de la beauté.",
      "À travers mon parcours, j'ai choisi de faire de ma passion un levier d'indépendance économique et de création d'opportunités pour d'autres femmes.",
      "Aujourd'hui, en tant que Présidente des Ambassadrices WomanCode, je suis fière de contribuer à une communauté qui encourage les femmes à croire en elles, à développer leur leadership et à oser réaliser leurs ambitions.",
    ],
    domaines: ["Maquillage professionnel", "Coiffure", "Formation", "Entrepreneuriat", "Leadership féminin"],
    initiatives: [
      { nom: "Manue Makeup Academy", texte: "Un espace dédié à la formation et à l'autonomisation des jeunes filles et des femmes dans les métiers de la beauté." },
    ],
    reseaux: [
      { nom: "Instagram", label: "Manue Makeup" },
      { nom: "Facebook", label: "Manue Makeup" },
      { nom: "TikTok", label: "Manue Makeup" },
    ],
  },
  {
    slug: "mandzila-gault-nature",
    nom: "MANDZILA Gault Nature",
    titre: "Ambassadrice WomanCode",
    metier: "Entrepreneure · Gérante de Shammah Traiteur · Coordinatrice d'événements",
    histoire: [
      "Professionnelle expérimentée dans la gestion d'établissements et la coordination d'événements, MANDZILA Gault Nature est la gérante de Shammah Traiteur, une entreprise basée à Brazzaville depuis 2022, spécialisée dans l'organisation et la gestion d'événements professionnels et privés.",
      "Dotée de solides compétences en organisation, en management d'équipes et en optimisation des opérations, elle se distingue également par son engagement envers les questions sociales et l'égalité de genre.",
      "Ambassadrice de WomanCode, elle met son expérience entrepreneuriale et sa sensibilité communautaire au service de la promotion du leadership féminin, de l'autonomisation des femmes et de l'inclusion sociale.",
    ],
    domaines: ["Gestion d'établissements", "Coordination d'événements", "Management d'équipes", "Optimisation des opérations", "Égalité de genre", "Inclusion sociale"],
    initiatives: [
      { nom: "Shammah Traiteur", texte: "Entreprise basée à Brazzaville depuis 2022, spécialisée dans l'organisation et la gestion d'événements professionnels et privés." },
    ],
    reseaux: [
      { nom: "Facebook", label: "Shammah Traiteur" },
      { nom: "TikTok", label: "@shammahtraiteur", url: "https://www.tiktok.com/@shammahtraiteur" },
    ],
  },
  {
    slug: "priscille-ideale-okato",
    nom: "Priscille Idéale OKATO",
    titre: "Ambassadrice WomanCode",
    metier: "Entrepreneure",
    lieu: "Brazzaville, République du Congo",
    citation:
      "WomanCode est bien plus qu'une communauté : c'est une force collective qui nous encourage à croire en nos capacités, à oser entreprendre et à devenir des actrices du changement.",
    histoire: [
      "Mon aventure avec WomanCode a commencé à travers le programme Elengue Mwassi Connekt, une expérience qui a contribué à renforcer ma confiance en moi, mon leadership et ma volonté d'entreprendre.",
      "Aujourd'hui, je suis promotrice de IDÉAL LAVAGE BY MWASI YA BWANIA SOLUTION et de IDÉALE BOUTIQUE NA NDAKO, deux initiatives à travers lesquelles je souhaite créer des opportunités et valoriser le potentiel des femmes.",
      "Mon ambition est de continuer à grandir tout en inspirant d'autres femmes à révéler leur potentiel.",
    ],
    domaines: ["Entrepreneuriat", "Leadership", "Programme Elengue Mwassi Connekt"],
    initiatives: [
      { nom: "IDÉAL LAVAGE BY MWASI YA BWANIA SOLUTION", texte: "Initiative entrepreneuriale" },
      { nom: "IDÉALE BOUTIQUE NA NDAKO", texte: "Initiative entrepreneuriale" },
    ],
    reseaux: [
      { nom: "Facebook", label: "Profil", url: "https://www.facebook.com/priscilleideale.ideake.75" },
      { nom: "Facebook", label: "Page", url: "https://www.facebook.com/profile.php?id=100063716600689" },
      { nom: "TikTok", label: "@priscille.idale.o", url: "https://www.tiktok.com/@priscille.idale.o" },
    ],
  },
];

export const getProfil = (slug: string) => profils.find((p) => p.slug === slug);
