import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminBase, adminGet, getAdminUser } from "@/lib/admin/api";
import { dateHeure, typeLabel, type StatutDemande } from "@/lib/admin/labels";
import StatutBadge from "../../StatutBadge";
import { Avatar, Icone, Panneau } from "../../ui";
import DemandeForm from "./DemandeForm";
import SupprimerDemande from "./SupprimerDemande";
import CopierContact from "@/components/CopierContact";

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

  const tel = demande.telephone?.replace(/[^\d+]/g, "");
  const wa = tel?.replace(/^\+/, "");

  return (
    <>
      <Link href={`${base}/demandes`} className="group mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink">
        <Icone nom="retour" taille={16} className="transition group-hover:-translate-x-0.5" /> Toutes les demandes
      </Link>

      {/* Fiche d'identité */}
      <section className="relative mb-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-gradient-to-br from-brand/15 to-brand-light/10 blur-2xl" />
        <div className="relative flex flex-wrap items-center gap-5">
          <Avatar nom={demande.nom ?? "?"} taille="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-ink sm:text-3xl">{demande.nom ?? "Sans nom"}</h1>
              <StatutBadge statut={demande.statut} />
            </div>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{typeLabel(demande.type)}</span>
              <span className="inline-flex items-center gap-1.5"><Icone nom="horloge" taille={14} /> Reçue le {dateHeure(demande.createdAt)}</span>
              <span className="font-mono text-xs">n° {demande.id}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {demande.email && (
              <CopierContact valeur={demande.email} quoi="l'adresse e-mail" className="gradient-brand inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-px">
                <Icone nom="newsletter" taille={16} /> Copier l&apos;e-mail pour répondre
              </CopierContact>
            )}
            {wa && (
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-brand/40 hover:text-brand">
                <Icone nom="temoignages" taille={16} /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Panneau titre="Message" icone="temoignages">
            {/* Texte affiché tel quel : React échappe le contenu (pas d'injection HTML). */}
            {demande.message ? (
              <blockquote className="relative whitespace-pre-wrap break-words border-l-4 border-brand-light/60 pl-5 text-[15px] leading-relaxed text-ink/90">{demande.message}</blockquote>
            ) : (
              <p className="text-muted">Aucun message.</p>
            )}
          </Panneau>

          {demande.donnees != null && (
            <Panneau titre="Données complémentaires" icone="journal" description="Champs supplémentaires du formulaire">
              <Donnees valeur={demande.donnees} />
            </Panneau>
          )}
        </div>

        <div className="space-y-6">
          <Panneau titre="Coordonnées" icone="compte">
            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-muted"><Icone nom="newsletter" taille={16} /></span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">E-mail</dt>
                  <dd>{demande.email ? <CopierContact valeur={demande.email} quoi="l'adresse e-mail" clair className="break-all font-semibold text-brand hover:underline">{demande.email}</CopierContact> : "—"}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-muted"><Icone nom="demandes" taille={16} /></span>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted">Téléphone</dt>
                  <dd>{demande.telephone ? <CopierContact valeur={demande.telephone} quoi="le numéro de téléphone" clair className="font-semibold text-brand hover:underline">{demande.telephone}</CopierContact> : "—"}</dd>
                </div>
              </div>
            </dl>
          </Panneau>

          <Panneau titre="Suivi" icone="coche" description="Statut et notes de l'équipe">
            <DemandeForm id={demande.id} statut={demande.statut} notes={demande.notes ?? ""} />
          </Panneau>

          {user?.role === "ADMIN" && <SupprimerDemande id={demande.id} />}
        </div>
      </div>
    </>
  );
}

/** Données libres du formulaire : clés/valeurs lisibles plutôt que du JSON brut. */
function Donnees({ valeur }: { valeur: unknown }) {
  if (valeur && typeof valeur === "object" && !Array.isArray(valeur)) {
    const entrees = Object.entries(valeur as Record<string, unknown>);
    return (
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {entrees.map(([k, v]) => (
          <div key={k} className="rounded-xl bg-slate-50 px-4 py-3">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">{k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ")}</dt>
            <dd className="mt-0.5 break-words font-medium text-ink">
              {v == null || v === "" ? "—" : typeof v === "object" ? <code className="text-xs">{JSON.stringify(v)}</code> : String(v)}
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return <pre className="overflow-x-auto rounded-xl bg-slate-50 p-4 text-xs">{JSON.stringify(valeur, null, 2)}</pre>;
}
