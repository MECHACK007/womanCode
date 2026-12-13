"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { peutRevenir, preparerRetour } from "@/components/NavTracker";

// Bouton « Retour » avec une flèche, en haut des pages intérieures.
// Il revient à la page précédente du site, au même endroit de la page (historique du navigateur).
// Si la visiteuse est arrivée directement ici (lien partagé, nouvel onglet), il mène à la page parente `href`.
export default function BackButton({
  href = "/",
  label = "Retour",
  light = false,
  className = "",
  style,
}: {
  href?: string;
  label?: string;
  light?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const router = useRouter();

  return (
    <Link
      href={href}
      style={style}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (peutRevenir()) {
          e.preventDefault();
          preparerRetour();
          router.back();
        }
      }}
      className={`group flex w-fit items-center gap-3 text-sm font-semibold transition ${
        light ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-ink"
      } ${className}`}
    >
      <span
        className={`grid h-10 w-10 place-items-center rounded-full ring-1 transition duration-300 group-hover:-translate-x-1 ${
          light
            ? "bg-white/10 ring-white/25 backdrop-blur group-hover:bg-white group-hover:text-ink"
            : "bg-white shadow-sm ring-black/10 group-hover:bg-brand group-hover:text-white group-hover:ring-brand"
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5m6 6-6-6 6-6" />
        </svg>
      </span>
      {label}
    </Link>
  );
}
