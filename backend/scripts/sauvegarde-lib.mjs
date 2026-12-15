// Outils communs aux scripts de sauvegarde et de restauration.
// Aucune dépendance : uniquement Node.js, plus `mysqldump`, `mysql` et `tar` installés sur la machine.
import { spawn } from "node:child_process";
import { createReadStream, createWriteStream } from "node:fs";
import { copyFile, mkdir, readFile, readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createGunzip, createGzip } from "node:zlib";
import { pipeline } from "node:stream/promises";

export const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."); // dossier backend/

// ---------- Configuration ----------
// Lit backend/.env (sans écraser les variables déjà définies par le système).
export async function chargerEnv() {
  try {
    const texte = await readFile(path.join(RACINE, ".env"), "utf8");
    for (const ligne of texte.split(/\r?\n/)) {
      const m = ligne.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (!m || m[1] === undefined || process.env[m[1]] !== undefined) continue;
      process.env[m[1]] = (m[2] ?? "").replace(/^(["'])(.*)\1$/, "$2");
    }
  } catch {
    /* pas de .env : on utilise les variables du système */
  }
}

export function configBdd() {
  const brut = process.env.DATABASE_URL;
  if (!brut) throw new Error("DATABASE_URL est introuvable (backend/.env).");
  const u = new URL(brut);
  return {
    hote: u.hostname,
    port: u.port || "3306",
    utilisateur: decodeURIComponent(u.username),
    motDePasse: decodeURIComponent(u.password),
    base: decodeURIComponent(u.pathname.replace(/^\//, "")),
  };
}

export function dossiers() {
  // Les images et vidéos téléversées par l'équipe sont dans frontend/uploads (ou UPLOAD_DIR, relatif à frontend/).
  const front = path.resolve(RACINE, "..", "frontend");
  const uploads = process.env.UPLOAD_DIR ? path.resolve(front, process.env.UPLOAD_DIR) : path.join(front, "uploads");
  const sauvegardes = process.env.BACKUP_DIR ? path.resolve(RACINE, process.env.BACKUP_DIR) : path.join(RACINE, "sauvegardes");
  return { uploads, sauvegardes };
}

const bin = (nom, variable) => process.env[variable] || nom;

// ---------- Utilitaires ----------
export const horodatage = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
};

export const taille = (octets) => (octets > 1048576 ? `${(octets / 1048576).toFixed(1)} Mo` : `${Math.max(1, Math.round(octets / 1024))} Ko`);

// Le `tar` de Git Bash (Windows) lit « \b » ou « \f » dans un chemin comme un caractère spécial : on lui donne des « / ».
const pourTar = (p) => p.replace(/\\/g, "/");

const existe = async (p) => stat(p).then(() => true, () => false);

// Lance un programme ; renvoie le processus et une promesse « fin » (rejetée si code ≠ 0, avec le message d'erreur du programme).
function lancer(commande, args, { env = {}, cwd, stdin = "ignore", stdout = "pipe" } = {}) {
  const enfant = spawn(commande, args, { env: { ...process.env, ...env }, cwd, stdio: [stdin, stdout, "pipe"], windowsHide: true });
  let erreurs = "";
  enfant.stderr.on("data", (c) => { erreurs += c; });
  const fin = new Promise((resolve, reject) => {
    enfant.on("error", (e) =>
      reject(new Error(e.code === "ENOENT" ? `Programme introuvable : « ${commande} ». Installez-le ou indiquez son chemin dans backend/.env (voir SAUVEGARDES.md).` : e.message)),
    );
    enfant.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`${path.basename(commande)} a échoué (code ${code}) : ${erreurs.trim().split("\n").slice(-3).join(" | ")}`))));
  });
  return { enfant, fin };
}

const optionsConnexion = (c) => [`--host=${c.hote}`, `--port=${c.port}`, `--user=${c.utilisateur}`];
const envMotDePasse = (c) => ({ MYSQL_PWD: c.motDePasse }); // jamais sur la ligne de commande (visible par les autres utilisateurs)

// ---------- Sauvegarde ----------
/** Vérifie qu'une archive de base est complète : mysqldump écrit « Dump completed » à la toute fin. */
async function verifierDump(fichier) {
  let fin = "";
  await pipeline(createReadStream(fichier), createGunzip(), async function* (source) {
    for await (const morceau of source) fin = (fin + morceau.toString("utf8")).slice(-400);
  });
  if (!/Dump completed/i.test(fin)) throw new Error("L'export de la base semble incomplet (fin du fichier absente).");
}

export async function sauvegarderBase(destination) {
  const c = configBdd();
  const tmp = `${destination}.tmp`;
  const { enfant, fin } = lancer(bin("mysqldump", "MYSQLDUMP_BIN"), [
    ...optionsConnexion(c), "--single-transaction", "--quick", "--routines", "--triggers", "--no-tablespaces",
    "--default-character-set=utf8mb4", c.base,
  ], { env: envMotDePasse(c) });
  try {
    await Promise.all([pipeline(enfant.stdout, createGzip({ level: 9 }), createWriteStream(tmp)), fin]);
    await verifierDump(tmp);
    await rename(tmp, destination);
  } catch (e) {
    await rm(tmp, { force: true });
    throw e;
  }
  return (await stat(destination)).size;
}

export async function sauvegarderFichiers(destination) {
  const { uploads, sauvegardes } = dossiers();
  if (!(await existe(uploads)) || (await readdir(uploads)).length === 0) return null; // rien à sauvegarder
  const tmpNom = `${path.basename(destination)}.tmp`;
  // Nom d'archive relatif (cwd = dossier des sauvegardes) : GNU tar sous Windows prend « D: » pour un nom de machine.
  const { fin } = lancer("tar", ["-czf", tmpNom, "-C", pourTar(uploads), "."], { cwd: sauvegardes });
  try {
    await fin;
    await lancer("tar", ["-tzf", tmpNom], { cwd: sauvegardes, stdout: "ignore" }).fin; // l'archive se relit sans erreur
    await rename(path.join(sauvegardes, tmpNom), destination);
  } catch (e) {
    await rm(path.join(sauvegardes, tmpNom), { force: true });
    throw e;
  }
  return (await stat(destination)).size;
}

/** Crée un jeu de sauvegarde (base + fichiers). `etiquette` « avant-restauration » met le jeu à l'abri de la rotation. */
export async function creerSauvegarde(etiquette = "") {
  const { sauvegardes } = dossiers();
  await mkdir(sauvegardes, { recursive: true });
  const base = `womancode-${etiquette ? `${etiquette}-` : ""}${horodatage()}`;
  const fichierBdd = path.join(sauvegardes, `${base}-bdd.sql.gz`);
  const fichierUploads = path.join(sauvegardes, `${base}-uploads.tar.gz`);
  const tailleBdd = await sauvegarderBase(fichierBdd);
  const tailleUploads = await sauvegarderFichiers(fichierUploads);
  return { fichierBdd, tailleBdd, fichierUploads: tailleUploads === null ? null : fichierUploads, tailleUploads };
}

// ---------- Rotation ----------
const MOTIF = /^womancode-(\d{4})-(\d{2})-(\d{2})_(\d{6})-(bdd\.sql|uploads\.tar)\.gz$/;

function semaineIso(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const jour = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - jour);
  const debut = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return `${d.getUTCFullYear()}-S${Math.ceil(((d - debut) / 86400000 + 1) / 7)}`;
}

/** Garde les `quotidiennes` plus récentes sauvegardes, plus la plus récente de chacune des `hebdomadaires` semaines suivantes. */
export async function faireRotation(quotidiennes = 7, hebdomadaires = 4) {
  const { sauvegardes } = dossiers();
  const jeux = new Map(); // « 2026-12-15_023000 » → fichiers
  for (const nom of await readdir(sauvegardes)) {
    const m = nom.match(MOTIF);
    if (!m) continue; // ne touche jamais aux fichiers « avant-restauration » ni aux autres
    const cle = `${m[1]}-${m[2]}-${m[3]}_${m[4]}`;
    jeux.set(cle, [...(jeux.get(cle) ?? []), nom]);
  }
  const cles = [...jeux.keys()].sort().reverse(); // du plus récent au plus ancien
  const garder = new Set(cles.slice(0, quotidiennes));
  const semaineDe = (cle) => {
    const [a, mo, j] = cle.split("_")[0].split("-").map(Number);
    return semaineIso(new Date(a, mo - 1, j));
  };
  const vues = new Set(cles.slice(0, quotidiennes).map(semaineDe)); // semaines déjà couvertes par les sauvegardes quotidiennes
  let hebdos = 0;
  for (const cle of cles.slice(quotidiennes)) {
    const sem = semaineDe(cle);
    if (vues.has(sem) || hebdos >= hebdomadaires) continue;
    vues.add(sem); hebdos++; garder.add(cle);
  }
  const supprimes = [];
  for (const cle of cles) {
    if (garder.has(cle)) continue;
    for (const nom of jeux.get(cle)) { await rm(path.join(sauvegardes, nom)); supprimes.push(nom); }
  }
  return { gardes: garder.size, supprimes };
}

// ---------- Copie hors du serveur (facultative) ----------
export async function copierAilleurs(fichiers) {
  const cible = process.env.BACKUP_COPIE_VERS;
  if (!cible) return null;
  await mkdir(cible, { recursive: true });
  for (const f of fichiers.filter(Boolean)) await copyFile(f, path.join(cible, path.basename(f)));
  return cible;
}

// ---------- Restauration ----------
export async function restaurerBase(fichier) {
  const c = configBdd();
  const { enfant, fin } = lancer(bin("mysql", "MYSQL_BIN"), [...optionsConnexion(c), "--default-character-set=utf8mb4", c.base], { env: envMotDePasse(c), stdin: "pipe" });
  try {
    await Promise.all([pipeline(createReadStream(fichier), createGunzip(), enfant.stdin), fin]);
  } catch (e) {
    await fin; // si mysql a refusé la connexion, on affiche SON message plutôt qu'un « EPIPE » peu parlant
    throw e;
  }
}

export async function restaurerFichiers(archive) {
  const { uploads } = dossiers();
  let miseDeCote = null;
  if (await existe(uploads)) {
    miseDeCote = `${uploads}.avant-restauration-${horodatage()}`;
    await rename(uploads, miseDeCote); // l'ancien dossier est conservé, jamais supprimé
  }
  await mkdir(uploads, { recursive: true });
  await lancer("tar", ["-xzf", path.basename(archive), "-C", pourTar(uploads)], { cwd: path.dirname(archive), stdout: "ignore" }).fin;
  return miseDeCote;
}

export async function listerSauvegardes() {
  const { sauvegardes } = dossiers();
  if (!(await existe(sauvegardes))) return [];
  const noms = (await readdir(sauvegardes)).filter((n) => /^womancode-.*-(bdd\.sql|uploads\.tar)\.gz$/.test(n)).sort().reverse();
  return Promise.all(noms.map(async (nom) => ({ nom, taille: (await stat(path.join(sauvegardes, nom))).size })));
}
