import type { Metadata } from "next";
import { adminBase, adminGet } from "@/lib/admin/api";
import { filtresListe, messageFlash, type Page } from "@/lib/admin/contenus";
import type { StatutContenu } from "@/lib/admin/labels";
import ListeContenus from "../contenus/ListeContenus";

export const metadata: Metadata = { title: "Programmes" };

type Item = { id: number; slug: string; nomFr: string; image: string | null; position: number; statut: StatutContenu };
type Search = { q?: string; statut?: string; page?: string; enregistre?: string; supprime?: string };

export default async function ProgrammesAdmin({ searchParams }: { searchParams: Promise<Search> }) {
  const base = adminBase();
  const sp = await searchParams;
  const f = filtresListe(sp);
  const data = await adminGet<Page<Item>>(`/programmes?${f.query}`);
  if (!data) return <p className="text-muted">Liste indisponible.</p>;

  return (
    <ListeContenus
      titre="Programmes" intro="Les programmes phares, dans leur ordre d'affichage sur le site et dans les menus."
      nouveau="Nouveau programme" lienSite="/programmes" base={`${base}/programmes`} colonneInfo="Ordre" icone="programmes" colonneTitre="Programme"
      lignes={data.items.map((p) => ({ id: p.id, titre: p.nomFr, slug: p.slug, image: p.image, statut: p.statut, info: `n° ${p.position}` }))}
      total={data.total} page={data.page} pageSize={data.pageSize} q={f.q} statut={f.statut} flash={messageFlash(sp)}
    />
  );
}
