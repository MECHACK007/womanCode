"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

// Numérote chaque page visitée dans l'onglet (dans history.state) et retient sa position de défilement,
// pour que le bouton « Retour » ramène à la page précédente du site, exactement au même endroit.
// Rien n'est affiché.
const SEQ = "wc-nav-seq";
const ENTREE = "wc-nav-entree";
const RESTAURER = "wc-nav-restaurer";
const cleScroll = (idx: number) => `wc-nav-scroll-${idx}`;
// Premier passage depuis le chargement du document (arrivée directe, nouvel onglet, lien externe).
let premierPassage = true;

const idxActuel = () => (window.history.state as { wcIdx?: number } | null)?.wcIdx;

export default function NavTracker() {
  const pathname = usePathname();
  const search = useSearchParams();

  // Numérotation de la page + retour à la position enregistrée après un « Retour ».
  useEffect(() => {
    let annule = false;
    try {
      const etat = (window.history.state ?? {}) as Record<string, unknown>;
      if (typeof etat.wcIdx !== "number") {
        const idx = Number(sessionStorage.getItem(SEQ) ?? "0") + 1;
        sessionStorage.setItem(SEQ, String(idx));
        window.history.replaceState({ ...etat, wcIdx: idx }, "");
        // Page arrivée « à froid » : c'est le point d'entrée, on ne peut pas revenir avant elle.
        if (premierPassage || !sessionStorage.getItem(ENTREE)) sessionStorage.setItem(ENTREE, String(idx));
      } else if (sessionStorage.getItem(RESTAURER)) {
        sessionStorage.removeItem(RESTAURER);
        const cible = Number(sessionStorage.getItem(cleScroll(etat.wcIdx)) ?? "NaN");
        if (Number.isFinite(cible)) {
          // La page se construit progressivement (images, sections) : on réessaie jusqu'à atteindre la position.
          const debut = performance.now();
          const essayer = () => {
            if (annule) return;
            window.scrollTo({ top: cible, behavior: "instant" as ScrollBehavior });
            if (Math.abs(window.scrollY - cible) > 2 && performance.now() - debut < 2500) requestAnimationFrame(essayer);
          };
          requestAnimationFrame(essayer);
        }
      }
      premierPassage = false;
    } catch {
      // Stockage indisponible : le bouton « Retour » utilisera simplement la page parente.
    }
    return () => {
      annule = true;
    };
  }, [pathname, search]);

  // Mémorise la position de défilement de la page affichée.
  useEffect(() => {
    let raf = 0;
    const enregistrer = () => {
      raf = 0;
      const idx = idxActuel();
      if (typeof idx === "number") {
        try {
          sessionStorage.setItem(cleScroll(idx), String(Math.round(window.scrollY)));
        } catch {}
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(enregistrer);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

/** Vrai si la page actuelle a une page précédente sur le site dans cet onglet. */
export function peutRevenir(): boolean {
  try {
    const idx = idxActuel();
    const entree = Number(sessionStorage.getItem(ENTREE));
    return typeof idx === "number" && entree > 0 && idx > entree;
  } catch {
    return false;
  }
}

/** À appeler juste avant router.back() : la page précédente reprendra sa position exacte. */
export function preparerRetour() {
  try {
    sessionStorage.setItem(RESTAURER, "1");
  } catch {}
}
