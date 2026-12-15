// Libellés et couleurs des demandes, partagés par les pages d'administration.

export const TYPES_DEMANDE = {
  contact: "Contact",
  candidature: "Candidature",
  ambassadrice: "Ambassadrice",
  partenaire: "Partenariat",
  intervention: "Intervention",
  don: "Don",
} as const;
export type TypeDemande = keyof typeof TYPES_DEMANDE;

export const STATUTS_DEMANDE = {
  NOUVEAU: { label: "Nouveau", ton: "ambre", classe: "bg-amber-100 text-amber-800 ring-amber-200" },
  EN_COURS: { label: "En cours", ton: "bleu", classe: "bg-sky-100 text-sky-800 ring-sky-200" },
  TRAITE: { label: "Traité", ton: "vert", classe: "bg-emerald-100 text-emerald-800 ring-emerald-200" },
  CLOS: { label: "Clos", ton: "gris", classe: "bg-slate-100 text-slate-600 ring-slate-200" },
} as const;
export type StatutDemande = keyof typeof STATUTS_DEMANDE;

export const typeLabel = (t: string) => TYPES_DEMANDE[t as TypeDemande] ?? t;

export const dateHeure = (d: string) =>
  new Date(d).toLocaleString("fr-FR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export type DemandeResume = {
  id: number;
  type: string;
  nom: string | null;
  email: string | null;
  telephone?: string | null;
  statut: StatutDemande;
  createdAt: string;
};

export const STATUTS_CONTENU = {
  PUBLIE: { label: "Publié", ton: "vert", classe: "bg-emerald-100 text-emerald-800 ring-emerald-200" },
  BROUILLON: { label: "Brouillon", ton: "gris", classe: "bg-slate-100 text-slate-600 ring-slate-200" },
} as const;
export type StatutContenu = keyof typeof STATUTS_CONTENU;

export const dateCourte = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "—";
