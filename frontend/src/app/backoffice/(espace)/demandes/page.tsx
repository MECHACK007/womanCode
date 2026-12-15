import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, adminGet } from "@/lib/admin/api";
import { STATUTS_DEMANDE, TYPES_DEMANDE, dateHeure, typeLabel, type DemandeResume } from "@/lib/admin/labels";
import PaginationAdmin from "../contenus/Pagination";
import StatutBadge from "../StatutBadge";
import { Avatar, EnTete, Icone, Panneau, Recherche, Vide, boutonSombre, champFiltre, theadClasse } from "../ui";

export const metadata: Metadata = { title: "Demandes" };

type Liste = { items: DemandeResume[]; total: number; page: number; pageSize: number };
type Search = { type?: string; statut?: string; q?: string; page?: string };


export default async function DemandesPage({ searchParams }: { searchParams: Promise<Search> }) {
  const base = adminBase();
  const sp = await searchParams;

  // On ne transmet à l'API que des filtres connus ; elle les valide de nouveau.
  const filtres = new URLSearchParams();
  if (sp.type && Object.hasOwn(TYPES_DEMANDE, sp.type)) filtres.set("type", sp.type);
  if (sp.statut && Object.hasOwn(STATUTS_DEMANDE, sp.statut)) filtres.set("statut", sp.statut);
  if (sp.q?.trim()) filtres.set("q", sp.q.trim().slice(0, 100));
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);

  const data = await adminGet<Liste>(`/demandes?${filtres}${page > 1 ? `&page=${page}` : ""}`);
  if (!data) return <Panneau corps={false}><Vide icone="demandes" titre="Liste indisponible" texte="L'API ne répond pas." /></Panneau>;
  const lienPage = (p: number) => {
    const u = new URLSearchParams(filtres);
    if (p > 1) u.set("page", String(p));
    const qs = u.toString();
    return `${base}/demandes${qs ? `?${qs}` : ""}`;
  };

  const statutActif = filtres.get("statut") ?? "";
  const lienStatut = (v: string) => {
    const u = new URLSearchParams(filtres);
    u.delete("page");
    if (v) u.set("statut", v); else u.delete("statut");
    return `${base}/demandes${u.size ? `?${u}` : ""}`;
  };

  return (
    <>
      <EnTete
        icone="demandes" surtitre="Suivi" titre="Demandes"
        description={<>Messages, candidatures et propositions reçus via le site. <span className="font-medium text-ink">{data.total.toLocaleString("fr-FR")} demande{data.total > 1 ? "s" : ""}{filtres.size ? " correspondant aux filtres" : ""}.</span></>}
      />

      <nav aria-label="Statut" className="mb-4 flex flex-wrap gap-2">
        {[["", "Toutes"], ...Object.entries(STATUTS_DEMANDE).map(([v, x]) => [v, x.label])].map(([v, l]) => (
          <Link key={v} href={lienStatut(v)} aria-current={statutActif === v ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${statutActif === v ? "bg-ink text-white shadow-md shadow-ink/20" : "bg-white text-muted ring-1 ring-slate-200 hover:text-ink hover:ring-slate-300"}`}>
            {l}
          </Link>
        ))}
      </nav>

      {/* Filtres en GET : l'URL reste partageable et fonctionne sans JavaScript */}
      <form method="get" action={`${base}/demandes`} className="mb-5 flex flex-wrap gap-2">
        {statutActif && <input type="hidden" name="statut" value={statutActif} />}
        <Recherche defaut={sp.q ?? ""} placeholder="Nom, e-mail ou message…" />
        <select name="type" defaultValue={filtres.get("type") ?? ""} className={champFiltre} aria-label="Type">
          <option value="">Tous les types</option>
          {Object.entries(TYPES_DEMANDE).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <button type="submit" className={`${boutonSombre} h-10 py-0`}>Filtrer</button>
        {filtres.size > 0 && (
          <Link href={`${base}/demandes`} className="self-center px-1 text-sm font-medium text-muted hover:text-ink">Réinitialiser</Link>
        )}
      </form>

      <Panneau corps={false}>
        {data.items.length === 0 ? (
          <Vide icone={filtres.size ? "recherche" : "demandes"} titre={filtres.size ? "Aucune demande trouvée" : "Boîte vide"}
            texte={filtres.size ? "Essayez d'autres filtres." : "Les messages envoyés depuis les formulaires du site arriveront ici."} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className={theadClasse}>
                <tr>
                  <th className="px-6 py-3">Personne</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Reçue le</th>
                  <th className="px-6 py-3">Statut</th>
                  <th className="px-6 py-3"><span className="sr-only">Ouvrir</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.items.map((d) => (
                  <tr key={d.id} className={`group relative transition hover:bg-brand/[0.03] ${d.statut === "NOUVEAU" ? "bg-amber-50/40" : ""}`}>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar nom={d.nom ?? "?"} />
                        <div className="min-w-0">
                          {/* Lien étiré : toute la ligne est cliquable */}
                          <Link href={`${base}/demandes/${d.id}`} className={`text-ink after:absolute after:inset-0 group-hover:text-brand-dark ${d.statut === "NOUVEAU" ? "font-bold" : "font-semibold"}`}>
                            {d.nom ?? "Sans nom"}
                          </Link>
                          <p className="truncate text-muted">{d.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{typeLabel(d.type)}</span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-muted">{dateHeure(d.createdAt)}</td>
                    <td className="px-6 py-3.5"><StatutBadge statut={d.statut} /></td>
                    <td className="px-6 py-3.5 text-right">
                      <span className="inline-grid size-9 place-items-center rounded-lg text-muted transition group-hover:bg-brand group-hover:text-white">
                        <Icone nom="fleche" taille={16} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panneau>

      <PaginationAdmin page={page} pages={Math.ceil(data.total / data.pageSize)} lien={lienPage} />
    </>
  );
}
