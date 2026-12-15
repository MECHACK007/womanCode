import PorteMedias from "@/components/PorteMedias";
import { adresseLecteur, listePhotos, lireVideo } from "@/lib/video";

// Pastilles « Vidéo » et « N photos » posées sur la carte d'une actualité.
export function BadgesMedia({ a, className = "" }: { a: { video?: string | null; photos?: unknown }; className?: string }) {
  const video = lireVideo(a.video);
  const nb = listePhotos(a.photos).length;
  if (!video && !nb) return null;
  const pastille = "inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md";
  return (
    <span className={`flex flex-wrap gap-2 ${className}`}>
      {video && (
        <span className={pastille}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
          Vidéo
        </span>
      )}
      {nb > 0 && (
        <span className={pastille}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13.5" r="3.5" />
          </svg>
          {nb} photo{nb > 1 ? "s" : ""}
        </span>
      )}
    </span>
  );
}

// Gros bouton lecture posé au centre d'une image (carte d'une actualité vidéo).
export function PastilleLecture({ grand = false }: { grand?: boolean }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      <span className={`grid place-items-center rounded-full bg-white/95 text-brand shadow-2xl shadow-black/30 ring-8 ring-white/25 transition duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-white ${grand ? "size-20" : "size-14"}`}>
        <svg width={grand ? 30 : 22} height={grand ? 30 : 22} viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
      </span>
    </span>
  );
}

// Lecteur de la page d'une actualité : YouTube / Facebook intégrés, ou fichier lu par le navigateur.
export function LecteurVideo({ video, poster, titre }: { video: string; poster?: string | null; titre: string }) {
  const v = lireVideo(video);
  if (!v) return null;
  const cadre = "relative aspect-video overflow-hidden rounded-[2rem] bg-ink shadow-2xl shadow-ink/25 ring-1 ring-black/5";

  if (v.type === "fichier") {
    return (
      <div className={cadre}>
        <video src={v.src} controls playsInline preload="metadata" poster={poster ?? undefined} className="absolute inset-0 h-full w-full bg-black object-contain">
          Votre navigateur ne peut pas lire cette vidéo. <a href={v.src}>Télécharger la vidéo</a>.
        </video>
      </div>
    );
  }
  // YouTube / Facebook : le lecteur n'est chargé qu'avec l'accord de la visiteuse.
  return (
    <div className={cadre}>
      <PorteMedias
        fournisseur={v.type === "youtube" ? "YouTube" : "Facebook"}
        lien={v.type === "youtube" ? `https://www.youtube.com/watch?v=${v.id}` : v.url}
      >
        <iframe
          src={adresseLecteur(v)!}
          title={`Vidéo : ${titre}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </PorteMedias>
    </div>
  );
}
