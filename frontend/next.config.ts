import type { NextConfig } from "next";

// En-têtes de sécurité (OWASP A05 : mauvaise configuration de sécurité).
// La CSP stricte avec nonce sera ajoutée dans le middleware au moment des pages.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Racine explicite : évite que Next.js prenne un package-lock.json parent par erreur.
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Les images optimisées restent 30 jours dans le navigateur (60 s par défaut) : les pages suivantes
    // et les retours sur le site ne les retéléchargent pas.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Miniatures des vidéos YouTube (actualités sans image de couverture).
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // HTTPS obligatoire en production : toute requête arrivée en http (le proxy de l'hébergeur indique le
  // protocole d'origine dans X-Forwarded-Proto) est redirigée de façon permanente vers la même adresse en https.
  // Rien en développement local, qui reste en http.
  async redirects() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [
          { type: "header", key: "x-forwarded-proto", value: "http" },
          { type: "host", value: "(?<hote>.+)" },
        ],
        destination: "https://:hote/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Images et logos du site (dossier public) : 30 jours de cache, puis mise à jour en arrière-plan.
    const cacheLong = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/assets/:path*", headers: cacheLong },
      { source: "/img/:path*", headers: cacheLong },
    ];
  },
};

export default nextConfig;
