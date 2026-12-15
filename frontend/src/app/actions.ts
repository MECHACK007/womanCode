"use server";

import { headers } from "next/headers";

export type ContactState = { status: "idle" | "ok" | "error"; message: string };

// Mêmes valeurs que celles acceptées par l'API (backend/src/routes/forms.ts).
const DEMANDE_TYPES = ["contact", "candidature", "ambassadrice", "partenaire", "intervention", "don"] as const;
export type DemandeType = (typeof DEMANDE_TYPES)[number];

const API_URL = process.env.API_URL ?? "http://localhost:4000";

// Anti-robot invisible : à l'ouverture d'un formulaire, le navigateur demande un jeton signé et
// horodaté (voir backend/src/security/antirobot.ts). Le serveur le vérifie à l'envoi.
export async function obtenirJeton(): Promise<string> {
  try {
    const res = await fetch(`${API_URL}/api/public/jeton`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    if (!res.ok) return "";
    const { jeton } = (await res.json()) as { jeton?: string };
    return jeton ?? "";
  } catch {
    return "";
  }
}

// Message adapté quand l'API refuse un envoi pour une raison anti-robot ; sinon, le message par défaut.
async function messageRefus400(res: Response, defaut: string): Promise<string> {
  const corps = (await res.json().catch(() => null)) as { error?: string } | null;
  if (corps?.error === "trop-tot") return "Envoi trop rapide. Patientez quelques secondes, puis réessayez.";
  if (corps?.error === "jeton") return "Le formulaire a expiré. Cliquez de nouveau sur Envoyer pour réessayer.";
  return defaut;
}

// Envoi du formulaire de contact : exécuté côté serveur uniquement,
// l'URL de l'API n'est jamais exposée au navigateur.
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const nom = String(formData.get("nom") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const website = String(formData.get("website") ?? ""); // champ piège anti-robot
  const jeton = String(formData.get("jeton") ?? "");
  const rawType = String(formData.get("type") ?? "contact");
  const type: DemandeType = (DEMANDE_TYPES as readonly string[]).includes(rawType) ? (rawType as DemandeType) : "contact";

  if (!nom || !email || !message) {
    return { status: "error", message: "Merci de remplir le nom, l'e-mail et le message." };
  }

  // Transmet l'IP du visiteur pour que la limite d'envois s'applique par personne,
  // et non à tout le serveur Next.js.
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");

  try {
    const res = await fetch(`${API_URL}/api/public/demandes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(forwarded ? { "X-Forwarded-For": forwarded } : {}),
      },
      body: JSON.stringify({
        type,
        nom,
        email,
        ...(telephone ? { telephone } : {}),
        message,
        website,
        jeton,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) {
      return { status: "error", message: "Trop d'envois. Réessayez dans quelques minutes." };
    }
    if (res.status === 400) {
      return { status: "error", message: await messageRefus400(res, "Vérifiez vos informations (e-mail valide, message non vide).") };
    }
    if (!res.ok) throw new Error(String(res.status));
    return { status: "ok", message: "Merci ! Votre message a bien été envoyé. Nous vous répondrons rapidement." };
  } catch {
    return { status: "error", message: "Envoi impossible pour le moment. Écrivez-nous directement par e-mail." };
  }
}

// ---------- Intention de don (page /don/payer) ----------
const MODES_PAIEMENT = {
  mtn: "MTN Mobile Money",
  airtel: "Airtel Money",
  carte: "Carte bancaire",
  virement: "Virement bancaire",
} as const;
export type ModePaiement = keyof typeof MODES_PAIEMENT;

// Aucune donnée de carte n'est collectée : seule l'intention de don est transmise,
// l'équipe revient ensuite avec les modalités de paiement.
export async function sendDonation(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const montant = Math.round(Number(formData.get("montant")));
  const mode = String(formData.get("mode") ?? "") as ModePaiement;
  const nom = String(formData.get("nom") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();
  const numeroPaiement = String(formData.get("numero") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const website = String(formData.get("website") ?? "");
  const jeton = String(formData.get("jeton") ?? "");

  if (!(mode in MODES_PAIEMENT)) return { status: "error", message: "Choisissez un mode de paiement." };
  if (!Number.isFinite(montant) || montant < 500 || montant > 100_000_000) {
    return { status: "error", message: "Indiquez un montant valide (minimum 500 FCFA)." };
  }
  if (!nom || !email) return { status: "error", message: "Merci de remplir votre nom et votre e-mail." };

  const message = [
    `Intention de don : ${montant.toLocaleString("fr-FR")} FCFA`,
    `Mode de paiement souhaité : ${MODES_PAIEMENT[mode]}`,
    mode === "carte" ? "À FAIRE : envoyer au donateur un lien de paiement sécurisé (aucune donnée de carte n'a été saisie sur le site)." : null,
    numeroPaiement ? `Numéro Mobile Money : ${numeroPaiement}` : null,
    note ? `Message : ${note}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  try {
    const res = await fetch(`${API_URL}/api/public/demandes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(forwarded ? { "X-Forwarded-For": forwarded } : {}) },
      body: JSON.stringify({ type: "don", nom, email, ...(telephone ? { telephone } : {}), message, website, jeton }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) return { status: "error", message: "Trop d'envois. Réessayez dans quelques minutes." };
    if (res.status === 400) return { status: "error", message: await messageRefus400(res, "Vérifiez vos informations (e-mail valide).") };
    if (!res.ok) throw new Error(String(res.status));
    return { status: "ok", message: "Merci ! Votre intention de don est enregistrée. Nous vous contactons pour finaliser le paiement." };
  } catch {
    return { status: "error", message: "Envoi impossible pour le moment. Écrivez-nous directement par e-mail." };
  }
}

// ---------- Témoignage déposé par un visiteur ----------
// Il n'est jamais publié directement : l'équipe le relit puis le publie (ou non) depuis l'admin.
export type TemoignageState = ContactState & { champ?: "nom" | "email" | "temoignage" | "note" | "consentement" };

export async function deposerTemoignage(_prev: TemoignageState, formData: FormData): Promise<TemoignageState> {
  const nom = String(formData.get("nom") ?? "").trim();
  const roleFr = String(formData.get("roleFr") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const temoignageFr = String(formData.get("temoignage") ?? "").trim();
  const note = Number(formData.get("note"));
  const consentement = formData.get("consentement") === "on";
  const website = String(formData.get("website") ?? "");
  const jeton = String(formData.get("jeton") ?? "");

  if (!(note >= 1 && note <= 5)) return { status: "error", champ: "note", message: "Choisissez une note, de 1 à 5 étoiles." };
  if (nom.length < 2) return { status: "error", champ: "nom", message: "Indiquez votre nom." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: "error", champ: "email", message: "Indiquez une adresse e-mail valide." };
  if (temoignageFr.length < 30) return { status: "error", champ: "temoignage", message: "Votre témoignage doit faire au moins 30 caractères." };
  if (!consentement) return { status: "error", champ: "consentement", message: "Cochez la case d'accord pour que nous puissions le publier." };

  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  try {
    const res = await fetch(`${API_URL}/api/public/temoignages`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(forwarded ? { "X-Forwarded-For": forwarded } : {}) },
      body: JSON.stringify({ nom, ...(roleFr ? { roleFr } : {}), email, temoignageFr, note, consentement, website, jeton }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) return { status: "error", message: "Trop d'envois. Réessayez dans quelques minutes." };
    if (res.status === 400) return { status: "error", message: await messageRefus400(res, "Vérifiez vos informations (nom, e-mail, témoignage de 30 à 1 200 caractères).") };
    if (!res.ok) throw new Error(String(res.status));
    return { status: "ok", message: "Merci !" };
  } catch {
    return { status: "error", message: "Envoi impossible pour le moment. Réessayez un peu plus tard." };
  }
}
