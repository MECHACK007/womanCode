"use client";

import { useActionState, useEffect, useState } from "react";
import { changerMotDePasse, type FormState } from "../../actions";
import { Texte } from "../contenus/champs";
import { Icone, boutonSombre } from "../ui";

const initial: FormState = { status: "idle", message: "" };

// Indication de robustesse : longueur et variété des caractères. Le serveur reste seul juge (8 minimum).
function force(m: string) {
  if (!m) return 0;
  let p = m.length >= 8 ? 1 : 0;
  if (m.length >= 12) p++;
  if (/[a-z]/.test(m) && /[A-Z]/.test(m)) p++;
  if (/\d/.test(m) && /[^A-Za-z0-9]/.test(m)) p++;
  return Math.max(1, p);
}
const NIVEAUX = [
  { l: "Trop court", c: "bg-red-500", t: "text-red-700" },
  { l: "Faible", c: "bg-orange-500", t: "text-orange-700" },
  { l: "Correct", c: "bg-amber-400", t: "text-amber-700" },
  { l: "Bon", c: "bg-lime-500", t: "text-lime-700" },
  { l: "Excellent", c: "bg-emerald-500", t: "text-emerald-700" },
];

export default function MotDePasseForm() {
  const [state, action, pending] = useActionState(changerMotDePasse, initial);
  const [nouveau, setNouveau] = useState("");
  // Le formulaire est vidé après envoi : la jauge repart de zéro.
  useEffect(() => setNouveau(""), [state]);
  const f = nouveau.length < 8 ? (nouveau ? 0 : -1) : force(nouveau);
  const n = f >= 0 ? NIVEAUX[f] : null;

  return (
    <form action={action} className="space-y-5">
      <Texte id="actuel" name="actuel" type="password" label="Mot de passe actuel" required autoComplete="current-password" maxLength={200} />
      <div>
        <Texte id="nouveau" name="nouveau" type="password" label="Nouveau mot de passe" required minLength={8} autoComplete="new-password" maxLength={200}
          aide="8 caractères minimum" onChange={(e) => setNouveau(e.target.value)} />
        <div className="mt-2 flex items-center gap-3" aria-live="polite">
          <div className="grid flex-1 grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className={`h-1.5 rounded-full transition-colors duration-300 ${n && f >= i ? n.c : f === 0 && i === 1 ? NIVEAUX[0].c : "bg-slate-200"}`} />
            ))}
          </div>
          <span className={`w-20 text-right text-xs font-semibold ${n ? n.t : "text-muted"}`}>{n?.l ?? ""}</span>
        </div>
      </div>
      <Texte id="confirmation" name="confirmation" type="password" label="Confirmer le nouveau mot de passe" required minLength={8} autoComplete="new-password" maxLength={200} />
      {state.status !== "idle" && (
        <p role={state.status === "error" ? "alert" : "status"} className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium ${state.status === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>
          {state.status === "ok" && <Icone nom="coche" taille={16} trait={2.5} />}
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={boutonSombre}>
        <Icone nom="cle" taille={16} />
        {pending ? "Enregistrement…" : "Changer le mot de passe"}
      </button>
    </form>
  );
}
