// Informations du site, source unique pour le SEO, le footer et les données structurées.
export const site = {
  name: "WomanCode",
  // Interrupteur du bandeau cookies et du lien « Gérer mes cookies » (true pour les remettre).
  // Tant qu'il est désactivé, le site ne mémorise aucun choix : les vidéos YouTube/Facebook restent masquées derrière leur carte « Autoriser et lire ».
  bandeauCookies: false,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "fr_FR",
  tagline: "L'inclusion numérique des femmes et des jeunes filles au Congo",
  // Phrase d'accroche de l'onglet du navigateur (prolonge le slogan « Elle change le monde »).
  slogan: "Elle code. Elle ose. Elle change le monde.",
  description:
    "WomanCode : former, inspirer, connecter et transformer. Leadership féminin, inclusion numérique et autonomisation des femmes et des jeunes filles au Congo et en Afrique.",
  keywords: [
    "WomanCode", "femmes", "numérique", "Congo", "Brazzaville",
    "leadership féminin", "formation", "tech", "inclusion numérique", "Afrique",
  ],
  contact: {
    email: "contact@womancode.cg",
    phone: "+242065455981",
    phoneLabel: "+242 06 545 59 81",
    // Adresse reprise de l'affiche Digi'Elles.
    street: "127 avenue des 3 Martyrs, immeuble Jaune, 3e étage",
    landmark: "À côté de la station X-Oil, en face de l'hôpital Jane-Vialle",
    city: "Brazzaville",
    country: "République du Congo",
  },
  // Mentions légales : à compléter par l'association. Un champ vide n'est pas affiché sur la page.
  legal: {
    /** Forme juridique, ex. « Association à but non lucratif ». */
    forme: "" as string,
    /** Numéro et date du récépissé de déclaration (ou d'immatriculation). */
    immatriculation: "" as string,
    /** Nom et fonction de la personne qui dirige la publication du site. */
    directeurPublication: "" as string,
    /** Hébergeur du site : nom, adresse, site web. */
    hebergeur: { nom: "" as string, adresse: "" as string, site: "" as string },
    /** Conception et développement du site (facultatif). */
    conception: "MB-Rosca" as string,
    miseAJour: "décembre 2026",
  },
} as const;

// ---------- Navigation du header ----------
// Une entrée avec `children` devient un menu déroulant (méga-menu sur ordinateur, accordéon sur mobile).
// `icon` : tracé SVG (viewBox 24×24) ; `desc` : courte description sous le libellé.
export type SubItem = { path: string; label: string; desc: string; icon: string };
export type NavItem = {
  path: string;
  label: string;
  children?: readonly SubItem[];
  /** Lien « tout voir » affiché en pied de menu. */
  overview?: { path: string; label: string; text: string };
  /** Carte illustrée à droite du menu. */
  feature?: { path: string; image: string; title: string; text: string };
};

export const programmesMenu: readonly SubItem[] = [
  { path: "/programmes/womancode-academy", label: "WomanCode Academy", desc: "Notre programme de formation phare", icon: "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5" },
  { path: "/programmes/elenge-mwasi-connekt", label: "Elenge Mwasi Connekt", desc: "Les jeunes filles et les opportunités du numérique", icon: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m1 7a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" },
  { path: "/programmes/digi-elle", label: "Digi'Elle", desc: "Former les futures ambassadrices", icon: "m12 3 2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9L12 3Z" },
  { path: "/programmes/nana-digital-tour", label: "Nana Digital Tour", desc: "La tournée nationale de sensibilisation", icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
  { path: "/programmes/femme-elite", label: "Femme Élite", desc: "Leadership et entrepreneuriat féminin", icon: "M3 20h18M4 8l4 4 4-7 4 7 4-4-2 9H6L4 8Z" },
  { path: "/programmes/womancode-afrique", label: "WomanCode s'ouvre à l'Afrique", desc: "Un réseau panafricain de talents", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" },
];

export const communauteMenu: readonly SubItem[] = [
  { path: "/ambassadrices", label: "Nos ambassadrices", desc: "Le réseau qui porte la mission", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
  { path: "/bureau", label: "Le bureau", desc: "L'équipe qui pilote WomanCode", icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2" },
  { path: "/temoignages", label: "Témoignages", desc: "Elles racontent leur parcours", icon: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" },
  { path: "/partenaires", label: "Partenaires", desc: "Ils nous font confiance", icon: "M4 8h16v11H4V8Zm5 0V5h6v3m-11 5h16" },
  { path: "/impact", label: "Notre impact", desc: "Nos résultats en chiffres", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
  { path: "/faq", label: "FAQ", desc: "Vos questions, nos réponses", icon: "M9.1 9a3 3 0 1 1 4.2 2.7c-.8.4-1.3 1.1-1.3 2V14m0 3h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" },
  { path: "/don", label: "Faire un don", desc: "Soutenez notre action", icon: "M12 20s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z" },
];

export const nav: readonly NavItem[] = [
  { path: "/a-propos", label: "À propos" },
  {
    path: "/programmes",
    label: "Programmes",
    children: programmesMenu,
    overview: { path: "/programmes", label: "Tous les programmes", text: "6 programmes pour former, inspirer et connecter." },
    feature: { path: "/programmes", image: "/assets/img/schedule/03.jpg", title: "2 500+ femmes formées", text: "Depuis 2019, au Congo et au-delà." },
  },
  {
    path: "/ambassadrices",
    label: "La communauté",
    children: communauteMenu,
    overview: { path: "/contact", label: "Nous rejoindre", text: "Bénéficiaire, ambassadrice ou partenaire : il y a une place pour vous." },
    feature: { path: "/ambassadrices", image: "/assets/img/schedule/01.jpg", title: "200+ ambassadrices", text: "Formées pour porter le changement." },
  },
  { path: "/galerie", label: "Galerie" },
  { path: "/actualites", label: "Actualités" },
  { path: "/contact", label: "Contact" },
];

// Pages publiques : alimentent le menu et le sitemap.
export const pages = [
  { path: "/", label: "Accueil", priority: 1 },
  { path: "/a-propos", label: "À propos", priority: 0.8 },
  { path: "/programmes", label: "Programmes", priority: 0.9 },
  { path: "/ambassadrices", label: "Nos ambassadrices", priority: 0.7 },
  { path: "/impact", label: "Impact", priority: 0.7 },
  { path: "/actualites", label: "Actualités", priority: 0.8 },
  { path: "/galerie", label: "Galerie", priority: 0.5 },
  { path: "/contact", label: "Contact", priority: 0.7 },
  { path: "/mentions-legales", label: "Mentions légales", priority: 0.3 },
  { path: "/confidentialite", label: "Confidentialité", priority: 0.3 },
  { path: "/cgu", label: "Conditions d'utilisation", priority: 0.3 },
] as const;
