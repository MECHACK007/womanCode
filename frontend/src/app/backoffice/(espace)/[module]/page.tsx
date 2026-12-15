import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import { filtresListe, messageFlash, type Page } from "@/lib/admin/contenus";
import type { StatutContenu } from "@/lib/admin/labels";
import { getModule } from "@/lib/admin/modules";
import ListeContenus from "../contenus/ListeContenus";
import type { NomIcone } from "../navigation";

type Params = { params: Promise<{ module: string }> };
type Search = { q?: string; statut?: string; page?: string; attente?: string; enregistre?: string; supprime?: string; publie?: string; refuse?: string };
type Item = Record<string, string | number | boolean | null> & { id: number; image: string | null; statut: StatutContenu };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: getModule((await params).module)?.titre ?? "Introuvable" };
}

export default async function ListeModule({ params, searchParams }: Params & { searchParams: Promise<Search> }) {
  const m = getModule((await params).module);
  if (!m) notFound();
  const base = adminBase();
  const sp = await searchParams;
  const f = filtresListe(sp);
  // Témoignages : ceux déposés depuis le site attendent une validation.
  const avecAttente = m.cle === "temoignages";
  const [data, attente] = await Promise.all([
    adminGet<Page<Item>>(`/${m.cle}?${f.query}`),
    avecAttente ? adminGet<{ temoignages: number }>("/attente") : null,
  ]);
  if (!data) return <p className="text-muted">Liste indisponible.</p>;

  return (
    <ListeContenus
      titre={m.titre} intro={m.intro} nouveau={m.nouveau} lienSite={m.lienSite} base={`${base}/${m.cle}`}
      colonneInfo={m.colonneInfo} sansSlug icone={m.cle as NomIcone}
      affichage={m.cle === "galerie" ? "grille" : "liste"} colonneTitre={m.champTitre === "nom" ? "Nom" : "Titre"}
      lignes={data.items.map((x) => ({
        id: x.id,
        titre: String(x[m.champTitre] ?? "") || "Sans titre",
        slug: "",
        image: x.image,
        statut: x.statut,
        info: m.champInfo ? String(x[m.champInfo] ?? "—") : "",
        note: typeof x.note === "number" ? x.note : null,
        aValider: x.aValider === true,
      }))}
      attente={avecAttente ? (attente?.temoignages ?? 0) : undefined} enAttente={avecAttente && f.attente}
      total={data.total} page={data.page} pageSize={data.pageSize} q={f.q} statut={f.statut} flash={messageFlash(sp)}
    />
  );
}
