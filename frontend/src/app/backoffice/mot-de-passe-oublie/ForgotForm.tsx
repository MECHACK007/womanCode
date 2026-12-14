"use client";

import Link from "next/link";
import { useActionState } from "react";
import { demanderLien, type FormState } from "../actions";
import { Alerte, BoutonEnvoi, Champ } from "../AuthFields";

const initial: FormState = { status: "idle", message: "" };

export default function ForgotForm({ base }: { base: string }) {
  const [state, action, pending] = useActionState(demanderLien, initial);

  return (
    <div className="mt-8 space-y-5">
      {state.status === "ok" ? (
        <Alerte type="ok">{state.message}</Alerte>
      ) : (
        <form action={action} className="space-y-5">
          <Champ id="email" name="email" type="email" label="Adresse e-mail" icone="email" required autoComplete="username" maxLength={190} placeholder="vous@womancode.cg" autoFocus defaultValue={state.email} key={state.email ?? ""} />
          {state.status === "error" && <Alerte type="error">{state.message}</Alerte>}
          <BoutonEnvoi pending={pending} enCours="Envoi…">Envoyer le lien</BoutonEnvoi>
        </form>
      )}
      <Link href={base} className="flex items-center justify-center gap-2 text-sm font-medium text-muted transition hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5m6 6-6-6 6-6" />
        </svg>
        Retour à la connexion
      </Link>
    </div>
  );
}
