import { STATUTS_CONTENU, STATUTS_DEMANDE, type StatutContenu, type StatutDemande } from "@/lib/admin/labels";
import { Badge } from "./ui";

export default function StatutBadge({ statut }: { statut: StatutDemande }) {
  const s = STATUTS_DEMANDE[statut];
  return <Badge ton={s.ton}>{s.label}</Badge>;
}

export function StatutContenuBadge({ statut }: { statut: StatutContenu }) {
  const s = STATUTS_CONTENU[statut];
  return <Badge ton={s.ton}>{s.label}</Badge>;
}
