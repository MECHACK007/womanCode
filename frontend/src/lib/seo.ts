import type { Metadata } from "next";
import { site } from "@/lib/site";

// Google coupe la description vers 160 caractères : on coupe proprement, au mot.
export function couper(texte: string, max = 160): string {
  const t = texte.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const coupe = t.slice(0, max - 1);
  return `${coupe.slice(0, coupe.lastIndexOf(" ") > 80 ? coupe.lastIndexOf(" ") : max - 1).replace(/[\s,;:.]+$/, "")}…`;
}

type Options = {
  title: string;
  description: string;
  /** Chemin de la page, ex. « /temoignages » : sert d'adresse canonique et d'URL de partage. */
  path: string;
  /** Image de partage propre à la page (sinon l'image d'accueil). */
  image?: string;
  type?: "website" | "article";
};

// Métadonnées complètes d'une page : titre, description, adresse canonique ET aperçu de partage.
// Sans cela, un lien partagé sur WhatsApp/Facebook afficherait le titre de l'accueil au lieu de celui de la page
// (Next.js hérite l'ensemble de « openGraph » du parent quand la page n'en déclare pas).
export function pageMeta({ title, description, path, image, type = "website" }: Options): Metadata {
  const desc = couper(description);
  const titreComplet = `${title} | ${site.name}`;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      title: titreComplet,
      description: desc,
      url: path,
      images: [image ? { url: image, alt: title } : { url: "/img/partage.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: titreComplet, description: desc },
  };
}
