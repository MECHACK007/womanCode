import type { Metadata } from "next";
import { adminBase } from "@/lib/admin/api";
import AuthShell from "../AuthShell";
import ForgotForm from "./ForgotForm";

export const metadata: Metadata = { title: "Mot de passe oublié" };

export default function MotDePasseOubliePage() {
  const base = adminBase();
  return (
    <AuthShell
      title="Mot de passe oublié"
      intro="Indiquez l'adresse e-mail de votre compte : nous vous enverrons un lien pour choisir un nouveau mot de passe."
    >
      <ForgotForm base={base} />
    </AuthShell>
  );
}
