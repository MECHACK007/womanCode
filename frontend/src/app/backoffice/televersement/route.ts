import { adminFetch, getAdminUser } from "@/lib/admin/api";
import { enregistrerImage, supprimerFichier } from "@/lib/admin/uploads";

// Téléversement d'une image depuis l'admin : POST /<ADMIN_PATH>/televersement (multipart).
// Route plutôt qu'action serveur : pas de limite de 1 Mo sur le corps de la requête.
export async function POST(req: Request) {
  // Anti-CSRF : la requête doit venir de l'admin lui-même.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || new URL(origin).host !== host) return Response.json({ error: "Origine refusée" }, { status: 403 });
  if (!(await getAdminUser())) return Response.json({ error: "Session expirée, reconnectez-vous." }, { status: 401 });

  const data = await req.formData().catch(() => null);
  const fichier = data?.get("fichier");
  if (!(fichier instanceof File)) return Response.json({ error: "Aucun fichier." }, { status: 400 });

  let image;
  try {
    image = await enregistrerImage(fichier);
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Fichier invalide." }, { status: 400 });
  }

  // Fiche dans la médiathèque (API) ; en cas d'échec, on ne laisse pas de fichier orphelin.
  const res = await adminFetch("/medias", {
    method: "POST",
    body: { nom: fichier.name.slice(0, 255) || image.nom, chemin: image.chemin, mime: image.mime, taille: image.taille },
  });
  if (!res.ok) {
    await supprimerFichier(image.chemin);
    return Response.json({ error: "Enregistrement impossible." }, { status: 500 });
  }
  return Response.json({ chemin: image.chemin }, { status: 201 });
}
