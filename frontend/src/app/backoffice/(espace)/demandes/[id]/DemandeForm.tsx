"use client";

import { useActionState } from "react";
import { STATUTS_DEMANDE, type StatutDemande } from "@/lib/admin/labels";
import { majDemande, type FormState } from "../../../actions";

const initial: FormState = { status: "idle", message: "" };

export default function DemandeForm({ id, statut, notes }: { id: number; statut: StatutDemande; notes: string }) {
  const [state, action, pending] = useActionState(majDemande, initial);

  return (
    <form action={action} className="mt-3 space-y-4">
      <input type="hidden" name="id" value={id} />
      <div>
        <label htmlFor="statut" className="text-sm text-muted">Statut</label>
        <select
          id="statut" name="statut" defaultValue={statut}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        >
          {Object.entries(STATUTS_DEMANDE).map(([v, s]) => <option key={v} value={v}>{s.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="notes" className="text-sm text-muted">Notes internes</label>
        <textarea
          id="notes" name="notes" defaultValue={notes} rows={5} maxLength={5000}
          placeholder="Visible uniquement par l'équipe."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </div>
      {state.status !== "idle" && (
        <p role="status" className={`text-sm ${state.status === "ok" ? "text-brand" : "text-red-700"}`}>{state.message}</p>
      )}
      <button
        type="submit" disabled={pending}
        className="w-full rounded-lg bg-ink py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90 disabled:opacity-60"
      >
        {pending ? "Enregistrement…" : "Enregistrer"}
      </button>
    </form>
  );
}
