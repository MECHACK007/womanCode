import nodemailer from "nodemailer";
import { config } from "./config.js";

type Mail = { to: string; subject: string; text: string; html: string };

const transport = config.SMTP_HOST
  ? nodemailer.createTransport({
      host: config.SMTP_HOST,
      port: config.SMTP_PORT,
      secure: config.SMTP_PORT === 465, // TLS direct sur 465, STARTTLS sinon
      auth: config.SMTP_USER ? { user: config.SMTP_USER, pass: config.SMTP_PASS } : undefined,
    })
  : null;

// Envoie un e-mail. Sans SMTP : en développement il est affiché dans la console,
// en production l'envoi échoue (une erreur claire vaut mieux qu'un lien perdu).
export async function sendMail(mail: Mail) {
  if (!transport) {
    if (config.isProd) throw new Error("SMTP non configuré : impossible d'envoyer l'e-mail");
    console.info(`\n[e-mail de développement] À : ${mail.to}\nObjet : ${mail.subject}\n\n${mail.text}\n`);
    return;
  }
  await transport.sendMail({ from: config.MAIL_FROM ?? config.SMTP_USER, ...mail });
}

// Échappe le texte inséré dans un e-mail HTML (anti-injection, OWASP A03).
export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
