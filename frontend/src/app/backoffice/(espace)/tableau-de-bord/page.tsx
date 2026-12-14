import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, adminGet } from "@/lib/admin/api";
import { TYPES_DEMANDE, dateHeure, typeLabel, type DemandeResume, type StatutDemande } from "@/lib/admin/labels";
import StatutBadge from "../StatutBadge";

export const metadata: Metadata = { title: "Tableau de bord" };

type Stats = {
  demandesParStatut: Partial<Record<StatutDemande, number>>;
  demandesOuvertesParType: Record<string, number>;
  abonnes: number;
  recentes: DemandeResume[];
};

export default async function TableauDeBord() {
  const base = adminBase();
  const stats = await adminGet<Stats>("/stats");
  if (!stats) return <p className="text-muted">Statistiques indisponibles.</p>;

  const s = stats.demandesParStatut;
  const total = Object.values(s).reduce((a, n) => a + (n ?? 0), 0);
  const tuiles = [
    { label: "Nouvelles demandes", valeur: s.NOUVEAU ?? 0, href: `${base}/demandes?statut=NOUVEAU`, accent: true },
    { label: "En cours", valeur: s.EN_COURS ?? 0, href: `${base}/demandes?statut=EN_COURS` },
    { label: "Demandes au total", valeur: total, href: `${base}/demandes` },
    { label: "Abonnés newsletter", valeur: stats.abonnes },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold">Tableau de bord</h1>
      <p className="mt-1 text-muted">Vue d&apos;ensemble de l&apos;activité du site.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tuiles.map((t) => {
          const contenu = (
            <>
              <p className="text-sm text-muted">{t.label}</p>
              <p className={`mt-2 font-display text-3xl font-bold ${t.accent && t.valeur > 0 ? "text-brand" : ""}`}>
                {t.valeur.toLocaleString("fr-FR")}
              </p>
            </>
          );
          const classe = "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";
          return t.href ? (
            <Link key={t.label} href={t.href} className={`${classe} transition hover:border-brand/40 hover:shadow-md`}>
              {contenu}
            </Link>
          ) : (
            <div key={t.label} className={classe}>{contenu}</div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold">Dernières demandes</h2>
            <Link href={`${base}/demandes`} className="text-sm font-medium text-brand hover:underline">Tout voir</Link>
          </div>
          {stats.recentes.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-muted">Aucune demande pour le moment.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {stats.recentes.map((d) => (
                <li key={d.id}>
                  <Link href={`${base}/demandes/${d.id}`} className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-slate-50">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{d.nom ?? "Sans nom"}</p>
                      <p className="truncate text-sm text-muted">{typeLabel(d.type)} · {dateHeure(d.createdAt)}</p>
                    </div>
                    <StatutBadge statut={d.statut} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <h2 className="border-b border-slate-200 px-5 py-4 font-semibold">À traiter par type</h2>
          <ul className="divide-y divide-slate-100">
            {Object.entries(TYPES_DEMANDE).map(([type, label]) => (
              <li key={type}>
                <Link href={`${base}/demandes?type=${type}`} className="flex items-center justify-between px-5 py-3 text-sm transition hover:bg-slate-50">
                  <span>{label}</span>
                  <span className="font-semibold">{stats.demandesOuvertesParType[type] ?? 0}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
