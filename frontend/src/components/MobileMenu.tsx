"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Le menu reste un <details> natif (fonctionne sans JS).
// Ce petit composant le referme, accordéons compris :
// - dès qu'on touche un lien (même vers la page déjà ouverte) ;
// - après chaque changement de page (bouton retour, etc.).
export default function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  const close = () => {
    const menu = ref.current;
    if (!menu) return;
    menu.querySelectorAll("details[open]").forEach((d) => ((d as HTMLDetailsElement).open = false));
    menu.open = false;
  };

  useEffect(close, [pathname]);

  return (
    <details
      ref={ref}
      className="group relative lg:hidden"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) close();
      }}
    >
      {children}
    </details>
  );
}
