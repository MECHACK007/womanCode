import "server-only";

import { randomBytes } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Images téléversées depuis l'admin. Elles ne vont pas dans public/ (Next.js ne sert
// que les fichiers présents au moment du build) mais dans UPLOAD_DIR, servi par la
// route src/app/uploads/[fichier]/route.ts. À sauvegarder avec la base de données.
export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || "uploads");
export const TAILLE_MAX = 5 * 1024 * 1024; // 5 Mo

// Type réel lu dans les premiers octets : on ne fait confiance ni à l'extension ni au
// type annoncé par le navigateur. Pas de SVG (il peut contenir du JavaScript).
const SIGNATURES = [
  { mime: "image/jpeg", ext: "jpg", test: (b: Buffer) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", ext: "png", test: (b: Buffer) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { mime: "image/gif", ext: "gif", test: (b: Buffer) => b.subarray(0, 4).toString("ascii") === "GIF8" },
  { mime: "image/webp", ext: "webp", test: (b: Buffer) => b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP" },
] as const;

// Vidéos : MP4 et MOV (boîte « ftyp » à l'octet 4), WebM (en-tête EBML).
export const TAILLE_MAX_VIDEO = 250 * 1024 * 1024; // 250 Mo
const SIGNATURES_VIDEO = [
  { mime: "video/quicktime", ext: "mov", test: (b: Buffer) => b.subarray(4, 8).toString("ascii") === "ftyp" && b.subarray(8, 12).toString("ascii") === "qt  " },
  { mime: "video/mp4", ext: "mp4", test: (b: Buffer) => b.subarray(4, 8).toString("ascii") === "ftyp" },
  { mime: "video/webm", ext: "webm", test: (b: Buffer) => b.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3])) },
] as const;

export const MIME_PAR_EXT: Record<string, string> = Object.fromEntries(
  [...SIGNATURES, ...SIGNATURES_VIDEO].map((s) => [s.ext, s.mime]),
);

// Nom de fichier servi : aléatoire, jamais celui de l'utilisateur (pas de traversée de dossier).
export const NOM_VALIDE = /^[a-z0-9-]{8,80}\.(jpg|png|webp|gif|mp4|webm|mov)$/;

const nomSur = (original: string, defaut: string) =>
  original.replace(/\.[^.]*$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || defaut;

export async function enregistrerImage(fichier: File) {
  if (fichier.size === 0) throw new Error("Fichier vide.");
  if (fichier.size > TAILLE_MAX) throw new Error("Image trop lourde (5 Mo maximum).");
  const octets = Buffer.from(await fichier.arrayBuffer());
  const type = SIGNATURES.find((s) => s.test(octets));
  if (!type) throw new Error("Format non accepté : JPG, PNG, WebP ou GIF uniquement.");

  const nom = `${nomSur(fichier.name, "image")}-${randomBytes(4).toString("hex")}.${type.ext}`;

  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, nom), octets, { flag: "wx" });
  return { nom, chemin: `/uploads/${nom}`, mime: type.mime, taille: octets.length };
}

// Vidéo reçue en flux : écrite au fil de l'eau, jamais chargée entière en mémoire.
// Le type est vérifié sur les premiers octets ; au-delà de la taille maximale, on arrête.
export async function enregistrerVideo(flux: ReadableStream<Uint8Array>, nomOriginal: string) {
  await mkdir(UPLOAD_DIR, { recursive: true });
  const lecteur = flux.getReader();
  let debut = Buffer.alloc(0);
  let type: (typeof SIGNATURES_VIDEO)[number] | undefined;
  let nom = "";
  let sortie: ReturnType<typeof createWriteStream> | null = null;
  let taille = 0;

  const ecrire = (morceau: Uint8Array) =>
    new Promise<void>((ok, ko) => sortie!.write(morceau, (e) => (e ? ko(e) : ok())));

  try {
    for (;;) {
      const { done, value } = await lecteur.read();
      if (done) break;
      taille += value.length;
      if (taille > TAILLE_MAX_VIDEO) {
        throw new Error("Vidéo trop lourde (250 Mo maximum). Pour une longue vidéo, publiez-la sur YouTube et collez le lien.");
      }
      if (!sortie) {
        debut = Buffer.concat([debut, value]);
        if (debut.length < 12) continue;
        type = SIGNATURES_VIDEO.find((s) => s.test(debut));
        if (!type) throw new Error("Format non accepté : MP4, MOV ou WebM uniquement.");
        nom = `${nomSur(nomOriginal, "video")}-${randomBytes(4).toString("hex")}.${type.ext}`;
        sortie = createWriteStream(path.join(UPLOAD_DIR, nom), { flags: "wx" });
        await ecrire(debut);
      } else {
        await ecrire(value);
      }
    }
    if (!sortie || !type) throw new Error("Fichier vide ou illisible.");
    await new Promise<void>((ok, ko) => sortie!.end((e?: Error | null) => (e ? ko(e) : ok())));
    return { nom, chemin: `/uploads/${nom}`, mime: type.mime, taille };
  } catch (e) {
    // Envoi refusé ou interrompu : pas de fichier à moitié écrit sur le disque.
    await lecteur.cancel().catch(() => undefined);
    if (sortie) {
      const s = sortie;
      // Après une erreur d'écriture le flux est déjà fermé : rien à attendre.
      if (!s.closed) await new Promise<void>((ok) => {
        s.once("close", () => ok());
        s.destroy();
      });
      await unlink(path.join(UPLOAD_DIR, nom)).catch(() => undefined);
    }
    throw e;
  }
}

export async function supprimerFichier(chemin: string) {
  const nom = chemin.replace(/^\/uploads\//, "");
  if (!NOM_VALIDE.test(nom)) return;
  await unlink(path.join(UPLOAD_DIR, nom)).catch(() => undefined);
}
