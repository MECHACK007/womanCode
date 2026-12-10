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
