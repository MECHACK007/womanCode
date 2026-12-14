"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const liens = [
  { path: "/tableau-de-bord", label: "Tableau de bord", icon: "M3 13h8V3H3zm10 8h8V11h-8zM3 21h8v-6H3zm10-18v6h8V3z" },
  { path: "/demandes", label: "Demandes", icon: "M4 4h16v12H5.2L4 17.2zM8 9h8M8 12h5" },
];

export default function AdminNav({ base }: { base: string }) {
  // Selon le rendu, usePathname peut renvoyer le chemin public ou le chemin interne réécrit.
  const pathname = usePathname();
  const relatif = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\/backoffice/, "");

  return (
    <nav aria-label="Administration" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
      {liens.map((l) => {
        const href = `${base}${l.path}`;
        const actif = relatif === l.path || relatif.startsWith(`${l.path}/`);
        return (
          <Link
            key={l.path}
            href={href}
            aria-current={actif ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              actif ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={l.icon} />
            </svg>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
