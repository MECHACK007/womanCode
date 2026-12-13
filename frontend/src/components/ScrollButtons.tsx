"use client";

import { useEffect, useRef, useState } from "react";

// Deux boutons flottants (en bas à droite) : remonter en haut de la page et descendre tout en bas.
// L'anneau autour du bouton « haut » indique la progression de lecture de la page.
export default function ScrollButtons() {
  const [haut, setHaut] = useState(false); // afficher « haut » : on a quitté le début de la page
  const [bas, setBas] = useState(true); // afficher « bas » : on n'est pas encore en bas
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const y = scrollY;
      setHaut(y > 400);
      setBas(y < max - 200);
      if (ring.current) ring.current.style.strokeDashoffset = String(100 - (max > 0 ? (y / max) * 100 : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const aller = (top: number) => {
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top, behavior: reduit ? "auto" : "smooth" });
  };

  const base =
    "grid h-12 w-12 place-items-center rounded-full shadow-xl transition-all duration-300 focus-visible:outline-offset-4";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 md:bottom-8 md:right-8">
      <button
        type="button"
        onClick={() => aller(0)}
        aria-label="Remonter en haut de la page"
        title="Haut de la page"
        tabIndex={haut ? 0 : -1}
        aria-hidden={!haut || undefined}
        className={`${base} group relative bg-ink text-white shadow-ink/30 hover:bg-brand ${haut ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        {/* Anneau de progression de lecture */}
        <svg viewBox="0 0 36 36" aria-hidden="true" className="absolute inset-0 -rotate-90">
          <circle cx="18" cy="18" r="16" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="2" />
          <circle ref={ring} cx="18" cy="18" r="16" fill="none" stroke="#7cc243" strokeWidth="2" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset="100" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative transition group-hover:-translate-y-0.5">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => aller(document.documentElement.scrollHeight)}
        aria-label="Descendre en bas de la page"
        title="Bas de la page"
        tabIndex={bas ? 0 : -1}
        aria-hidden={!bas || undefined}
        className={`${base} group gradient-brand text-white shadow-brand/30 hover:scale-105 ${bas ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:translate-y-0.5">
          <path d="M12 5v14m6-6-6 6-6-6" />
        </svg>
      </button>
    </div>
  );
}
