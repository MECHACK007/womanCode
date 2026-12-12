"use server";

import { headers } from "next/headers";

export type ContactState = { status: "idle" | "ok" | "error"; message: string };

// Mêmes valeurs que celles acceptées par l'API (backend/src/routes/forms.ts).
const DEMANDE_TYPES = ["contact", "candidature", "ambassadrice", "partenaire", "intervention", "don"] as const;
export type DemandeType = (typeof DEMANDE_TYPES)[number];

const API_URL = process.env.API_URL ?? "http://localhost:4000";

// Envoi du formulaire de contact : exécuté côté serveur uniquement,
// l'URL de l'API n'est jamais exposée au navigateur.
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const nom = String(formData.get("nom") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const website = String(formData.get("website") ?? ""); // champ piège anti-robot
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
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) {
      return { status: "error", message: "Trop d'envois. Réessayez dans quelques minutes." };
    }
    if (res.status === 400) {
      return { status: "error", message: "Vérifiez vos informations (e-mail valide, message non vide)." };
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

  if (!(mode in MODES_PAIEMENT)) return { status: "error", message: "Choisissez un mode de paiement." };
  if (!Number.isFinite(montant) || montant < 500 || montant > 100_000_000) {
    return { status: "error", message: "Indiquez un montant valide (minimum 500 FCFA)." };
  }
  if (!nom || !email) return { status: "error", message: "Merci de remplir votre nom et votre e-mail." };

  const message = [
    `Intention de don : ${montant.toLocaleString("fr-FR")} FCFA`,
    `Mode de paiement souhaité : ${MODES_PAIEMENT[mode]}`,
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
      body: JSON.stringify({ type: "don", nom, email, ...(telephone ? { telephone } : {}), message, website }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) return { status: "error", message: "Trop d'envois. Réessayez dans quelques minutes." };
    if (res.status === 400) return { status: "error", message: "Vérifiez vos informations (e-mail valide)." };
    if (!res.ok) throw new Error(String(res.status));
    return { status: "ok", message: "Merci ! Votre intention de don est enregistrée. Nous vous contactons pour finaliser le paiement." };
  } catch {
    return { status: "error", message: "Envoi impossible pour le moment. Écrivez-nous directement par e-mail." };
  }
}
