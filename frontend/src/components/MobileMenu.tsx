"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Le menu reste un <details> natif (fonctionne sans JS) ;
// ce petit composant le referme simplement après chaque changement de page.
export default function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return (
    <details ref={ref} className="group relative lg:hidden">
      {children}
    </details>
  );
}
