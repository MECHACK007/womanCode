// Contenu des programmes phares, repris du document « Les Programmes Phare de WomanCode ».
// Source unique pour la page « Tous les programmes » et, plus tard, les pages de détail.

export type ProgrammeDetail = {
  slug: string;
  nom: string;
  accroche: string;
  image: string;
  paragraphes: string[];
  listeTitre?: string;
  liste?: string[];
  chiffre?: { valeur: string; libelle: string; detail: string };
  note?: string;
};

export const intro = {
  devise: "Former, Inspirer, Connecter, Transformer",
  paragraphes: [
    "Fondée en 2019, WomanCode est une organisation engagée dans la promotion du leadership féminin, de l'inclusion numérique et de l'autonomisation économique des femmes et des jeunes filles grâce aux technologies.",
    "Sous la présidence de Do-Justel PIANDA, WomanCode développe des programmes innovants qui rapprochent les compétences numériques des communautés, favorisent l'émergence de nouvelles leaders et accompagnent les femmes dans leur insertion professionnelle et entrepreneuriale.",
    "Depuis sa création, WomanCode s'est imposée comme une référence nationale en matière de formation et de sensibilisation au numérique.",
  ],
};

export const impactDepuis2019 = [
  { valeur: "2 500+", texte: "Femmes et jeunes filles formées aux métiers du numérique, de l'innovation, du leadership et de l'entrepreneuriat." },
  { valeur: "5 000+", texte: "Femmes et jeunes sensibilisées à travers des conférences, des masterclasses, des campagnes dans les établissements scolaires, des ateliers, des forums et des événements dédiés au numérique." },
  { valeur: "10+", texte: "Localités couvertes au Congo." },
  { valeur: "Afrique", texte: "Une ouverture régionale : déploiement progressif de WomanCode en Afrique, avec notamment des ambassadrices au Togo." },
];

export const programmesPhares: ProgrammeDetail[] = [
  {
    slug: "womancode-academy",
    nom: "WomanCode Academy",
    accroche: "Le programme de formation principal de WomanCode.",
    image: "/assets/img/schedule/01.jpg",
    paragraphes: [
      "Il vise à développer les compétences numériques des femmes et des jeunes filles dans plusieurs domaines.",
    ],
    listeTitre: "Domaines de formation",
    liste: [
      "Marketing digital",
      "Community Management",
      "Intelligence artificielle",
      "Graphisme",
      "Communication digitale",
      "Développement personnel",
      "Leadership",
      "Entrepreneuriat numérique",
    ],
  },
  {
    slug: "elenge-mwasi-connekt",
    nom: "Elenge Mwasi Connekt",
    accroche: "Connecter les jeunes filles aux opportunités du numérique.",
    image: "/assets/img/schedule/02.jpg",
    paragraphes: [
      "Développé en partenariat avec le PNUD et le Ministère de la Jeunesse, Elenge Mwasi Connekt est un programme d'insertion et de renforcement des compétences numériques destiné aux jeunes filles.",
    ],
    chiffre: {
      valeur: "1 000+",
      libelle: "jeunes filles formées en deux ans",
      detail: "aux compétences numériques, à l'employabilité, au leadership et à l'entrepreneuriat.",
    },
  },
  {
    slug: "digi-elle",
    nom: "Digi'Elle",
    accroche: "Le programme d'élite de WomanCode.",
    image: "/assets/img/community/classe.jpg",
    paragraphes: [
      "Digi'Elle est un programme de leadership destiné à identifier, former et accompagner les futures ambassadrices WomanCode.",
    ],
    listeTitre: "Le programme développe",
    liste: [
      "Le leadership féminin",
      "La prise de parole en public",
      "La gestion de projets",
      "L'innovation",
      "L'engagement citoyen",
      "Les compétences numériques avancées",
    ],
    chiffre: {
      valeur: "200+",
      libelle: "jeunes femmes formées",
      detail: "et engagées comme ambassadrices de changement au sein de leurs communautés.",
    },
  },
  {
    slug: "nana-digital-tour",
    nom: "Nana Digital Tour",
    accroche: "Connecter les jeunes filles aux métiers du numérique.",
    image: "/assets/img/community/formation.jpg",
    paragraphes: [
      "Le Nana Digital Tour est une tournée nationale de conférences, de sensibilisation et de formation visant à rapprocher les jeunes filles des opportunités offertes par les nouvelles technologies.",
    ],
    listeTitre: "Villes du Congo où intervient le programme",
    liste: ["Brazzaville", "Pointe-Noire", "Nkayi", "Dolisie", "Oyo", "Ouesso"],
    note: "Avec une ambition d'extension à d'autres localités.",
    chiffre: {
      valeur: "800+",
      libelle: "jeunes filles sensibilisées",
      detail: "à travers les conférences, les rencontres d'inspiration, les panels et les ateliers organisés dans le cadre de cette tournée.",
    },
  },
  {
    slug: "femme-elite",
    nom: "Femme Élite",
    accroche: "Faire émerger une nouvelle génération de femmes leaders.",
    image: "/assets/img/schedule/03.jpg",
    paragraphes: [
      "Le programme Femme Élite accompagne les femmes dans le développement de leur leadership, de leurs compétences professionnelles et de leur capacité à entreprendre.",
      "Il favorise l'émergence d'une nouvelle génération de femmes leaders capables de contribuer activement au développement économique et social.",
    ],
  },
  {
    slug: "womancode-afrique",
    nom: "WomanCode s'ouvre à l'Afrique",
    accroche: "Construire un réseau africain de femmes engagées dans le numérique.",
    image: "/assets/img/venue/01.jpg",
    paragraphes: [
      "WomanCode poursuit son développement au-delà des frontières du Congo afin de construire un réseau africain de femmes engagées dans le numérique.",
    ],
    listeTitre: "Cette initiative permet de",
    liste: [
      "Développer des partenariats régionaux",
      "Renforcer les échanges de compétences",
      "Créer un réseau d'ambassadrices WomanCode",
      "Promouvoir les talents féminins africains",
    ],
    note: "Le programme compte déjà des ambassadrices au Togo et a vocation à s'étendre progressivement à d'autres pays du continent.",
  },
];

export const chiffresCles = [
  { valeur: "2019", texte: "Création de WomanCode" },
  { valeur: "2 500+", texte: "Femmes et jeunes filles formées" },
  { valeur: "5 000+", texte: "Femmes et jeunes sensibilisées" },
  { valeur: "1 000+", texte: "Bénéficiaires du programme Elenge Mwasi Connekt" },
  { valeur: "200+", texte: "Ambassadrices formées grâce au programme Digi'Elle" },
  { valeur: "800+", texte: "Jeunes filles sensibilisées par le Nana Digital Tour" },
  { valeur: "10+", texte: "Localités couvertes au Congo" },
  { valeur: "Togo", texte: "Premières ambassadrices WomanCode hors du Congo" },
];
