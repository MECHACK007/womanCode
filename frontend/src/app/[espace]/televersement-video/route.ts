import { adminFetch, getAdminUser } from "@/lib/admin/api";
import { getAdminBase } from "@/lib/admin/config";
import { TAILLE_MAX_VIDEO, enregistrerVideo, supprimerFichier } from "@/lib/admin/uploads";

// Téléversement d'une vidéo depuis l'admin : POST /<ADMIN_PATH>/televersement-video, fichier brut.
// Cette adresse est exclue du middleware (voir son « matcher ») : il garde en mémoire, et coupe
// à 10 Mo, le corps des requêtes qu'il voit. Ici, la vidéo est écrite sur disque en flux.
// D'où ce dossier [espace] : le chemin secret est vérifié ici, puisque le middleware ne le réécrit pas.
// Mauvais chemin ou pas de session valide : 404, comme si la route n'existait pas.
export async function POST(req: Request, { params }: { params: Promise<{ espace: string }> }) {
  const { espace } = await params;
  if (`/${espace}` !== getAdminBase()) return new Response("Introuvable", { status: 404 });
  if (!(await getAdminUser())) return new Response("Introuvable", { status: 404 });

  // Anti-CSRF : la requête doit venir de l'admin lui-même.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || new URL(origin).host !== host) return Response.json({ error: "Origine refusée" }, { status: 403 });

  const annonce = Number(req.headers.get("content-length") || 0);
  if (annonce > TAILLE_MAX_VIDEO) {
    return Response.json({ error: "Vidéo trop lourde (250 Mo maximum). Pour une longue vidéo, publiez-la sur YouTube et collez le lien." }, { status: 413 });
  }
  if (!req.body) return Response.json({ error: "Aucun fichier." }, { status: 400 });

  let nomOriginal = "video";
  try {
    nomOriginal = decodeURIComponent(req.headers.get("x-nom-fichier") ?? "video").slice(0, 255);
  } catch {
    // Nom mal encodé : on garde le nom par défaut.
  }

  let video;
  try {
    video = await enregistrerVideo(req.body, nomOriginal);
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Fichier invalide." }, { status: 400 });
  }

  // Fiche dans la médiathèque (API) ; en cas d'échec, on ne laisse pas de fichier orphelin.
  const res = await adminFetch("/medias", {
    method: "POST",
    body: { nom: nomOriginal || video.nom, chemin: video.chemin, mime: video.mime, taille: video.taille },
  });
  if (!res.ok) {
    await supprimerFichier(video.chemin);
    return Response.json({ error: "Enregistrement impossible." }, { status: 500 });
  }
  return Response.json({ chemin: video.chemin }, { status: 201 });
}
