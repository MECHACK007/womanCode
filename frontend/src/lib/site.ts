// Informations du site, source unique pour le SEO, le footer et les données structurées.
export const site = {
  name: "WomanCode",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "fr_FR",
  tagline: "L'inclusion numérique des femmes et des jeunes filles au Congo",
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
    city: "Brazzaville",
    country: "République du Congo",
  },
} as const;

// Sous-menu « Programmes » du header.
export const programmesMenu = [
  { path: "/programmes", label: "Tous les programmes" },
  { path: "/programmes/womancode-academy", label: "WomanCode Academy" },
  { path: "/programmes/elenge-mwasi-connekt", label: "Elenge Mwasi Connekt" },
  { path: "/programmes/digi-elle", label: "Digi'Elle" },
  { path: "/programmes/nana-digital-tour", label: "Nana Digital Tour" },
  { path: "/programmes/femme-elite", label: "Femme Élite" },
] as const;

// Navigation du header. Une entrée avec `children` devient un menu déroulant.
// Les liens « /# » mènent aux sections de l'accueil ; les autres, à leur page.
export type NavItem = { path: string; label: string; children?: readonly { path: string; label: string }[] };

export const communauteMenu = [
  { path: "/#ambassadrices", label: "Nos ambassadrices" },
  { path: "/bureau", label: "Le bureau" },
  { path: "/#temoignages", label: "Témoignages" },
  { path: "/#partenaires", label: "Partenaires" },
  { path: "/faq", label: "FAQ" },
  { path: "/impact", label: "Notre impact" },
  { path: "/don", label: "Faire un don" },
] as const;

export const nav: readonly NavItem[] = [
  { path: "/a-propos", label: "À propos" },
  { path: "/programmes", label: "Programmes", children: programmesMenu },
  { path: "/#ambassadrices", label: "La communauté", children: communauteMenu },
  { path: "/galerie", label: "Galerie" },
  { path: "/actualites", label: "Actualités" },
  { path: "/contact", label: "Contact" },
];

// Pages publiques : alimentent le menu et le sitemap.
export const pages = [
  { path: "/", label: "Accueil", priority: 1 },
  { path: "/a-propos", label: "À propos", priority: 0.8 },
  { path: "/programmes", label: "Programmes", priority: 0.9 },
  { path: "/impact", label: "Impact", priority: 0.7 },
  { path: "/actualites", label: "Actualités", priority: 0.8 },
  { path: "/galerie", label: "Galerie", priority: 0.5 },
  { path: "/contact", label: "Contact", priority: 0.7 },
] as const;
