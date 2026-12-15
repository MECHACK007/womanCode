"use client";

import { useActionState, useEffect, useState } from "react";
import { creerUtilisateur, type FormState } from "../../actions";
import { Texte } from "../contenus/champs";
import { Icone, boutonPrincipal } from "../ui";

const initial: FormState = { status: "idle", message: "" };

// Mot de passe provisoire lisible, à transmettre à la personne (elle le changera dans « Mon compte »).
const provisoire = () => {
  const c = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return "Wc-" + Array.from(crypto.getRandomValues(new Uint32Array(9)), (n) => c[n % c.length]).join("");
};

const ROLES = [
  { v: "EDITEUR", l: "Éditeur", d: "Contenus et demandes", i: "crayon" as const },
  { v: "ADMIN", l: "Administrateur", d: "Tout, comptes compris", i: "bouclier" as const },
];

export default function NouvelUtilisateur() {
  const [state, action, pending] = useActionState(creerUtilisateur, initial);
  const [mdp, setMdp] = useState("");
  // Compte créé : on efface le mot de passe provisoire de l'écran.
  useEffect(() => {
    if (state.status === "ok") setMdp("");
  }, [state]);

  return (
    <form action={action} className="space-y-5">
      <Texte id="fullname" name="fullname" label="Nom complet" required maxLength={120} placeholder="Prénom Nom" />
      <Texte id="email" name="email" type="email" label="E-mail" required maxLength={190} placeholder="nom@exemple.org" />
      <fieldset>
        <legend className="text-sm font-semibold text-ink">Rôle</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {ROLES.map((r) => (
            <label key={r.v} className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3 transition hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.04] has-[:checked]:ring-4 has-[:checked]:ring-brand/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20">
              <input type="radio" name="role" value={r.v} defaultChecked={r.v === "EDITEUR"} className="sr-only" />
              <Icone nom={r.i} taille={18} className="text-brand" />
              <span className="mt-2 block text-sm font-semibold text-ink">{r.l}</span>
              <span className="block text-xs text-muted">{r.d}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Texte id="password" name="password" label="Mot de passe provisoire" required minLength={8} maxLength={200}
              value={mdp} onChange={(e) => setMdp(e.target.value)} autoComplete="off" className="font-mono" />
          </div>
          <button type="button" onClick={() => setMdp(provisoire())} title="Générer un mot de passe"
            className="grid size-[46px] shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/[0.06] text-brand transition hover:bg-brand hover:text-white">
            <Icone nom="eclair" taille={18} />
            <span className="sr-only">Générer un mot de passe</span>
          </button>
        </div>
        <p className="mt-1.5 text-xs text-muted">À transmettre à la personne ; elle le changera dans « Mon compte ».</p>
      </div>
      {state.status !== "idle" && (
        <p role={state.status === "error" ? "alert" : "status"} className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium ${state.status === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>
          {state.status === "ok" && <Icone nom="coche" taille={16} trait={2.5} />}
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${boutonPrincipal} w-full`}>
        <Icone nom="plus" taille={16} trait={2.5} />
        {pending ? "Création…" : "Créer le compte"}
      </button>
    </form>
  );
}
