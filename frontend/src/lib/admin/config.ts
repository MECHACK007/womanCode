// Configuration de l'espace d'administration, partagée par le middleware et le serveur.
// Pas de "server-only" ici : le middleware doit pouvoir l'importer. Ce fichier n'est
// jamais importé par un composant client, donc ADMIN_PATH ne finit pas dans le navigateur.

// Dossier interne des pages d'admin (src/app/backoffice). Inaccessible en direct :
// le middleware renvoie une 404 et ne sert ces pages que derrière le chemin secret.
export const ADMIN_INTERNAL = "/backoffice";

// Cookie de session de l'admin, limité au chemin secret (jamais envoyé au site public).
export const ADMIN_COOKIE = "wc_admin";

// Chemin secret, ex. ADMIN_PATH=espace-wc-7f3k9q. Lettres minuscules, chiffres et tirets,
// 8 caractères minimum. Absent ou invalide : l'administration est désactivée.
export function getAdminBase(): string | null {
  const raw = process.env.ADMIN_PATH?.trim();
  if (!raw || !/^[a-z0-9-]{8,64}$/.test(raw)) return null;
  return `/${raw}`;
}
