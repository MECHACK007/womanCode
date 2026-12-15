import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, adminGet, getAdminUser } from "@/lib/admin/api";
import { TYPES_DEMANDE, dateHeure, typeLabel, type DemandeResume, type StatutDemande } from "@/lib/admin/labels";
import { GROUPES, type NomIcone } from "../navigation";
import StatutBadge from "../StatutBadge";
import { Avatar, Icone, Panneau, Vide } from "../ui";

export const metadata: Metadata = { title: "Tableau de bord" };

type Stats = {
  demandesParStatut: Partial<Record<StatutDemande, number>>;
  demandesOuvertesParType: Record<string, number>;
  abonnes: number;
  abonnesRecents?: number;
  recentes: DemandeResume[];
  activite?: { jour: string; n: number }[];
  contenus?: Record<string, { total: number; publies: number }>;
  medias?: number;
};

const nombre = (n: number) => n.toLocaleString("fr-FR");

function salutation() {
  const h = Number(new Date().toLocaleString("fr-FR", { hour: "2-digit", hour12: false, timeZone: "Africa/Brazzaville" }));
  return h >= 18 || h < 4 ? "Bonsoir" : "Bonjour";
}

/** Demandes reçues par jour : une seule série, barres fines, infobulle au survol. */
function Activite({ jours }: { jours: { jour: string; n: number }[] }) {
  const max = Math.max(1, ...jours.map((j) => j.n));
  const total = jours.reduce((a, j) => a + j.n, 0);
  const libelle = (j: string) => new Date(`${j}T12:00:00Z`).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
  return (
    <figure className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-white/70">Demandes · 14 jours</span>
        <span className="font-display text-2xl font-bold text-white">{nombre(total)}</span>
      </figcaption>
      <div className="mt-4 flex h-24 items-end gap-[3px]" role="img" aria-label={`${total} demandes reçues sur les 14 derniers jours`}>
        {jours.map((j) => (
          <div key={j.jour} className="group relative flex h-full flex-1 items-end">
            {/* Zone de survol plus large que la barre */}
            <div
              className={`w-full rounded-t-[4px] transition ${j.n ? "bg-gradient-to-t from-brand to-brand-light group-hover:from-brand-light group-hover:to-lime-200" : "bg-white/15"}`}
              style={{ height: j.n ? `${Math.max(8, (j.n / max) * 100)}%` : "3px" }}
            />
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-ink opacity-0 shadow-lg transition group-hover:opacity-100">
              <span className="block text-muted">{libelle(j.jour)}</span>
              <span className="font-semibold">{j.n} demande{j.n > 1 ? "s" : ""}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-white/45">
        <span>{libelle(jours[0].jour)}</span>
        <span>Aujourd&apos;hui</span>
      </div>
    </figure>
  );
}

export default async function TableauDeBord() {
  const base = adminBase();
  const [stats, user, attente] = await Promise.all([
    adminGet<Stats>("/stats"),
    getAdminUser(),
    adminGet<{ temoignages: number }>("/attente").catch(() => null),
  ]);
  const aValider = attente?.temoignages ?? 0;
  if (!stats) {
    return (
      <Panneau corps={false}>
        <Vide icone="tableau" titre="Statistiques indisponibles" texte="L'API ne répond pas. Vérifiez qu'elle est bien démarrée." />
      </Panneau>
    );
  }

  const s = stats.demandesParStatut;
  const total = Object.values(s).reduce((a, n) => a + (n ?? 0), 0);
  const nouvelles = s.NOUVEAU ?? 0;
  const prenom = user?.fullname.split(/\s+/)[0] ?? "";
  const aujourdhui = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Brazzaville" });

  const tuiles: { label: string; valeur: number; href?: string; icone: NomIcone; teinte: string; detail: string }[] = [
    { label: "Nouvelles demandes", valeur: nouvelles, href: `${base}/demandes?statut=NOUVEAU`, icone: "eclair", teinte: "from-amber-400 to-orange-500 shadow-amber-500/30", detail: nouvelles ? "À ouvrir en priorité" : "Rien en attente" },
    { label: "En cours de traitement", valeur: s.EN_COURS ?? 0, href: `${base}/demandes?statut=EN_COURS`, icone: "horloge", teinte: "from-sky-400 to-blue-500 shadow-sky-500/30", detail: "Suivies par l'équipe" },
    { label: "Demandes au total", valeur: total, href: `${base}/demandes`, icone: "demandes", teinte: "from-brand to-brand-light shadow-brand/30", detail: `${nombre((s.TRAITE ?? 0) + (s.CLOS ?? 0))} traitées ou closes` },
    { label: "Abonnés newsletter", valeur: stats.abonnes, href: `${base}/newsletter`, icone: "newsletter", teinte: "from-violet-500 to-fuchsia-500 shadow-violet-500/30", detail: stats.abonnesRecents ? `+${nombre(stats.abonnesRecents)} en 14 jours` : "Liste de diffusion" },
  ];

  const ouvertes = Object.values(stats.demandesOuvertesParType).reduce((a, n) => a + n, 0);
  const maxType = Math.max(1, ...Object.values(stats.demandesOuvertesParType));
  const rubriques = GROUPES.find((g) => g.titre === "Contenus")!.liens.filter((l) => l.path !== "/medias");

  return (
    <>
      {/* ---------- Bandeau d'accueil ---------- */}
      <section className="relative mb-8 overflow-hidden rounded-3xl bg-ink px-6 py-8 text-white shadow-2xl shadow-ink/20 sm:px-10 sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand-light/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 size-96 rounded-full bg-brand/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(70%_80%_at_20%_0%,black,transparent)]" />

        <div className="relative flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium capitalize text-brand-light">{aujourdhui}</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
              {salutation()}{prenom && `, ${prenom}`} <span className="inline-block origin-[70%_70%] motion-safe:animate-[wc-salut_2.4s_ease-in-out_1]">👋</span>
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              {nouvelles > 0 ? (
                <><span className="font-semibold text-white">{nouvelles} nouvelle{nouvelles > 1 ? "s" : ""} demande{nouvelles > 1 ? "s" : ""}</span> vous attend{nouvelles > 1 ? "ent" : ""}. Le reste du site tourne tranquillement.</>
              ) : (
                <>Aucune demande en attente : c&apos;est le bon moment pour publier une actualité ou enrichir la galerie.</>
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {nouvelles > 0 && (
                <Link href={`${base}/demandes?statut=NOUVEAU`} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-lg transition hover:-translate-y-px">
                  Traiter les demandes <Icone nom="fleche" taille={16} />
                </Link>
              )}
              <Link href={`${base}/actualites/nouveau`} className="gradient-brand inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/40 transition hover:-translate-y-px">
                <Icone nom="plus" taille={16} trait={2.5} /> Nouvelle actualité
              </Link>
              <Link href={`${base}/medias`} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">
                <Icone nom="medias" taille={16} /> Téléverser
              </Link>
            </div>
          </div>
          {stats.activite && stats.activite.length > 0 && <Activite jours={stats.activite} />}
        </div>
      </section>

      {/* ---------- Témoignages déposés depuis le site ---------- */}
      {aValider > 0 && (
        <Link href={`${base}/temoignages?attente=1`}
          className="group relative mb-8 flex flex-wrap items-center gap-4 overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/10">
          <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-500/30">
            <Icone nom="temoignages" taille={22} />
            <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-bold text-white ring-2 ring-white">{aValider}</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display font-semibold text-ink">
              {aValider} témoignage{aValider > 1 ? "s" : ""} à valider
            </span>
            <span className="block text-sm text-muted">Déposé{aValider > 1 ? "s" : ""} depuis le site : relisez, puis publiez ou refusez.</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-amber-600">
            Examiner <Icone nom="fleche" taille={16} />
          </span>
        </Link>
      )}

      {/* ---------- Indicateurs ---------- */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {tuiles.map((t) => (
          <Link key={t.label} href={t.href ?? "#"}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/[0.07]">
            <span aria-hidden="true" className={`absolute -right-8 -top-8 size-28 rounded-full bg-gradient-to-br opacity-[0.08] transition duration-500 group-hover:scale-150 ${t.teinte}`} />
            <div className="relative flex items-start justify-between">
              <span className={`grid size-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg ${t.teinte}`}>
                <Icone nom={t.icone} taille={20} />
              </span>
              <Icone nom="fleche" taille={16} className="-translate-x-1 text-slate-300 opacity-0 transition group-hover:translate-x-0 group-hover:text-ink group-hover:opacity-100" />
            </div>
            <p className="relative mt-5 font-display text-[2.1rem] font-bold leading-none tracking-tight text-ink">{nombre(t.valeur)}</p>
            <p className="relative mt-2 text-sm font-semibold text-ink">{t.label}</p>
            <p className="relative mt-0.5 text-xs text-muted">{t.detail}</p>
          </Link>
        ))}
      </div>

      {/* ---------- Demandes ---------- */}
      <div className="mt-8 grid gap-6 xl:grid-cols-5">
        <Panneau
          className="xl:col-span-3" corps={false} icone="demandes" titre="Dernières demandes" description="Les 6 plus récentes"
          action={<Link href={`${base}/demandes`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark">Tout voir <Icone nom="fleche" taille={14} /></Link>}
        >
          {stats.recentes.length === 0 ? (
            <Vide icone="demandes" titre="Aucune demande pour le moment" texte="Les messages envoyés depuis les formulaires du site arriveront ici." />
          ) : (
            <ul className="divide-y divide-slate-100">
              {stats.recentes.map((d) => (
                <li key={d.id}>
                  <Link href={`${base}/demandes/${d.id}`} className="group flex items-center gap-4 px-6 py-3.5 transition hover:bg-brand/[0.03]">
                    <Avatar nom={d.nom ?? "?"} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-ink group-hover:text-brand-dark">{d.nom ?? "Sans nom"}</p>
                      <p className="truncate text-sm text-muted">{typeLabel(d.type)} · {dateHeure(d.createdAt)}</p>
                    </div>
                    <StatutBadge statut={d.statut} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panneau>

        <Panneau className="xl:col-span-2" icone="eclair" titre="À traiter par type" description={`${nombre(ouvertes)} demande${ouvertes > 1 ? "s" : ""} ouverte${ouvertes > 1 ? "s" : ""}`}>
          <ul className="space-y-4">
            {Object.entries(TYPES_DEMANDE).map(([type, label]) => {
              const n = stats.demandesOuvertesParType[type] ?? 0;
              return (
                <li key={type}>
                  <Link href={`${base}/demandes?type=${type}`} className="group block">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-ink group-hover:text-brand-dark">{label}</span>
                      <span className={`font-display font-semibold ${n ? "text-ink" : "text-slate-300"}`}>{n}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-light transition-all duration-700" style={{ width: `${(n / maxType) * 100}%` }} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panneau>
      </div>

      {/* ---------- Contenus du site ---------- */}
      {stats.contenus && (
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">Contenus du site</h2>
              <p className="text-sm text-muted">Ce qui est publié, rubrique par rubrique.</p>
            </div>
            <Link href={`${base}/medias`} className="hidden items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark sm:inline-flex">
              <Icone nom="medias" taille={16} /> {nombre(stats.medias ?? 0)} image{(stats.medias ?? 0) > 1 ? "s" : ""} en médiathèque
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rubriques.map((r) => {
              const c = stats.contenus![r.path.slice(1)] ?? { total: 0, publies: 0 };
              const part = c.total ? c.publies / c.total : 0;
              return (
                <li key={r.path}>
                  <Link href={`${base}${r.path}`} className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-brand/30 hover:shadow-lg hover:shadow-brand/[0.06]">
                    {/* Anneau : part des éléments publiés */}
                    <span className="relative grid size-12 shrink-0 place-items-center">
                      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                        <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-100" />
                        <circle cx="18" cy="18" r="15.5" fill="none" stroke="url(#wc-anneau)" strokeWidth="3" strokeLinecap="round"
                          strokeDasharray={`${part * 97.4} 97.4`} />
                      </svg>
                      <Icone nom={r.icone} taille={18} className="text-brand transition group-hover:scale-110" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{r.label}</p>
                      <p className="text-sm text-muted">
                        <span className="font-display font-semibold text-ink">{nombre(c.publies)}</span> publié{c.publies > 1 ? "s" : ""}
                        {c.total > c.publies && <> · {nombre(c.total - c.publies)} brouillon{c.total - c.publies > 1 ? "s" : ""}</>}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href={`${base}/actualites/nouveau`} className="flex h-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 p-4 text-sm font-semibold text-muted transition hover:border-brand hover:bg-brand/[0.03] hover:text-brand">
                <Icone nom="plus" taille={16} trait={2.5} /> Publier quelque chose
              </Link>
            </li>
          </ul>
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <linearGradient id="wc-anneau" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#1f9d55" />
                <stop offset="100%" stopColor="#7cc243" />
              </linearGradient>
            </defs>
          </svg>
        </section>
      )}
    </>
  );
}
