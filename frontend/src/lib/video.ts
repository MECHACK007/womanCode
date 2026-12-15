// Vidéos des actualités : lien YouTube, lien Facebook, ou fichier téléversé (/uploads/….mp4).
// Utilisable côté serveur comme côté navigateur.

export type Video =
  | { type: "youtube"; id: string }
  | { type: "facebook"; url: string }
  | { type: "fichier"; src: string };

const ID_YOUTUBE = /^[A-Za-z0-9_-]{11}$/;

export function lireVideo(v: string | null | undefined): Video | null {
  if (!v) return null;
  if (/^\/uploads\/[a-z0-9-]{8,80}\.(mp4|webm|mov)$/.test(v)) return { type: "fichier", src: v };

  let u: URL;
  try {
    u = new URL(v);
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;
  const hote = u.hostname.replace(/^(www|m|web)\./, "");

  if (hote === "youtu.be") {
    const id = u.pathname.split("/")[1] ?? "";
    return ID_YOUTUBE.test(id) ? { type: "youtube", id } : null;
  }
  if (hote === "youtube.com") {
    // watch?v=ID, /shorts/ID, /embed/ID, /live/ID
    const id = u.searchParams.get("v") ?? /^\/(?:shorts|embed|live)\/([^/?#]+)/.exec(u.pathname)?.[1] ?? "";
    return ID_YOUTUBE.test(id) ? { type: "youtube", id } : null;
  }
  if (hote === "facebook.com" || hote === "fb.watch") return { type: "facebook", url: u.toString() };
  return null;
}

// Adresse à mettre dans l'iframe (YouTube sans cookies tant qu'on ne lance pas la vidéo).
export function adresseLecteur(v: Video): string | null {
  if (v.type === "youtube") return `https://www.youtube-nocookie.com/embed/${v.id}?rel=0`;
  if (v.type === "facebook") return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false`;
  return null;
}

export const miniatureYoutube = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// Photos stockées en JSON : on ne garde que des chaînes.
export const listePhotos = (p: unknown): string[] =>
  Array.isArray(p) ? p.filter((x): x is string => typeof x === "string" && x.length > 0) : [];

// Image de la carte d'une actualité : l'image choisie, sinon la 1re photo, sinon la miniature YouTube.
export function couverture(a: { image?: string | null; photos?: unknown; video?: string | null }): string | null {
  if (a.image) return a.image;
  const photos = listePhotos(a.photos);
  if (photos[0]) return photos[0];
  const v = lireVideo(a.video);
  return v?.type === "youtube" ? miniatureYoutube(v.id) : null;
}
