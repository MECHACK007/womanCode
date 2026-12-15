import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { config } from "../config.js";

// Anti-robot invisible, sans service tiers (pas de cookie, pas de donnée envoyée à une entreprise).
// Principe : à l'ouverture d'un formulaire, le navigateur obtient un jeton signé « horodaté ».
// À l'envoi, le serveur vérifie que le jeton est authentique, assez ancien (un humain met plus de
// quelques secondes à écrire), pas périmé, et qu'il n'a pas déjà servi. Un robot qui n'exécute pas
// la page n'a pas de jeton ; un robot qui rejoue le même jeton est refusé.

const cle = createHmac("sha256", config.COOKIE_SECRET).update("antirobot-v1").digest();
const DUREE_MAX_MS = 2 * 60 * 60 * 1000; // le jeton expire après 2 h

const signer = (corps: string) => createHmac("sha256", cle).update(corps).digest("base64url");

// Jetons déjà utilisés : mémoire du processus, purgée dès qu'ils sont périmés.
const utilises = new Map<string, number>();
function purger(maintenant: number) {
  for (const [nonce, fin] of utilises) if (fin < maintenant) utilises.delete(nonce);
}

export function creerJeton(): string {
  const corps = `${Date.now()}.${randomBytes(9).toString("base64url")}`;
  return `${corps}.${signer(corps)}`;
}

export type VerdictJeton = "ok" | "absent" | "invalide" | "trop-tot" | "expire" | "deja-utilise";

/** Vérifie le jeton. `delaiMinMs` : temps minimal de remplissage. Le jeton n'est consommé que s'il est accepté. */
export function verifierJeton(jeton: unknown, delaiMinMs: number): VerdictJeton {
  if (typeof jeton !== "string" || jeton === "") return "absent";
  const morceaux = jeton.split(".");
  if (morceaux.length !== 3) return "invalide";
  const [ts, nonce, sig] = morceaux as [string, string, string];
  const attendu = signer(`${ts}.${nonce}`);
  const a = Buffer.from(sig);
  const b = Buffer.from(attendu);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "invalide";

  const maintenant = Date.now();
  const age = maintenant - Number(ts);
  if (!Number.isFinite(age) || age < 0) return "invalide";
  if (age > DUREE_MAX_MS) return "expire";
  if (age < delaiMinMs) return "trop-tot"; // pas consommé : la personne peut réessayer avec le même jeton
  purger(maintenant);
  if (utilises.has(nonce)) return "deja-utilise";
  utilises.set(nonce, Number(ts) + DUREE_MAX_MS);
  return "ok";
}
