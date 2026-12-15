import Link from "next/link";
import Etoiles from "@/components/Etoiles";
import type { StatutContenu } from "@/lib/admin/labels";
import type { NomIcone } from "../navigation";
import { StatutContenuBadge } from "../StatutBadge";
import { EnTete, Flash, Icone, Panneau, Recherche, Vide, boutonPrincipal, boutonSombre, theadClasse } from "../ui";
import PaginationAdmin from "./Pagination";

export type Ligne = {
  id: number; titre: string; slug: string; image: string | null; statut: StatutContenu; info: string;
  /** Petites étiquettes sous le titre (ex. « Vidéo », « 4 photos »). */
  etiquettes?: { texte: string; icone: NomIcone }[];
  /** Note en étoiles (témoignages). */
  note?: number | null;
  /** Déposé depuis le site, en attente de validation. */
  aValider?: boolean;
};

const ONGLETS = [
  { v: "", l: "Tous" },
  { v: "PUBLIE", l: "Publiés" },
  { v: "BROUILLON", l: "Brouillons" },
];

// Liste paginée d'un type de contenu, avec recherche et filtre de statut (en GET).
export default function ListeContenus({
  titre, intro, lienSite, nouveau, base, lignes, total, page, pageSize, q, statut, flash, colonneInfo, sansSlug = false,
  icone, affichage = "liste", colonneTitre, attente, enAttente = false,
}: {
  titre: string;
  intro: string;
  lienSite: string;
  nouveau: string;
  base: string;
  lignes: Ligne[];
  total: number;
  page: number;
  pageSize: number;
  q: string;
  statut: string;
  flash?: string;
  colonneInfo: string;
  /** Contenus sans page propre : pas d'adresse affichée, « Voir » mène à la page de la rubrique. */
  sansSlug?: boolean;
  icone: NomIcone;
  /** « grille » : vignettes (galerie, partenaires…). */
  affichage?: "liste" | "grille";
  colonneTitre?: string;
  /** Nombre d'éléments à valider : ajoute l'onglet « À valider ». */
  attente?: number;
  enAttente?: boolean;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const lien = (p: number, s = statut, a = enAttente) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (s) u.set("statut", s);
    if (a) u.set("attente", "1");
    if (p > 1) u.set("page", String(p));
    const qs = u.toString();
    return `${base}${qs ? `?${qs}` : ""}`;
  };
  const filtre = Boolean(q || statut || enAttente);
  const voir = (l: Ligne) => (sansSlug ? lienSite : `${lienSite}/${l.slug}`);
  const creer = (
    <Link href={`${base}/nouveau`} className={boutonPrincipal}>
      <Icone nom="plus" taille={16} trait={2.5} />
      {nouveau}
    </Link>
  );

  return (
    <>
      <EnTete
        icone={icone} surtitre="Contenus" titre={titre}
        description={<>{intro} <span className="font-medium text-ink">{total.toLocaleString("fr-FR")} élément{total > 1 ? "s" : ""}{filtre ? ` trouvé${total > 1 ? "s" : ""}` : ""}.</span></>}
        actions={creer}
      />

      {flash && <Flash>{flash}</Flash>}

      {/* Barre d'outils : onglets de statut + recherche */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <nav aria-label="Statut" className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          {ONGLETS.map((o) => {
            const actif = !enAttente && statut === o.v;
            return (
              <Link key={o.v} href={lien(1, o.v, false)} aria-current={actif ? "page" : undefined}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${actif ? "bg-ink text-white shadow" : "text-muted hover:text-ink"}`}>
                {o.l}
              </Link>
            );
          })}
          {attente !== undefined && (
            <Link href={lien(1, "", true)} aria-current={enAttente ? "page" : undefined}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${enAttente ? "bg-amber-500 text-white shadow" : "text-amber-700 hover:bg-amber-50"}`}>
              À valider
              <span className={`grid min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${enAttente ? "bg-white/25" : attente > 0 ? "bg-amber-500 text-white" : "bg-slate-100 text-muted"}`}>
                {attente}
              </span>
            </Link>
          )}
        </nav>
        <form method="get" action={base} className="flex min-w-64 flex-1 gap-2">
          {statut && <input type="hidden" name="statut" value={statut} />}
          {enAttente && <input type="hidden" name="attente" value="1" />}
          <Recherche defaut={q} placeholder={`Rechercher dans ${titre.toLowerCase()}…`} />
          <button type="submit" className={`${boutonSombre} h-10 py-0`}>Rechercher</button>
          {q && <Link href={statut ? `${base}?statut=${statut}` : base} className="self-center px-1 text-sm font-medium text-muted hover:text-ink">Effacer</Link>}
        </form>
      </div>

      {lignes.length === 0 ? (
        <Panneau corps={false}>
          <Vide
            icone={filtre ? "recherche" : icone}
            titre={enAttente && !q ? "Tout est à jour" : filtre ? "Aucun résultat" : "Rien pour le moment"}
            texte={enAttente && !q ? "Aucun témoignage n'attend votre validation. Vous serez prévenu par e-mail au prochain dépôt." : filtre ? "Essayez un autre mot ou retirez les filtres." : "Créez le premier élément : il apparaîtra sur le site dès sa publication."}
            action={filtre ? <Link href={base} className="text-sm font-semibold text-brand hover:underline">Retirer les filtres</Link> : creer}
          />
        </Panneau>
      ) : affichage === "grille" ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {lignes.map((l) => (
            <li key={l.id} className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#fff_0%_50%)] bg-[length:20px_20px]">
                {l.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="grid h-full place-items-center text-slate-300"><Icone nom={icone} taille={36} trait={1.5} /></span>
                )}
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="absolute left-3 top-3"><StatutContenuBadge statut={l.statut} /></span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link href={`${base}/${l.id}`} className="line-clamp-2 text-sm font-semibold text-ink after:absolute after:inset-0">{l.titre}</Link>
                  {l.info && <p className="mt-0.5 truncate text-xs text-muted">{l.info}</p>}
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-muted transition group-hover:bg-brand group-hover:text-white">
                  <Icone nom="crayon" taille={14} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Panneau corps={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className={theadClasse}>
                <tr>
                  <th className="px-6 py-3">{colonneTitre ?? "Titre"}</th>
                  {colonneInfo && <th className="px-6 py-3">{colonneInfo}</th>}
                  <th className="px-6 py-3">Statut</th>
                  <th className="px-6 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lignes.map((l) => (
                  <tr key={l.id} className="group relative transition hover:bg-brand/[0.03]">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-4">
                        <span className="relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200/70">
                          {l.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={l.image} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-110" loading="lazy" />
                          ) : (
                            <span className="grid h-full place-items-center text-slate-300"><Icone nom={icone} taille={18} /></span>
                          )}
                        </span>
                        <div className="min-w-0">
                          <Link href={`${base}/${l.id}`} className="font-semibold text-ink transition after:absolute after:inset-0 group-hover:text-brand-dark">{l.titre}</Link>
                          {!sansSlug && <p className="truncate font-mono text-xs text-muted">{lienSite}/{l.slug}</p>}
                          {(l.aValider || l.note) && (
                            <p className="mt-1 flex flex-wrap items-center gap-2">
                              {l.aValider && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-bold text-amber-700 ring-1 ring-amber-200">
                                  <Icone nom="horloge" taille={11} trait={2.4} />À valider · déposé depuis le site
                                </span>
                              )}
                              {l.note ? <Etoiles note={l.note} taille={13} vide="text-slate-200" /> : null}
                            </p>
                          )}
                          {l.etiquettes && l.etiquettes.length > 0 && (
                            <p className="mt-1 flex flex-wrap gap-1.5">
                              {l.etiquettes.map((e) => (
                                <span key={e.texte} className="inline-flex items-center gap-1 rounded-md bg-violet-50 px-1.5 py-0.5 text-[11px] font-semibold text-violet-700 ring-1 ring-violet-200/70">
                                  <Icone nom={e.icone} taille={11} trait={2.4} />{e.texte}
                                </span>
                              ))}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    {colonneInfo && <td className="whitespace-nowrap px-6 py-3.5 text-muted">{l.info}</td>}
                    <td className="px-6 py-3.5"><StatutContenuBadge statut={l.statut} /></td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        {l.statut === "PUBLIE" && (
                          <a href={voir(l)} target="_blank" rel="noopener" title="Voir sur le site"
                            className="relative z-10 grid size-9 place-items-center rounded-lg text-muted transition hover:bg-white hover:text-brand hover:shadow-sm">
                            <Icone nom="externe" taille={16} />
                            <span className="sr-only">Voir sur le site</span>
                          </a>
                        )}
                        <span className="grid size-9 place-items-center rounded-lg text-muted transition group-hover:bg-brand group-hover:text-white">
                          <Icone nom="fleche" taille={16} />
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panneau>
      )}

      <PaginationAdmin page={page} pages={pages} lien={(p) => lien(p)} />
    </>
  );
}
