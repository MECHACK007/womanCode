import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, adminGet } from "@/lib/admin/api";
import type { Page } from "@/lib/admin/contenus";
import { dateHeure } from "@/lib/admin/labels";
import { supprimerAbonne } from "../../actions";
import BoutonConfirme from "../contenus/BoutonConfirme";
import PaginationAdmin from "../contenus/Pagination";
import { Avatar, EnTete, Icone, Panneau, Recherche, Vide, boutonSecondaire, boutonSombre, theadClasse } from "../ui";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = { title: "Newsletter" };

type Abonne = { id: number; email: string; createdAt: string };

export default async function Newsletter({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const base = adminBase();
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100) ?? "";
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const u = new URLSearchParams();
  if (q) u.set("q", q);
  if (page > 1) u.set("page", String(page));
  const data = await adminGet<Page<Abonne>>(`/newsletter?${u}`);
  if (!data) return <p className="text-muted">Liste indisponible.</p>;
  const lien = (p: number) => {
    const x = new URLSearchParams();
    if (q) x.set("q", q);
    if (p > 1) x.set("page", String(p));
    return `${base}/newsletter${x.size ? `?${x}` : ""}`;
  };

  return (
    <>
      <EnTete
        icone="newsletter" surtitre="Suivi" titre="Newsletter"
        description="Les personnes inscrites depuis le pied de page du site."
        actions={
          /* Lien direct (pas next/link) : c'est un téléchargement de fichier. */
          <a href={`${base}/newsletter-export`} className={boutonSecondaire}>
            <Icone nom="telecharger" taille={16} className="text-brand" />
            Exporter pour Excel
          </a>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 px-6 py-5 text-white shadow-lg shadow-violet-500/25">
          <span aria-hidden="true" className="absolute -right-6 -top-6 size-24 rounded-full bg-white/15" />
          <p className="relative font-display text-3xl font-bold leading-none">{data.total.toLocaleString("fr-FR")}</p>
          <p className="relative mt-1 text-sm text-white/80">abonné{data.total > 1 ? "s" : ""}{q ? " trouvé" + (data.total > 1 ? "s" : "") : ""}</p>
        </div>
        <form method="get" action={`${base}/newsletter`} className="flex gap-2">
          <Recherche defaut={q} placeholder="Rechercher un e-mail…" />
          <button type="submit" className={`${boutonSombre} h-10 py-0`}>Rechercher</button>
          {q && <Link href={`${base}/newsletter`} className="self-center px-1 text-sm font-medium text-muted hover:text-ink">Effacer</Link>}
        </form>
      </div>

      <Panneau corps={false}>
        {data.items.length === 0 ? (
          <Vide icone="newsletter" titre={q ? "Aucun abonné trouvé" : "Pas encore d'abonnés"}
            texte={q ? "Vérifiez l'orthographe de l'adresse." : "Les inscriptions faites sur le site apparaîtront ici."} />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className={theadClasse}>
              <tr><th className="px-6 py-3">Abonné</th><th className="px-6 py-3">Inscription</th><th className="px-6 py-3"><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((a) => (
                <tr key={a.id} className="group transition hover:bg-slate-50/60">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar nom={a.email} taille="sm" />
                      <CopierContact valeur={a.email} quoi="l'adresse e-mail" clair className="font-semibold text-ink hover:text-brand">{a.email}</CopierContact>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3 text-muted">{dateHeure(a.createdAt)}</td>
                  <td className="px-6 py-3 text-right">
                    <BoutonConfirme action={supprimerAbonne} champs={{ id: a.id }} question={{ titre: "Désinscrire cette adresse ?", message: <><strong className="text-ink">{a.email}</strong> ne recevra plus la newsletter.</>, confirmer: "Désinscrire", danger: true }}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 opacity-70 transition hover:bg-red-50 hover:opacity-100 group-hover:opacity-100">
                      <Icone nom="corbeille" taille={14} />Désinscrire
                    </BoutonConfirme>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panneau>
      <PaginationAdmin page={page} pages={Math.ceil(data.total / data.pageSize)} lien={lien} />
    </>
  );
}
