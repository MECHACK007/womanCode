import type { Metadata } from "next";
import Link from "next/link";
import { adminBase, lienReinitialisationValide } from "@/lib/admin/api";
import AuthShell from "../AuthShell";
import ResetForm from "./ResetForm";

export const metadata: Metadata = {
  title: "Nouveau mot de passe",
  // Le jeton est dans l'URL : il ne doit jamais partir vers un autre site.
  referrer: "no-referrer",
};

export default async function ReinitialiserPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const base = adminBase();
  const { token = "" } = await searchParams;

  if (!(await lienReinitialisationValide(token))) {
    return (
      <AuthShell title="Lien expiré" intro="Ce lien de réinitialisation n'est plus valable : il a déjà servi ou a dépassé 30 minutes.">
        <Link
          href={`${base}/mot-de-passe-oublie`}
          className="gradient-brand mt-8 flex w-full items-center justify-center rounded-xl py-3 font-semibold text-white shadow-lg shadow-brand/25 transition hover:shadow-xl"
        >
          Demander un nouveau lien
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Nouveau mot de passe" intro="Choisissez un mot de passe d'au moins 8 caractères. Vos autres sessions seront fermées.">
      <ResetForm token={token} />
    </AuthShell>
  );
}
