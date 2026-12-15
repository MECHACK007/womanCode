import { config } from "../config.js";
import { prisma } from "../db.js";
import { escapeHtml, sendMail } from "../mailer.js";

// E-mails liés aux témoignages déposés depuis le site.
// Tout texte venant du visiteur est échappé avant d'entrer dans le HTML (OWASP A03).

type Depot = { id: number; nom: string; roleFr: string | null; temoignageFr: string; note: number; email: string };

const VERT = "#1f9d55";
const ENCRE = "#12261b";
const etoiles = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);
const site = () => config.FRONTEND_ORIGIN.replace(/\/$/, "");

const cadre = (contenu: string) => `<!doctype html><html lang="fr"><body style="margin:0;background:#f3f6f4;padding:32px 12px">
<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;color:${ENCRE};box-shadow:0 10px 40px rgba(18,38,27,.08)">
<div style="background:linear-gradient(135deg,${VERT},#7cc243);padding:22px 28px;color:#fff;font-weight:bold;font-size:18px;letter-spacing:.3px">WomanCode</div>
<div style="padding:28px">${contenu}</div>
</div></body></html>`;

const citation = (d: Pick<Depot, "nom" | "roleFr" | "temoignageFr" | "note">) => `
<div style="border-left:4px solid ${VERT};background:#f6faf7;border-radius:0 12px 12px 0;padding:18px 20px;margin:20px 0">
<div style="color:#f5a524;font-size:22px;letter-spacing:2px" aria-label="${d.note} sur 5">${etoiles(d.note)}</div>
<p style="font-size:16px;line-height:1.6;margin:10px 0 14px;white-space:pre-line">« ${escapeHtml(d.temoignageFr)} »</p>
<p style="margin:0;font-weight:bold">${escapeHtml(d.nom)}</p>
${d.roleFr ? `<p style="margin:2px 0 0;color:#5b6b62;font-size:14px">${escapeHtml(d.roleFr)}</p>` : ""}
</div>`;

const bouton = (href: string, texte: string) =>
  `<p style="margin:26px 0 8px"><a href="${escapeHtml(href)}" style="background:${VERT};color:#fff;padding:13px 24px;border-radius:10px;text-decoration:none;font-weight:bold;display:inline-block">${texte}</a></p>`;

// Destinataires de l'alerte : NOTIF_EMAIL, sinon tous les administrateurs actifs.
async function destinataires() {
  if (config.NOTIF_EMAIL) return [config.NOTIF_EMAIL];
  const admins = await prisma.user.findMany({ where: { role: "ADMIN", actif: true }, select: { email: true } });
  return admins.map((a) => a.email);
}

/** Prévient l'équipe qu'un témoignage attend sa validation. */
export async function alerterNouveauTemoignage(d: Depot) {
  const a = await destinataires();
  if (a.length === 0) return;
  const lien = config.ADMIN_URL ? `${config.ADMIN_URL.replace(/\/$/, "")}/temoignages/${d.id}` : null;
  await sendMail({
    to: a.join(", "),
    subject: `Nouveau témoignage à valider : ${d.nom} (${d.note}/5)`,
    text: [
      "Un nouveau témoignage a été déposé sur le site. Il n'est pas encore publié.",
      "",
      `${etoiles(d.note)} (${d.note}/5)`,
      `« ${d.temoignageFr} »`,
      `${d.nom}${d.roleFr ? `, ${d.roleFr}` : ""}`,
      `E-mail : ${d.email}`,
      "",
      lien ? `Pour le publier ou le refuser : ${lien}` : "Rendez-vous dans l'espace d'administration, rubrique Témoignages.",
    ].join("\n"),
    html: cadre(`
<p style="margin:0 0 6px;color:${VERT};font-weight:bold;font-size:13px;text-transform:uppercase;letter-spacing:1.5px">Témoignage à valider</p>
<h1 style="margin:0;font-size:22px">${escapeHtml(d.nom)} a partagé son expérience</h1>
<p style="color:#5b6b62;line-height:1.5">Il n'est <strong>pas encore publié</strong> : il n'apparaîtra sur le site qu'après votre validation.</p>
${citation(d)}
<p style="color:#5b6b62;font-size:14px;margin:0">Contact : <a href="mailto:${escapeHtml(d.email)}" style="color:${VERT}">${escapeHtml(d.email)}</a></p>
${lien ? bouton(lien, "Examiner le témoignage") : `<p>Rendez-vous dans l'espace d'administration, rubrique <strong>Témoignages</strong>.</p>`}`),
  });
}

/** Remercie la personne : son témoignage est en ligne. */
export async function remercierPublication(d: Omit<Depot, "id">) {
  const lien = `${site()}/temoignages`;
  await sendMail({
    to: d.email,
    subject: "Votre témoignage est en ligne sur WomanCode",
    text: `Bonjour ${d.nom},\n\nMerci d'avoir partagé votre expérience : votre témoignage est maintenant publié sur le site de WomanCode.\n\n${lien}\n\nVotre parcours inspirera d'autres femmes à se lancer.\n\nL'équipe WomanCode`,
    html: cadre(`
<h1 style="margin:0;font-size:22px">Merci, ${escapeHtml(d.nom)} !</h1>
<p style="line-height:1.6">Votre témoignage est maintenant <strong>publié</strong> sur le site de WomanCode. Votre parcours inspirera d'autres femmes à se lancer.</p>
${citation(d)}
${bouton(lien, "Voir mon témoignage")}
<p style="color:#5b6b62;font-size:13px;margin-top:20px">L'équipe WomanCode</p>`),
  });
}
