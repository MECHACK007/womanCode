import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, ADMIN_INTERNAL, getAdminBase } from "@/lib/admin/config";

// Accès caché à l'administration :
// - /backoffice (le vrai dossier) n'est jamais servi en direct : 404 ;
// - /<ADMIN_PATH> affiche la connexion ;
// - /<ADMIN_PATH>/… sans cookie de session : 404, comme si la page n'existait pas.
// Le middleware ne vérifie que la présence du cookie ; la validité de la session
// est contrôlée par l'API à chaque page (src/app/backoffice/(espace)/layout.tsx).
// Pages de l'admin accessibles sans session (sous le chemin secret uniquement).
const PAGES_PUBLIQUES = ["/mot-de-passe-oublie", "/reinitialiser"];

const notFound =(req: NextRequest) => NextResponse.rewrite(new URL("/__introuvable", req.url));

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === ADMIN_INTERNAL || pathname.startsWith(`${ADMIN_INTERNAL}/`)) return notFound(req);

  const base = getAdminBase();
  if (!base || (pathname !== base && !pathname.startsWith(`${base}/`))) return NextResponse.next();

  const rest = pathname.slice(base.length).replace(/\/$/, "");
  if (rest && !PAGES_PUBLIQUES.includes(rest) && !req.cookies.has(ADMIN_COOKIE)) return notFound(req);

  const url = req.nextUrl.clone();
  url.pathname = `${ADMIN_INTERNAL}${rest}`;
  const res = NextResponse.rewrite(url);
  // Jamais indexé, jamais mis en cache.
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  // Ignore les fichiers statiques et les ressources internes de Next.js.
  // <chemin>/televersement-video : vidéos envoyées en flux, à ne pas faire passer par le middleware
  // (il garderait tout le corps en mémoire) ; la route vérifie elle-même le chemin secret.
  matcher: ["/((?!_next/|img/|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml|(?!backoffice/)[^/]+/televersement-video$).*)"],
};
