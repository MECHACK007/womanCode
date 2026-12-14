"use client";

import { useActionState, useState } from "react";
import { nouveauMotDePasse, type FormState } from "../actions";
import { Alerte, BoutonEnvoi, Champ } from "../AuthFields";

const initial: FormState = { status: "idle", message: "" };

// Indication de robustesse : longueur et variété des caractères.
function robustesse(mdp: string) {
  if (!mdp) return null;
  const variete = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(mdp)).length;
  if (mdp.length < 8) return { niveau: 1, label: "Trop court", couleur: "bg-red-500" };
  if (mdp.length >= 12 && variete >= 3) return { niveau: 4, label: "Excellent", couleur: "bg-brand" };
  if (variete >= 3) return { niveau: 3, label: "Bon", couleur: "bg-brand-light" };
  return { niveau: 2, label: "Moyen", couleur: "bg-amber-500" };
}

export default function ResetForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(nouveauMotDePasse, initial);
  const [mdp, setMdp] = useState("");
  const r = robustesse(mdp);

  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="token" value={token} />
      <div>
        <Champ
          id="password" name="password" type="password" label="Nouveau mot de passe" icone="password"
          required minLength={8} maxLength={200} autoComplete="new-password" autoFocus
          value={mdp} onChange={(e) => setMdp(e.target.value)}
        />
        {r && (
          <div className="mt-2 flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={`h-1.5 flex-1 rounded-full transition ${n <= r.niveau ? r.couleur : "bg-slate-200"}`} />
              ))}
            </div>
            <span className="w-20 text-right text-xs font-medium text-muted">{r.label}</span>
          </div>
        )}
      </div>
      <Champ
        id="confirmation" name="confirmation" type="password" label="Confirmer le mot de passe" icone="password"
        required minLength={8} maxLength={200} autoComplete="new-password"
      />
      {state.status === "error" && <Alerte type="error">{state.message}</Alerte>}
      <BoutonEnvoi pending={pending} enCours="Enregistrement…">Enregistrer le mot de passe</BoutonEnvoi>
    </form>
  );
}
