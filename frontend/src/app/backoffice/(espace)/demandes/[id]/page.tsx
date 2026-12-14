import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminBase, adminGet, getAdminUser } from "@/lib/admin/api";
import { dateHeure, typeLabel, type StatutDemande } from "@/lib/admin/labels";
import StatutBadge from "../../StatutBadge";
import DemandeForm from "./DemandeForm";
import SupprimerDemande from "./SupprimerDemande";

export const metadata: Metadata = { title: "Demande" };

type Demande = {
  id: number;
  type: string;
  nom: string | null;
  email: string | null;
  telephone: string | null;
  message: string | null;
  donnees: unknown;
  statut: StatutDemande;
  notes: string | null;
  createdAt: string;
};

export default async function DemandePage({ params }: { params: Promise<{ id: string }> }) {
  const base = adminBase();
  const { id } = await params;
  if (!/^\d{1,10}$/.test(id)) notFound();

  const [demande, user] = await Promise.all([adminGet<Demande>(`/demandes/${id}`), getAdminUser()]);
  if (!demande) notFound();

  return (
    <>
      <Link href={`${base}/demandes`} className="text-sm font-medium text-muted hover:text-ink">← Toutes les demandes</Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{demande.nom ?? "Sans nom"}</h1>
        <StatutBadge statut={demande.statut} />
      </div>
      <p className="mt-1 text-muted">{typeLabel(demande.type)} · reçue le {dateHeure(demande.createdAt)}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold">Message</h2>
            {/* Texte affiché tel quel : React échappe le contenu (pas d'injection HTML). */}
            <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-ink/90">{demande.message ?? "—"}</p>
          </section>

          {demande.donnees != null && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-semibold">Données complémentaires</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-50 p-4 text-xs">{JSON.stringify(demande.donnees, null, 2)}</pre>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold">Coordonnées</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-muted">E-mail</dt>
                <dd>{demande.email ? <a href={`mailto:${demande.email}`} className="break-all font-medium text-brand hover:underline">{demande.email}</a> : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">Téléphone</dt>
                <dd>{demande.telephone ? <a href={`tel:${demande.telephone.replace(/[^\d+]/g, "")}`} className="font-medium text-brand hover:underline">{demande.telephone}</a> : "—"}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold">Suivi</h2>
            <DemandeForm id={demande.id} statut={demande.statut} notes={demande.notes ?? ""} />
          </section>

          {user?.role === "ADMIN" && <SupprimerDemande id={demande.id} />}
        </div>
      </div>
    </>
  );
}
