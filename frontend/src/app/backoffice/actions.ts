"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { API_SESSION_COOKIE, API_URL, adminBase, adminFetch } from "@/lib/admin/api";
import { ADMIN_COOKIE } from "@/lib/admin/config";
import { MODULES } from "@/lib/admin/modules";
import { supprimerFichier } from "@/lib/admin/uploads";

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

// ---------- Contenus (actualités, programmes) ----------
// Liste blanche des champs envoyés à l'API pour chaque type de contenu.
const CHAMPS_CONTENU: Record<string, readonly string[]> = {
  actualites: ["slug", "titreFr", "extraitFr", "contenuFr", "image", "video", "photos", "datePub", "statut"],
  programmes: [
    "slug", "nomFr", "descriptionFr", "contenuFr", "listeTitreFr", "listeFr", "noteFr",
    "chiffreValeur", "chiffreLibelleFr", "chiffreDetailFr", "image", "lien", "position", "statut",
  ],
  // Témoignages, ambassadrices, bureau, partenaires, galerie : décrits dans lib/admin/modules.ts.
  ...Object.fromEntries(Object.values(MODULES).map((m) => [m.cle, [...m.champs.map((c) => c.name), "position", "statut"]])),
};
const estModele = (m: string) => Object.hasOwn(CHAMPS_CONTENU, m);

export async function enregistrerContenu(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const modele = String(formData.get("modele") ?? "");
  if (!estModele(modele)) return { status: "error", message: "Type de contenu inconnu." };
  const id = Number(formData.get("id") || 0);

  const body: Record<string, string | string[]> = {};
  for (const champ of CHAMPS_CONTENU[modele]) {
    // Champ « photos » : une liste (un champ caché par photo, dans l'ordre d'affichage).
    if (champ === "photos") {
      body[champ] = formData.getAll(champ).map(String).filter(Boolean);
      continue;
    }
    // Les retours à la ligne Windows sont normalisés pour un affichage cohérent.
    body[champ] = String(formData.get(champ) ?? "").replace(/\r\n/g, "\n");
  }

  const res = await adminFetch(id ? `/${modele}/${id}` : `/${modele}`, { method: id ? "PUT" : "POST", body });
  if (res.status === 401) redirect(base);
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null;
    const message = res.status === 400 || res.status === 409 ? err?.error : null;
    return { status: "error", message: message ?? "Enregistrement impossible." };
  }

  // Le site public est servi par la même application : on le rafraîchit tout de suite.
  revalidatePath("/", "layout");
  redirect(`${base}/${modele}?enregistre=1`);
}

export async function supprimerContenu(formData: FormData) {
  const base = adminBase();
  const modele = String(formData.get("modele") ?? "");
  const id = Number(formData.get("id"));
  if (!estModele(modele) || !Number.isInteger(id) || id <= 0) return;
  const res = await adminFetch(`/${modele}/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  revalidatePath("/", "layout");
  redirect(`${base}/${modele}?supprime=1`);
}

// ---------- Témoignages déposés depuis le site : modération ----------
const idValide = (formData: FormData) => {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) && id > 0 ? id : null;
};

// Publie le témoignage ; l'API remercie la personne par e-mail.
export async function publierTemoignage(formData: FormData) {
  const base = adminBase();
  const id = idValide(formData);
  if (!id) return;
  const res = await adminFetch(`/temoignages/${id}/publier`, { method: "POST" });
  if (res.status === 401) redirect(base);
  revalidatePath("/", "layout");
  redirect(`${base}/temoignages?${res.ok ? "publie=1" : "attente=1"}`);
}

// Refuser = supprimer : un témoignage non retenu n'a pas à être conservé.
export async function refuserTemoignage(formData: FormData) {
  const base = adminBase();
  const id = idValide(formData);
  if (!id) return;
  const res = await adminFetch(`/temoignages/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  revalidatePath("/", "layout");
  redirect(`${base}/temoignages?refuse=1`);
}

// ---------- Médias ----------
export async function supprimerMedia(formData: FormData) {
  const base = adminBase();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const res = await adminFetch(`/medias/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  if (res.ok) {
    const { chemin } = (await res.json()) as { chemin: string };
    await supprimerFichier(chemin);
  }
  revalidatePath(`${base}/medias`);
}

// ---------- Newsletter ----------
export async function supprimerAbonne(formData: FormData) {
  const base = adminBase();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const res = await adminFetch(`/newsletter/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  revalidatePath(`${base}/newsletter`);
}

// ---------- Utilisateurs (ADMIN) ----------
async function erreurApi(res: Response, defaut: string) {
  const err = (await res.json().catch(() => null)) as { error?: string } | null;
  return res.status === 400 || res.status === 403 || res.status === 409 ? (err?.error ?? defaut) : defaut;
}

export async function creerUtilisateur(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const body = {
    fullname: String(formData.get("fullname") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    role: String(formData.get("role") ?? "EDITEUR"),
    password: String(formData.get("password") ?? ""),
  };
  const res = await adminFetch("/utilisateurs", { method: "POST", body });
  if (res.status === 401) redirect(base);
  if (!res.ok) return { status: "error", message: await erreurApi(res, "Création impossible.") };
  revalidatePath(`${base}/utilisateurs`);
  return { status: "ok", message: `Compte créé pour ${body.email}. Transmettez-lui son mot de passe provisoire.` };
}

export async function modifierUtilisateur(formData: FormData) {
  const base = adminBase();
  const id = Number(formData.get("id"));
  const champ = String(formData.get("champ") ?? "");
  const valeur = String(formData.get("valeur") ?? "");
  if (!Number.isInteger(id) || id <= 0) return;
  const body =
    champ === "role" && (valeur === "ADMIN" || valeur === "EDITEUR") ? { role: valeur }
    : champ === "actif" ? { actif: valeur === "1" }
    : null;
  if (!body) return;
  const res = await adminFetch(`/utilisateurs/${id}`, { method: "PATCH", body });
  if (res.status === 401) redirect(base);
  revalidatePath(`${base}/utilisateurs`);
}

export async function supprimerUtilisateur(formData: FormData) {
  const base = adminBase();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const res = await adminFetch(`/utilisateurs/${id}`, { method: "DELETE" });
  if (res.status === 401) redirect(base);
  revalidatePath(`${base}/utilisateurs`);
}

// ---------- Mon compte ----------
export async function changerMotDePasse(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  const actuel = String(formData.get("actuel") ?? "");
  const nouveau = String(formData.get("nouveau") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");
  if (nouveau.length < 8) return { status: "error", message: "Le nouveau mot de passe doit faire au moins 8 caractères." };
  if (nouveau !== confirmation) return { status: "error", message: "Les deux mots de passe ne correspondent pas." };
  const res = await adminFetch("/compte/mot-de-passe", { method: "POST", body: { actuel, nouveau } });
  if (res.status === 401) redirect(base);
  if (res.status === 429) return { status: "error", message: "Trop de tentatives. Réessayez dans 15 minutes." };
  if (!res.ok) return { status: "error", message: await erreurApi(res, "Modification impossible.") };
  return { status: "ok", message: "Mot de passe modifié. Vos autres appareils ont été déconnectés." };
}
