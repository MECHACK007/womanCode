"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { API_SESSION_COOKIE, API_URL, adminBase, adminFetch } from "@/lib/admin/api";
import { ADMIN_COOKIE } from "@/lib/admin/config";

// `email` : renvoyé après une erreur pour que le champ reste rempli
// (React 19 vide le formulaire après chaque envoi).
export type FormState = { status: "idle" | "ok" | "error"; message: string; email?: string };

// ---------- Connexion ----------
export async function connexion(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { status: "error", message: "Saisissez votre e-mail et votre mot de passe.", email };

  const forwarded = (await headers()).get("x-forwarded-for");
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(forwarded ? { "X-Forwarded-For": forwarded } : {}) },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return { status: "error", message: "Serveur injoignable. Réessayez dans un instant.", email };
  }
  if (res.status === 429) return { status: "error", message: "Trop de tentatives. Réessayez dans 15 minutes.", email };
  if (!res.ok) return { status: "error", message: "Identifiants incorrects.", email };

  // L'API pose son cookie de session : on récupère le jeton pour le reposer
  // sur le domaine du site, limité au chemin secret de l'admin.
  const raw = res.headers.getSetCookie().find((c) => c.startsWith(`${API_SESSION_COOKIE}=`));
  const token = raw?.split(";")[0].slice(API_SESSION_COOKIE.length + 1);
  const expires = raw?.match(/Expires=([^;]+)/i)?.[1];
  if (!token) return { status: "error", message: "Connexion impossible pour le moment.", email };

  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: base,
    ...(expires ? { expires: new Date(expires) } : { maxAge: 8 * 3600 }),
  });
  redirect(`${base}/tableau-de-bord`);
}

// ---------- Déconnexion ----------
export async function deconnexion() {
  const base = adminBase();
  try {
    const token = (await cookies()).get(ADMIN_COOKIE)?.value;
    if (token) {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: `${API_SESSION_COOKIE}=${token}` },
        body: "{}",
        signal: AbortSignal.timeout(5000),
      });
    }
  } catch {
    // La session expirera d'elle-même ; on supprime quand même le cookie local.
  }
  (await cookies()).delete({ name: ADMIN_COOKIE, path: base });
  redirect(base);
}

// ---------- Demandes ----------
const STATUTS = ["NOUVEAU", "EN_COURS", "TRAITE", "CLOS"];

export async function majDemande(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const id = Number(formData.get("id"));
  const statut = String(formData.get("statut") ?? "");
  const notes = String(formData.get("notes") ?? "").trim();
  if (!Number.isInteger(id) || id <= 0 || !STATUTS.includes(statut)) {
    return { status: "error", message: "Données invalides." };
  }
  if (notes.length > 5000) return { status: "error", message: "Notes trop longues (5 000 caractères maximum)." };

  const res = await adminFetch(`/demandes/${id}`, { method: "PATCH", body: { statut, notes: notes || null } });
  if (res.status === 401) redirect(base);
  if (!res.ok) return { status: "error", message: "Enregistrement impossible." };

  revalidatePath(`${base}/demandes`, "layout");
  return { status: "ok", message: "Modifications enregistrées." };
}

export async function supprimerDemande(formData: FormData) {
  const base = adminBase();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const res = await adminFetch(`/demandes/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  redirect(`${base}/demandes`);
}

// ---------- Mot de passe oublié ----------
async function appelAuth(path: string, body: unknown): Promise<Response | null> {
  const forwarded = (await headers()).get("x-forwarded-for");
  try {
    return await fetch(`${API_URL}/api/auth${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(forwarded ? { "X-Forwarded-For": forwarded } : {}) },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return null;
  }
}

export async function demanderLien(_prev: FormState, formData: FormData): Promise<FormState> {
  adminBase();
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return { status: "error", message: "Saisissez votre adresse e-mail." };

  const res = await appelAuth("/forgot", { email });
  if (!res) return { status: "error", message: "Serveur injoignable. Réessayez dans un instant.", email };
  if (res.status === 429) return { status: "error", message: "Trop de demandes. Réessayez dans 15 minutes.", email };
  if (res.status === 400) return { status: "error", message: "Adresse e-mail invalide.", email };
  if (!res.ok) return { status: "error", message: "Envoi impossible pour le moment.", email };
  // Même message que le compte existe ou non : on ne révèle pas quelles adresses sont inscrites.
  return {
    status: "ok",
    message: "Si un compte correspond à cette adresse, un lien de réinitialisation vient d'être envoyé. Il est valable 30 minutes.",
  };
}

export async function nouveauMotDePasse(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (password.length < 8) return { status: "error", message: "Le mot de passe doit faire au moins 8 caractères." };
  if (password.length > 200) return { status: "error", message: "Le mot de passe est trop long." };
  if (password !== confirmation) return { status: "error", message: "Les deux mots de passe ne correspondent pas." };

  const res = await appelAuth("/reset", { token, password });
  if (!res) return { status: "error", message: "Serveur injoignable. Réessayez dans un instant." };
  if (res.status === 429) return { status: "error", message: "Trop de tentatives. Réessayez dans 15 minutes." };
  if (!res.ok) return { status: "error", message: "Ce lien n'est plus valable. Demandez-en un nouveau." };
  redirect(`${base}?reinitialise=1`);
}
