import { z } from "zod";

// Validation stricte de l'environnement au démarrage (OWASP A05).
// Le serveur refuse de démarrer si une valeur critique manque.
const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.string().startsWith("mysql://"),
  FRONTEND_ORIGIN: z.string().url(),
  COOKIE_DOMAIN: z.string().optional().default(""),
  COOKIE_SECRET: z.string().min(32, "COOKIE_SECRET doit faire 32 caractères minimum"),
  // Adresse de l'espace d'admin (chemin secret inclus), pour le lien « mot de passe oublié ».
  // Fixée ici et jamais reçue du navigateur : un attaquant ne peut pas détourner le lien.
  ADMIN_URL: z.string().url().optional(),
  // Envoi d'e-mails (SMTP Hostinger par exemple). Sans SMTP_HOST, en développement,
  // les e-mails sont affichés dans la console au lieu d'être envoyés.
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(465),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  MAIL_FROM: z.string().optional(),
  // Destinataire des alertes (témoignage déposé…). Sans valeur : tous les administrateurs actifs.
  NOTIF_EMAIL: z.preprocess((v) => (v === "" ? undefined : v), z.string().email().optional()),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  // On n'affiche que les noms des variables fautives, jamais leurs valeurs.
  const fields = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
  console.error(`Configuration invalide : ${fields}`);
  process.exit(1);
}

export const config = {
  ...parsed.data,
  isProd: parsed.data.NODE_ENV === "production",
};
