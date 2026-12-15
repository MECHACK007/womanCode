import Link from "next/link";
import { ICONES, type NomIcone } from "./navigation";

// Briques visuelles communes à toutes les pages de l'administration.
// Aucun état : utilisables depuis les composants serveur comme client.

export function Icone({ nom, taille = 18, className = "", trait = 2 }: { nom: NomIcone; taille?: number; className?: string; trait?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={trait}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={ICONES[nom]} />
    </svg>
  );
}

/** Initiales sur un dégradé dont la teinte dépend du nom : chaque personne garde sa couleur. */
export function Avatar({ nom, taille = "md", className = "" }: { nom: string; taille?: "sm" | "md" | "lg" | "xl"; className?: string }) {
  const initiales = nom.trim().split(/\s+/).slice(0, 2).map((m) => m[0]?.toUpperCase() ?? "").join("") || "?";
  const teintes = [
    "from-emerald-500 to-lime-400", "from-teal-500 to-emerald-400", "from-sky-500 to-cyan-400",
    "from-violet-500 to-fuchsia-400", "from-amber-500 to-orange-400", "from-rose-500 to-pink-400",
  ];
  let h = 0;
  for (const c of nom) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const dims = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-12 text-base", xl: "size-20 text-2xl" }[taille];
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-display font-semibold text-white shadow-sm ring-2 ring-white ${teintes[h % teintes.length]} ${dims} ${className}`}>
      {initiales}
    </span>
  );
}

const TONS = {
  vert: ["bg-emerald-50 text-emerald-700 ring-emerald-600/20", "bg-emerald-500"],
  gris: ["bg-slate-100 text-slate-600 ring-slate-500/15", "bg-slate-400"],
  ambre: ["bg-amber-50 text-amber-800 ring-amber-600/20", "bg-amber-500"],
  bleu: ["bg-sky-50 text-sky-700 ring-sky-600/20", "bg-sky-500"],
  rouge: ["bg-red-50 text-red-700 ring-red-600/20", "bg-red-500"],
  sombre: ["bg-ink text-white ring-ink", "bg-lime-400"],
} as const;
export type Ton = keyof typeof TONS;

export function Badge({ ton = "gris", children, point = true }: { ton?: Ton; children: React.ReactNode; point?: boolean }) {
  const [classe, puce] = TONS[ton];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${classe}`}>
      {point && <span className={`size-1.5 rounded-full ${puce}`} />}
      {children}
    </span>
  );
}

/** En-tête de page : fil d'Ariane ou retour, titre, description et actions à droite. */
export function EnTete({
  surtitre, titre, description, actions, retour, icone,
}: {
  surtitre?: string;
  titre: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  retour?: { href: string; label: string };
  icone?: NomIcone;
}) {
  return (
    <header className="mb-8">
      {retour && (
        <Link href={retour.href} className="group mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink">
          <Icone nom="retour" taille={16} className="transition group-hover:-translate-x-0.5" />
          {retour.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="flex min-w-0 items-center gap-4">
          {icone && (
            <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm ring-1 ring-slate-200/80 sm:grid">
              <Icone nom={icone} taille={22} />
            </span>
          )}
          <div className="min-w-0">
            {surtitre && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{surtitre}</p>}
            <h1 className="mt-0.5 text-2xl font-bold text-ink sm:text-[1.75rem]">{titre}</h1>
            {description && <p className="mt-1 text-[15px] text-muted">{description}</p>}
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}

/** Carte blanche ; avec `titre`, un en-tête séparé par un filet. */
export function Panneau({
  titre, description, action, children, className = "", corps = true, icone,
}: {
  titre?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** false : pas de marge intérieure (listes, tableaux bord à bord). */
  corps?: boolean;
  icone?: NomIcone;
}) {
  return (
    <section className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(16,40,27,0.04),0_8px_24px_-12px_rgba(16,40,27,0.08)] ${className}`}>
      {titre && (
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <div className="flex min-w-0 items-center gap-3">
            {icone && (
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                <Icone nom={icone} taille={16} />
              </span>
            )}
            <div className="min-w-0">
              <h2 className="font-display text-[15px] font-semibold text-ink">{titre}</h2>
              {description && <p className="text-sm text-muted">{description}</p>}
            </div>
          </div>
          {action}
        </div>
      )}
      <div className={corps ? "p-6" : ""}>{children}</div>
    </section>
  );
}

/** État vide illustré. */
export function Vide({ icone, titre, texte, action }: { icone: NomIcone; titre: string; texte?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand/15 to-brand-light/10 text-brand">
        <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-brand/15" />
        <Icone nom={icone} taille={26} trait={1.75} />
      </span>
      <p className="mt-4 font-display font-semibold text-ink">{titre}</p>
      {texte && <p className="mt-1 max-w-sm text-sm text-muted">{texte}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Message de confirmation affiché après une redirection (« Enregistré », « Supprimé »). */
export function Flash({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
      <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-white"><Icone nom="coche" taille={14} trait={3} /></span>
      {children}
    </p>
  );
}

export const boutonPrincipal =
  "gradient-brand inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-px hover:shadow-xl hover:shadow-brand/30 active:translate-y-0 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0";
export const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-60";
export const boutonSombre =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-ink/90 disabled:opacity-60";
export const champFiltre =
  "h-10 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10";

/** Champ de recherche avec loupe. */
export function Recherche({ defaut, placeholder }: { defaut: string; placeholder: string }) {
  return (
    <label className="relative min-w-56 flex-1">
      <span className="sr-only">Rechercher</span>
      <Icone nom="recherche" taille={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70" />
      <input type="search" name="q" defaultValue={defaut} placeholder={placeholder} maxLength={100} className={`${champFiltre} w-full pl-10`} />
    </label>
  );
}

/** En-tête de tableau, style commun. */
export const theadClasse = "border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted";
