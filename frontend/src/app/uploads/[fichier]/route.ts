import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { MIME_PAR_EXT, NOM_VALIDE, UPLOAD_DIR } from "@/lib/admin/uploads";

// Sert les fichiers téléversés depuis l'admin (images, vidéos) : /uploads/<nom>.
// Seuls les noms générés par l'admin sont acceptés (pas de « ../ » possible).
// Lecture en flux, avec les requêtes partielles (Range) : indispensables pour avancer
// dans une vidéo, et exigées par Safari pour la lire.
const ENTETES = {
  // Le nom contient un suffixe aléatoire : le fichier ne change jamais.
  "Cache-Control": "public, max-age=31536000, immutable",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; sandbox",
  "Accept-Ranges": "bytes",
};

export async function GET(req: Request, { params }: { params: Promise<{ fichier: string }> }) {
  const { fichier } = await params;
  if (!NOM_VALIDE.test(fichier)) return new Response("Introuvable", { status: 404 });

  const chemin = path.join(UPLOAD_DIR, fichier);
  const infos = await stat(chemin).catch(() => null);
  if (!infos?.isFile()) return new Response("Introuvable", { status: 404 });

  const taille = infos.size;
  const type = MIME_PAR_EXT[fichier.split(".").pop()!] ?? "application/octet-stream";
  const flux = (debut: number, fin: number) =>
    Readable.toWeb(createReadStream(chemin, { start: debut, end: fin })) as ReadableStream<Uint8Array>;

  // « bytes=a-b », « bytes=a- » ou « bytes=-n » (les n derniers octets).
  const plage = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (plage && (plage[1] || plage[2])) {
    const debut = plage[1] ? Number(plage[1]) : Math.max(0, taille - Number(plage[2]));
    const fin = plage[1] && plage[2] ? Math.min(Number(plage[2]), taille - 1) : taille - 1;
    if (debut > fin || debut >= taille) {
      return new Response(null, { status: 416, headers: { ...ENTETES, "Content-Range": `bytes */${taille}` } });
    }
    return new Response(flux(debut, fin), {
      status: 206,
      headers: {
        ...ENTETES,
        "Content-Type": type,
        "Content-Length": String(fin - debut + 1),
        "Content-Range": `bytes ${debut}-${fin}/${taille}`,
      },
    });
  }

  return new Response(taille ? flux(0, taille - 1) : null, {
    headers: { ...ENTETES, "Content-Type": type, "Content-Length": String(taille) },
  });
}
