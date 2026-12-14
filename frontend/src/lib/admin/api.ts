import "server-only";

import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { ADMIN_COOKIE, getAdminBase } from "./config";

const API_URL = process.env.API_URL ?? "http://localhost:4000";
// Nom du cookie attendu par l'API (backend/src/security/session.ts).
const API_SESSION_COOKIE = "wc_session";

export type AdminUser = { fullname: string; role: "ADMIN" | "EDITEUR" };

// Chemin public de l'admin ; 404 si l'administration n'est pas configurée.
export function adminBase(): string {
  const base = getAdminBase();
  if (!base) notFound();
  return base;
}

// Appel à l'API d'administration depuis le serveur Next.js uniquement.
// Le jeton de session part dans un en-tête Cookie ; le navigateur ne parle jamais à l'API.
export async function adminFetch(path: string, init: { method?: string; body?: unknown } = {}): Promise<Response> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  const forwarded = (await headers()).get("x-forwarded-for");
  const method = init.method ?? "GET";
  return fetch(`${API_URL}/api/admin${path}`, {
    method,
    cache: "no-store",
    headers: {
      ...(token ? { Cookie: `${API_SESSION_COOKIE}=${token}` } : {}),
      ...(forwarded ? { "X-Forwarded-For": forwarded } : {}),
      // L'API exige du JSON sur toute écriture (protection CSRF), même sans contenu.
      ...(method !== "GET" ? { "Content-Type": "application/json" } : {}),
    },
    ...(method !== "GET" ? { body: JSON.stringify(init.body ?? {}) } : {}),
    signal: AbortSignal.timeout(8000),
  });
}

// Lecture JSON d'une route d'admin : session expirée → retour à la connexion.
export async function adminGet<T>(path: string): Promise<T | null> {
  const res = await adminFetch(path);
  if (res.status === 401) redirect(adminBase());
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API admin ${res.status}`);
  return (await res.json()) as T;
}

// Utilisateur connecté, ou null (pas de cookie, session expirée ou API injoignable).
export async function getAdminUser(): Promise<AdminUser | null> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  try {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      headers: { Cookie: `${API_SESSION_COOKIE}=${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as AdminUser;
  } catch {
    return null;
  }
}

// Vérifie un lien de réinitialisation avant d'afficher le formulaire.
export async function lienReinitialisationValide(token: string): Promise<boolean> {
  if (!/^[A-Za-z0-9_-]{20,128}$/.test(token)) return false;
  try {
    const res = await fetch(`${API_URL}/api/auth/reset/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export { API_SESSION_COOKIE, API_URL };
