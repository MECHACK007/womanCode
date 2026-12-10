import "server-only";

// Appels à l'API backend, uniquement depuis le serveur Next.js (jamais depuis le navigateur).
// Résultat : l'URL de l'API et la base restent invisibles au visiteur, et les pages
// sont mises en cache (ISR) pour une vitesse maximale.
const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function apiGet<T>(path: string, revalidate = 300): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}/api/public${path}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // L'API indisponible ne doit jamais casser une page publique.
    return null;
  }
}
