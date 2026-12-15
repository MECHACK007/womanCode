"use client";

import { useSyncExternalStore } from "react";

// Choix de la visiteuse sur les contenus de services tiers (vidéos YouTube et Facebook).
// Mémorisé dans le navigateur (localStorage, pas un cookie) pendant 6 mois, puis redemandé.
// Tant qu'aucun choix n'est fait, aucun service tiers n'est chargé.

const CLE = "wc-consentement";
const EVENEMENT = "wc-consentement";
const OUVRIR = "wc-consentement-ouvrir";
const DUREE = 180 * 24 * 3600 * 1000;
const SERVEUR = "serveur";

export type Choix = { medias: boolean; date: number };

// Si le navigateur refuse le stockage (navigation privée), le choix vaut pour la page en cours.
let memoire = "";

const lire = () => {
  try {
    return localStorage.getItem(CLE) ?? memoire;
  } catch {
    return memoire;
  }
};

const abonner = (cb: () => void) => {
  addEventListener(EVENEMENT, cb);
  addEventListener("storage", cb);
  return () => {
    removeEventListener(EVENEMENT, cb);
    removeEventListener("storage", cb);
  };
};

function analyser(brut: string): Choix | null {
  if (!brut) return null;
  try {
    const c = JSON.parse(brut) as Partial<Choix>;
    if (typeof c.medias !== "boolean" || typeof c.date !== "number") return null;
    return Date.now() - c.date < DUREE ? { medias: c.medias, date: c.date } : null;
  } catch {
    return null;
  }
}

/** `pret` : le navigateur a été lu (faux pendant le rendu serveur). `choix` : null tant que rien n'est décidé. */
export function useConsentement() {
  const brut = useSyncExternalStore(abonner, lire, () => SERVEUR);
  const pret = brut !== SERVEUR;
  return { pret, choix: pret ? analyser(brut) : null };
}

export function enregistrerChoix(medias: boolean) {
  memoire = JSON.stringify({ medias, date: Date.now() } satisfies Choix);
  try {
    localStorage.setItem(CLE, memoire);
  } catch {
    /* stockage refusé : on garde le choix en mémoire pour cette page */
  }
  dispatchEvent(new Event(EVENEMENT));
}

/** Rouvre le bandeau pour changer d'avis (lien « Gérer mes cookies »). */
export const rouvrirBandeau = () => dispatchEvent(new Event(OUVRIR));

export function surOuverture(cb: () => void) {
  addEventListener(OUVRIR, cb);
  return () => removeEventListener(OUVRIR, cb);
}
