import type { MetadataRoute } from "next";
import { getActualites } from "@/lib/content";
import { chiffres } from "@/lib/chiffres";
import { programmesPhares } from "@/lib/programmes";
import { communauteMenu, pages, site } from "@/lib/site";

// Sitemap généré automatiquement, articles d'actualité compris (lus depuis l'API).
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const statiques: MetadataRoute.Sitemap = pages.map((p) => ({
    url: `${site.url}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.path === "/actualites" ? "weekly" : "monthly",
    priority: p.priority,
  }));
  const programmes: MetadataRoute.Sitemap = programmesPhares.map((p) => ({
    url: `${site.url}/programmes/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  const pagesChiffres: MetadataRoute.Sitemap = chiffres.map((c) => ({
    url: `${site.url}/impact/${c.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const dejaListees = new Set<string>(pages.map((p) => p.path));
  const communaute: MetadataRoute.Sitemap = communauteMenu
    .filter((c) => !c.path.includes("#") && !dejaListees.has(c.path))
    .map((c) => ({ url: `${site.url}${c.path}`, lastModified, changeFrequency: "monthly", priority: 0.6 }));
  const articles: MetadataRoute.Sitemap = (await getActualites()).map((a) => ({
    url: `${site.url}/actualites/${a.slug}`,
    lastModified: a.datePub ? new Date(a.datePub) : lastModified,
    changeFrequency: "yearly",
    priority: 0.5,
  }));
  return [...statiques, ...programmes, ...pagesChiffres, ...communaute, ...articles];
}
