"use client";

import { supprimerDemande } from "../../../actions";
import { FormConfirme } from "../../contenus/Confirmation";
import { Icone } from "../../ui";

// Suppression définitive, réservée au rôle ADMIN (vérifié aussi par l'API).
export default function SupprimerDemande({ id }: { id: number }) {
  return (
    <FormConfirme
      action={supprimerDemande}
      question={{ titre: "Supprimer cette demande ?", message: "Elle sera effacée définitivement, avec ses notes internes.", confirmer: "Supprimer", danger: true }}
      className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-red-200 bg-white p-5"
    >
      <input type="hidden" name="id" value={id} />
      <div>
        <h2 className="font-display text-sm font-semibold text-ink">Zone sensible</h2>
        <p className="text-xs text-muted">Suppression définitive.</p>
      </div>
      <button type="submit" className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3.5 py-2 text-sm font-semibold text-red-700 transition hover:border-red-600 hover:bg-red-600 hover:text-white group-data-[envoi]/envoi:pointer-events-none group-data-[envoi]/envoi:opacity-60">
        <Icone nom="corbeille" taille={15} /> Supprimer
      </button>
    </FormConfirme>
  );
}
