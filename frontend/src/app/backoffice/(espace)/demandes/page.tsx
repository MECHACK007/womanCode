import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, adminGet } from "@/lib/admin/api";
import { STATUTS_DEMANDE, TYPES_DEMANDE, dateHeure, typeLabel, type DemandeResume } from "@/lib/admin/labels";
import StatutBadge from "../StatutBadge";

export const metadata: Metadata = { title: "Demandes" };

type Liste = { items: DemandeResume[]; total: number; page: number; pageSize: number };
type Search = { type?: string; statut?: string; q?: string; page?: string };

const champ = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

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
  if (!data) return <p className="text-muted">Liste indisponible.</p>;
  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const lienPage = (p: number) => {
    const u = new URLSearchParams(filtres);
    if (p > 1) u.set("page", String(p));
    const qs = u.toString();
    return `${base}/demandes${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Demandes</h1>
          <p className="mt-1 text-muted">
            {data.total.toLocaleString("fr-FR")} demande{data.total > 1 ? "s" : ""}
            {filtres.size ? " correspondant aux filtres" : ""}
          </p>
        </div>
      </div>

      {/* Filtres en GET : l'URL reste partageable et fonctionne sans JavaScript */}
      <form method="get" action={`${base}/demandes`} className="mt-6 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <input type="search" name="q" defaultValue={sp.q ?? ""} placeholder="Nom, e-mail ou message…" maxLength={100} className={`${champ} min-w-56 flex-1`} />
        <select name="type" defaultValue={filtres.get("type") ?? ""} className={champ} aria-label="Type">
          <option value="">Tous les types</option>
          {Object.entries(TYPES_DEMANDE).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select name="statut" defaultValue={filtres.get("statut") ?? ""} className={champ} aria-label="Statut">
          <option value="">Tous les statuts</option>
          {Object.entries(STATUTS_DEMANDE).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
        </select>
        <button type="submit" className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90">Filtrer</button>
        {filtres.size > 0 && (
          <Link href={`${base}/demandes`} className="self-center text-sm text-muted hover:text-ink">Réinitialiser</Link>
        )}
      </form>

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {data.items.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-muted">Aucune demande trouvée.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Personne</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Reçue le</th>
                  <th className="px-5 py-3 font-semibold">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.items.map((d) => (
                  <tr key={d.id} className="relative transition hover:bg-slate-50">
                    <td className="px-5 py-3.5">
                      {/* Lien étiré : toute la ligne est cliquable */}
                      <Link href={`${base}/demandes/${d.id}`} className="font-medium after:absolute after:inset-0">
                        {d.nom ?? "Sans nom"}
                      </Link>
                      <p className="text-muted">{d.email}</p>
                    </td>
                    <td className="px-5 py-3.5">{typeLabel(d.type)}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-muted">{dateHeure(d.createdAt)}</td>
                    <td className="px-5 py-3.5"><StatutBadge statut={d.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          {page > 1 ? <Link href={lienPage(page - 1)} className="font-medium text-brand hover:underline">← Précédente</Link> : <span />}
          <span className="text-muted">Page {page} sur {pages}</span>
          {page < pages ? <Link href={lienPage(page + 1)} className="font-medium text-brand hover:underline">Suivante →</Link> : <span />}
        </nav>
      )}
    </>
  );
}
