"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Pages dont le haut est un héros sombre plein écran : le header y est transparent.
const HERO_PAGES = new Set(["/", "/a-propos", "/don", "/don/payer", "/ambassadrices", "/temoignages", "/galerie", "/partenaires", "/faq", "/bureau", "/impact", "/programmes", "/actualites", "/contact"]);

// Enveloppe du header : transparent (texte blanc) en haut des pages à héros sombre ;
// blanc et flouté dès qu'on défile ou sur les autres pages.
// Les enfants s'adaptent via les variantes `group-data-[hero=true]/header:`.
export default function HeaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hero = (HERO_PAGES.has(pathname) || pathname.startsWith("/impact/") || pathname.startsWith("/ambassadrices/") || pathname.startsWith("/programmes/")) && atTop;

  return (
    <header
      data-hero={hero}
      className={`group/header sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        hero ? "border-transparent bg-transparent" : "border-black/5 bg-white/90 shadow-[0_1px_20px_rgba(18,38,27,0.06)] backdrop-blur"
      }`}
    >
      {children}
    </header>
  );
}
