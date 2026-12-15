import "server-only";
import { cache } from "react";
import { apiGet } from "@/lib/api";
import { programmesPhares, type ProgrammeDetail } from "@/lib/programmes";
import { nav, programmesMenu, type NavItem } from "@/lib/site";
import {
  bureauFallback,
  fallback,
  galerieFallback,
  type Actualite,
  type Ambassadrice,
  type Membre,
  type Partenaire,
  type Photo,
  type Programme,
  type Temoignage,
} from "@/lib/contenus-repli";

// Contenus de la page d'accueil.
// Source : l'API (gérée depuis l'admin). Si l'API ne répond pas, on affiche ces
// contenus de repli, repris de l'ancien site : la page n'est jamais vide.

export type { Actualite, Ambassadrice, Membre, Partenaire, Photo, Programme, Temoignage } from "@/lib/contenus-repli";

const orFallback = <T,>(data: T[] | null, fb: T[]) => (data && data.length > 0 ? data : fb);

// Liste complète des ambassadrices (page « Nos ambassadrices »).
export async function getAmbassadrices() {
  return orFallback(await apiGet<Ambassadrice[]>("/ambassadrices"), fallback.ambassadrices);
}

// Membres du bureau (page « Le bureau »), gérés dans l'admin (table Equipe).
// Repli : seule la présidence, connue avec certitude ; le reste s'ajoute depuis l'admin.
export async function getBureau() {
  return orFallback(await apiGet<Membre[]>("/equipe"), bureauFallback);
}

// ---------- Galerie ----------
export async function getGalerie() {
  return orFallback(await apiGet<Photo[]>("/galerie"), galerieFallback).filter((p) => p.image);
}

// ---------- Actualités ----------
export type ActualiteDetail = Actualite & { contenuFr: string | null };

export async function getActualites() {
  return orFallback(await apiGet<Actualite[]>("/actualites"), fallback.actualites);
}

// Article complet depuis l'API ; à défaut, l'entrée de repli (titre, image) si le slug est connu.
export async function getActualite(slug: string): Promise<ActualiteDetail | null> {
  if (!/^[a-z0-9-]{1,160}$/.test(slug)) return null;
  const item = await apiGet<ActualiteDetail>(`/actualites/${slug}`);
  if (item) return item;
  const fb = fallback.actualites.find((a) => a.slug === slug);
  return fb ? { ...fb, contenuFr: null } : null;
}

export async function getTemoignages() {
  return orFallback(await apiGet<Temoignage[]>("/temoignages"), fallback.temoignages);
}

export async function getPartenaires() {
  return orFallback(await apiGet<Partenaire[]>("/partenaires"), fallback.partenaires).filter(
    (p) => p.image && p.nom !== "WomanCode",
  );
}

// Accueil : au plus 5 témoignages, les plus récents. Le 6e publié remplace le plus ancien
// (la page « Tous les témoignages » les garde tous). Sans identifiant (contenu de repli) : ordre d'origine.
export const TEMOIGNAGES_ACCUEIL = 5;
const recents = (liste: Temoignage[]) =>
  liste.some((t) => t.id == null)
    ? liste.slice(0, TEMOIGNAGES_ACCUEIL)
    : [...liste].sort((a, b) => (b.id ?? 0) - (a.id ?? 0)).slice(0, TEMOIGNAGES_ACCUEIL);

// Les 5 appels partent en parallèle : le temps total = l'appel le plus lent, pas la somme.
export async function getHomeContent() {
  const [programmes, temoignages, ambassadrices, partenaires, actualites] = await Promise.all([
    apiGet<Programme[]>("/programmes"),
    apiGet<Temoignage[]>("/temoignages"),
    apiGet<Ambassadrice[]>("/ambassadrices"),
    apiGet<Partenaire[]>("/partenaires"),
    apiGet<Actualite[]>("/actualites"),
  ]);
  return {
    programmes: orFallback(programmes, fallback.programmes),
    temoignages: recents(orFallback(temoignages, fallback.temoignages)),
    ambassadrices: orFallback(ambassadrices, fallback.ambassadrices),
    partenaires: orFallback(partenaires, fallback.partenaires).filter((p) => p.image && p.nom !== "WomanCode"),
    actualites: orFallback(actualites, fallback.actualites).slice(0, 3),
  };
}

// ---------- Programmes (gérés dans l'admin) ----------
type ProgrammeApi = {
  slug: string; nomFr: string; descriptionFr: string | null; contenuFr: string | null;
  listeTitreFr: string | null; listeFr: string | null; noteFr: string | null;
  chiffreValeur: string | null; chiffreLibelleFr: string | null; chiffreDetailFr: string | null;
  image: string | null;
};

const lignes = (t: string | null, separateur: RegExp) =>
  (t ?? "").split(separateur).map((x) => x.trim()).filter(Boolean);

const versDetail = (p: ProgrammeApi): ProgrammeDetail => ({
  slug: p.slug,
  nom: p.nomFr,
  accroche: p.descriptionFr ?? "",
  image: p.image ?? "/assets/img/schedule/01.jpg",
  // Paragraphes séparés par une ligne vide ; éléments de liste, un par ligne.
  paragraphes: lignes(p.contenuFr, /\n\s*\n/),
  listeTitre: p.listeTitreFr ?? undefined,
  liste: p.listeFr ? lignes(p.listeFr, /\n/) : undefined,
  note: p.noteFr ?? undefined,
  chiffre: p.chiffreValeur
    ? { valeur: p.chiffreValeur, libelle: p.chiffreLibelleFr ?? "", detail: p.chiffreDetailFr ?? "" }
    : undefined,
});

// Programmes publiés, dans l'ordre choisi dans l'admin. `cache` : un seul appel API par
// rendu de page, même si l'en-tête, le pied de page et la page en ont besoin.
// Repli sur les contenus écrits en dur si l'API ne répond pas.
export const getProgrammes = cache(async (): Promise<ProgrammeDetail[]> => {
  const data = await apiGet<ProgrammeApi[]>("/programmes");
  return data && data.length > 0 ? data.map(versDetail) : programmesPhares;
});

// Menu principal avec la liste des programmes à jour (icône et description connues gardées).
const ICONE_PROGRAMME = "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5";
export const getNav = cache(async (): Promise<readonly NavItem[]> => {
  const programmes = await getProgrammes();
  const connus = new Map(programmesMenu.map((m) => [m.path, m]));
  const enfants = programmes.map((p) => {
    const path = `/programmes/${p.slug}`;
    const m = connus.get(path);
    return { path, label: p.nom, desc: m?.desc ?? p.accroche, icon: m?.icon ?? ICONE_PROGRAMME };
  });
  return nav.map((item) =>
    item.path === "/programmes"
      ? {
          ...item,
          children: enfants,
          overview: item.overview && { ...item.overview, text: `${enfants.length} programmes pour former, inspirer et connecter.` },
        }
      : item,
  );
});
