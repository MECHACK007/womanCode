import type { Metadata } from "next";
import { adminBase, adminGet } from "@/lib/admin/api";
import type { Page } from "@/lib/admin/contenus";
import { supprimerMedia } from "../../actions";
import BoutonConfirme from "../contenus/BoutonConfirme";
import PaginationAdmin from "../contenus/Pagination";
import CopierChemin from "./CopierChemin";
import MediaUpload from "./MediaUpload";
import { EnTete, Icone } from "../ui";

export const metadata: Metadata = { title: "Médias" };

type Media = { id: number; nom: string; chemin: string; mime: string; taille: number; createdAt: string };
const ko = (o: number) => (o > 1024 * 1024 ? `${(o / 1024 / 1024).toFixed(1)} Mo` : `${Math.round(o / 1024)} Ko`);

export default async function Medias({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const base = adminBase();
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const data = await adminGet<Page<Media>>(`/medias${page > 1 ? `?page=${page}` : ""}`);
  if (!data) return <p className="text-muted">Médiathèque indisponible.</p>;

  return (
    <>
      <EnTete icone="medias" surtitre="Contenus" titre="Médias"
        description={<>Les images et vidéos téléversées, réutilisables dans tous les contenus. <span className="font-medium text-ink">{data.total} fichier{data.total > 1 ? "s" : ""}.</span></>} />

      <MediaUpload />

      {data.items.length > 0 && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {data.items.map((m) => (
            <li key={m.id} className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#fff_0%_50%)] bg-[length:20px_20px]">
                {m.mime.startsWith("video/") ? (
                  <>
                    <video src={`${m.chemin}#t=0.5`} preload="metadata" muted playsInline className="h-full w-full bg-ink object-cover" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-violet-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow"><Icone nom="video" taille={12} />Vidéo</span>
                  </>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.chemin} alt={m.nom} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                )}
                <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur">{ko(m.taille)}</span>
                <a href={m.chemin} target="_blank" rel="noopener" title="Ouvrir en grand"
                  className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition group-hover:bg-ink/30 group-hover:opacity-100">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg"><Icone nom="oeil" taille={18} /></span>
                  <span className="sr-only">Ouvrir {m.nom}</span>
                </a>
              </div>
              <div className="p-4">
                <p className="truncate text-sm font-semibold text-ink" title={m.nom}>{m.nom}</p>
                <p className="truncate font-mono text-[11px] text-muted">{m.chemin}</p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <CopierChemin chemin={m.chemin} />
                  <BoutonConfirme
                    action={supprimerMedia} champs={{ id: m.id }}
                    question={m.mime.startsWith("video/")
                      ? { titre: "Supprimer cette vidéo ?", message: "Les actualités qui l'utilisent ne pourront plus la lire.", confirmer: "Supprimer", danger: true }
                      : { titre: "Supprimer cette image ?", message: "Les contenus qui l'utilisent n'auront plus d'image.", confirmer: "Supprimer", danger: true }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    titre="Supprimer"
                  >
                    <Icone nom="corbeille" taille={14} /><span className="sr-only">Supprimer</span>
                  </BoutonConfirme>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <PaginationAdmin page={page} pages={Math.ceil(data.total / data.pageSize)} lien={(p) => `${base}/medias${p > 1 ? `?page=${p}` : ""}`} />
    </>
  );
}
