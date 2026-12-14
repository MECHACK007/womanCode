"use client";

import Link from "next/link";
import { useActionState } from "react";
import { connexion, type FormState } from "./actions";
import { Alerte, BoutonEnvoi, Champ } from "./AuthFields";

const initial: FormState = { status: "idle", message: "" };

export default function LoginForm({ base, notice }: { base: string; notice?: string }) {
  const [state, action, pending] = useActionState(connexion, initial);

  return (
    <form action={action} className="mt-8 space-y-5">
      {notice && state.status === "idle" && <Alerte type="ok">{notice}</Alerte>}
      <Champ id="email" name="email" type="email" label="Adresse e-mail" icone="email" required autoComplete="username" maxLength={190} placeholder="vous@womancode.cg" autoFocus defaultValue={state.email} key={state.email ?? ""} />
      <Champ
        id="password" name="password" type="password" label="Mot de passe" icone="password" required autoComplete="current-password" maxLength={200} placeholder="••••••••••••"
        aside={
          <Link href={`${base}/mot-de-passe-oublie`} className="text-sm font-medium text-brand hover:text-brand-dark hover:underline">
            Mot de passe oublié ?
          </Link>
        }
      />
      {state.status === "error" && <Alerte type="error">{state.message}</Alerte>}
      <BoutonEnvoi pending={pending} enCours="Connexion…">Se connecter</BoutonEnvoi>
    </form>
  );
}
