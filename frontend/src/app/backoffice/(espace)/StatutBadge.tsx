import { STATUTS_DEMANDE, type StatutDemande } from "@/lib/admin/labels";

export default function StatutBadge({ statut }: { statut: StatutDemande }) {
  const s = STATUTS_DEMANDE[statut];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${s.classe}`}>
      {s.label}
    </span>
  );
}
