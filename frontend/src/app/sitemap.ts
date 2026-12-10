import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";

// Sitemap généré automatiquement ; les actualités dynamiques s'y ajouteront via l'API.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map((p) => ({
    url: `${site.url}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.path === "/actualites" ? "weekly" : "monthly",
    priority: p.priority,
  }));
}
