import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminBase, getAdminUser } from "@/lib/admin/api";
import AuthShell from "./AuthShell";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Connexion" };

export default async function ConnexionPage({ searchParams }: { searchParams: Promise<{ reinitialise?: string }> }) {
  const base = adminBase();
  if (await getAdminUser()) redirect(`${base}/tableau-de-bord`);
  const { reinitialise } = await searchParams;

  return (
    <AuthShell title="Connexion" intro="Connectez-vous à l'espace d'administration WomanCode.">
      <LoginForm
        base={base}
        notice={reinitialise === "1" ? "Mot de passe modifié. Vous pouvez vous connecter." : undefined}
      />
    </AuthShell>
  );
}
