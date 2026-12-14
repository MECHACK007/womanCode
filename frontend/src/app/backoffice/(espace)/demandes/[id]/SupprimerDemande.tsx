"use client";

import { supprimerDemande } from "../../../actions";

// Suppression définitive, réservée au rôle ADMIN (vérifié aussi par l'API).
export default function SupprimerDemande({ id }: { id: number }) {
  return (
    <form
      action={supprimerDemande}
      onSubmit={(e) => {
        if (!confirm("Supprimer définitivement cette demande ?")) e.preventDefault();
      }}
      className="rounded-xl border border-red-200 bg-red-50/50 p-6"
    >
      <input type="hidden" name="id" value={id} />
      <h2 className="font-semibold text-red-800">Zone sensible</h2>
      <p className="mt-1 text-sm text-red-800/70">La suppression est définitive.</p>
      <button type="submit" className="mt-4 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-600 hover:text-white">
        Supprimer la demande
      </button>
    </form>
  );
}
