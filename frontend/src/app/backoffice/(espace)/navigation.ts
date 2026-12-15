// Menu de l'administration et jeu d'icônes (tracés SVG 24×24, trait de 2).
// Partagé par la barre latérale, la barre du haut et le tableau de bord.

export const ICONES = {
  tableau: "M3 13h8V3H3zm10 8h8V11h-8zM3 21h8v-6H3zm10-18v6h8V3z",
  demandes: "M4 4h16v12H5.2L4 17.2zM8 9h8M8 12h5",
  newsletter: "M4 6h16v12H4zm0 0 8 7 8-7",
  actualites: "M4 5h13v14H6a2 2 0 0 1-2-2zm13 4h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5",
  programmes: "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5",
  temoignages: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z",
  ambassadrices: "m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9z",
  equipe: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2",
  partenaires: "m11 17 2 2a1 1 0 1 0 3-3m-5 1-3-3m3 3a1 1 0 1 1-3 3l-4-4 4-6 3 1 3-1 4 6-3 3m-6-8 3 3",
  galerie: "M4 5h16v14H4zm0 11 5-5 4 4 3-3 4 4M15 9h.01",
  medias: "M12 16V4m0 0-4 4m4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3",
  utilisateurs: "M16 19a4 4 0 0 0-8 0m4-7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 7a3 3 0 0 0-3-3m1-7a2.5 2.5 0 0 1 0 5",
  journal: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  compte: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  plus: "M12 5v14M5 12h14",
  recherche: "m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z",
  externe: "M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  sortie: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3",
  fleche: "M5 12h14m-6-6 6 6-6 6",
  retour: "M19 12H5m6-6-6 6 6 6",
  telecharger: "M12 4v12m0 0-4-4m4 4 4-4M4 20h16",
  cle: "M15 7a2 2 0 0 1 2 2m4 0a6 6 0 0 1-7.7 5.7L11 17H9v2H7v2H3v-3.6l6.3-6.3A6 6 0 1 1 21 9Z",
  bouclier: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",
  corbeille: "M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3",
  crayon: "M4 20h4L19 9l-4-4L4 16zm9-13 4 4",
  horloge: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  coche: "m5 12 5 5L20 7",
  etoile: "m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8-4.3-4.1 5.9-.9z",
  oeil: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  eclair: "M13 2 4 14h7l-1 8 9-12h-7z",
  video: "M3 6.5A1.5 1.5 0 0 1 4.5 5h10A1.5 1.5 0 0 1 16 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 17.5zM16 10l5-3v10l-5-3",
  lien: "M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1",
  photos: "M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm8 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7",
} as const;
export type NomIcone = keyof typeof ICONES;

export type Lien = { path: string; label: string; icone: NomIcone; admin?: boolean };

export const GROUPES: { titre: string; liens: Lien[] }[] = [
  {
    titre: "Suivi",
    liens: [
      { path: "/tableau-de-bord", label: "Tableau de bord", icone: "tableau" },
      { path: "/demandes", label: "Demandes", icone: "demandes" },
      { path: "/newsletter", label: "Newsletter", icone: "newsletter" },
    ],
  },
  {
    titre: "Contenus",
    liens: [
      { path: "/actualites", label: "Actualités", icone: "actualites" },
      { path: "/programmes", label: "Programmes", icone: "programmes" },
      { path: "/temoignages", label: "Témoignages", icone: "temoignages" },
      { path: "/ambassadrices", label: "Ambassadrices", icone: "ambassadrices" },
      { path: "/equipe", label: "Bureau", icone: "equipe" },
      { path: "/partenaires", label: "Partenaires", icone: "partenaires" },
      { path: "/galerie", label: "Galerie", icone: "galerie" },
      { path: "/medias", label: "Médias", icone: "medias" },
    ],
  },
  {
    titre: "Administration",
    liens: [
      { path: "/utilisateurs", label: "Utilisateurs", icone: "utilisateurs", admin: true },
      { path: "/journal", label: "Journal d'audit", icone: "journal", admin: true },
      { path: "/compte", label: "Mon compte", icone: "compte" },
    ],
  },
];

/** Chemin relatif à l'espace (« /actualites/3 »), que la page soit servie sous le chemin secret ou sous /backoffice. */
export function cheminRelatif(pathname: string, base: string) {
  return pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\/backoffice/, "");
}

export function lienActif(relatif: string) {
  for (const g of GROUPES)
    for (const l of g.liens) if (relatif === l.path || relatif.startsWith(`${l.path}/`)) return { groupe: g.titre, lien: l };
  return null;
}
