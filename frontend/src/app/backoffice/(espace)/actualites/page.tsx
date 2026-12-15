import type { Metadata } from "next";
import { adminBase, adminGet } from "@/lib/admin/api";
import { filtresListe, messageFlash, type Page } from "@/lib/admin/contenus";
import { dateCourte, type StatutContenu } from "@/lib/admin/labels";
import { couverture, listePhotos, lireVideo } from "@/lib/video";
import ListeContenus from "../contenus/ListeContenus";

export const metadata: Metadata = { title: "Actualités" };

type Item = { id: number; slug: string; titreFr: string; image: string | null; video: string | null; photos: unknown; datePub: string | null; statut: StatutContenu };
type Search = { q?: string; statut?: string; page?: string; enregistre?: string; supprime?: string };

export default async function ActualitesAdmin({ searchParams }: { searchParams: Promise<Search> }) {
  const base = adminBase();
  const sp = await searchParams;
  const f = filtresListe(sp);
  const data = await adminGet<Page<Item>>(`/actualites?${f.query}`);
  if (!data) return <p className="text-muted">Liste indisponible.</p>;

  return (
    <ListeContenus
      titre="Actualités" intro="Les articles publiés dans la rubrique Actualités du site."
      nouveau="Nouvelle actualité" lienSite="/actualites" base={`${base}/actualites`} colonneInfo="Publication" icone="actualites" colonneTitre="Article"
      lignes={data.items.map((a) => {
        const nb = listePhotos(a.photos).length;
        return {
          id: a.id, titre: a.titreFr, slug: a.slug, image: couverture(a), statut: a.statut, info: dateCourte(a.datePub),
          etiquettes: [
            ...(lireVideo(a.video) ? [{ texte: "Vidéo", icone: "video" as const }] : []),
            ...(nb ? [{ texte: `${nb} photo${nb > 1 ? "s" : ""}`, icone: "photos" as const }] : []),
          ],
        };
      })}
      total={data.total} page={data.page} pageSize={data.pageSize} q={f.q} statut={f.statut} flash={messageFlash(sp)}
    />
  );
}
