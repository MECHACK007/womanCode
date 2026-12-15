"use client";

import { useActionState } from "react";
import { STATUTS_DEMANDE, type StatutDemande } from "@/lib/admin/labels";
import { majDemande, type FormState } from "../../../actions";
import { Icone } from "../../ui";

const initial: FormState = { status: "idle", message: "" };
const PUCES: Record<StatutDemande, string> = { NOUVEAU: "bg-amber-500", EN_COURS: "bg-sky-500", TRAITE: "bg-emerald-500", CLOS: "bg-slate-400" };

export default function DemandeForm({ id, statut, notes }: { id: number; statut: StatutDemande; notes: string }) {
  const [state, action, pending] = useActionState(majDemande, initial);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={id} />
      <fieldset>
        <legend className="text-sm font-semibold text-ink">Statut</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(Object.keys(STATUTS_DEMANDE) as StatutDemande[]).map((v) => (
            <label key={v} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-ink transition hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.04] has-[:checked]:ring-4 has-[:checked]:ring-brand/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20">
              <input type="radio" name="statut" value={v} defaultChecked={statut === v} className="sr-only" />
              <span className={`size-2 rounded-full ${PUCES[v]}`} />
              {STATUTS_DEMANDE[v].label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="notes" className="text-sm font-semibold text-ink">Notes internes</label>
        <textarea
          id="notes" name="notes" defaultValue={notes} rows={6} maxLength={5000}
          placeholder="Visible uniquement par l'équipe : appel passé, rendez-vous fixé…"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm leading-relaxed outline-none transition placeholder:text-muted/60 hover:border-slate-300 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
        />
      </div>
      {state.status !== "idle" && (
        <p role="status" className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium ${state.status === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>
          {state.status === "ok" && <Icone nom="coche" taille={16} trait={2.5} />}
          {state.message}
        </p>
      )}
      <button
        type="submit" disabled={pending}
        className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-px hover:shadow-xl disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? <><span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Enregistrement…</> : <><Icone nom="coche" taille={16} trait={2.5} />Enregistrer le suivi</>}
      </button>
    </form>
  );
}
