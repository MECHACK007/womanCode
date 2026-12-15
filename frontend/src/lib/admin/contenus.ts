import "server-only";

import { STATUTS_CONTENU } from "./labels";

// Lecture des filtres d'une liste de contenus (?q=…&statut=…&page=…), validés avant l'appel API.
export function filtresListe(sp: { q?: string; statut?: string; page?: string; attente?: string }) {
  const q = sp.q?.trim().slice(0, 100) ?? "";
  const statut = sp.statut && Object.hasOwn(STATUTS_CONTENU, sp.statut) ? sp.statut : "";
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const attente = sp.attente === "1";
  const u = new URLSearchParams();
  if (q) u.set("q", q);
  if (statut) u.set("statut", statut);
  if (attente) u.set("attente", "1");
  if (page > 1) u.set("page", String(page));
  return { q, statut, page, attente, query: u.toString() };
}

export const messageFlash = (sp: { enregistre?: string; supprime?: string; publie?: string; refuse?: string }) =>
  sp.publie ? "Publié : le témoignage est en ligne, et la personne a été remerciée par e-mail."
    : sp.refuse ? "Témoignage refusé : il a été supprimé."
    : sp.enregistre ? "Enregistré : le site est à jour."
    : sp.supprime ? "Supprimé." : undefined;

export type Page<T> = { items: T[]; total: number; page: number; pageSize: number };
