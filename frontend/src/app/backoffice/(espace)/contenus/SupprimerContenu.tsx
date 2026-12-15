"use client";

import { supprimerContenu } from "../../actions";
import { Icone } from "../ui";
import { FormConfirme } from "./Confirmation";

export default function SupprimerContenu({ modele, id, quoi }: { modele: string; id: number; quoi: string }) {
  return (
    <FormConfirme
      action={supprimerContenu}
      question={{
        titre: `Supprimer ${quoi} ?`,
        message: "Ce contenu disparaîtra du site et ne pourra pas être récupéré. Pour le cacher sans le perdre, passez-le plutôt en « Brouillon ».",
        confirmer: "Supprimer",
        danger: true,
      }}
      className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-red-200 bg-white p-5"
    >
      <input type="hidden" name="modele" value={modele} />
      <input type="hidden" name="id" value={id} />
      <div className="flex items-center gap-4">
        <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-red-600"><Icone nom="corbeille" taille={18} /></span>
        <div>
          <h2 className="font-display font-semibold text-ink">Zone sensible</h2>
          <p className="text-sm text-muted">La suppression est définitive. Pour cacher sans perdre, passez en « Brouillon ».</p>
        </div>
      </div>
      <button type="submit" className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:border-red-600 hover:bg-red-600 hover:text-white group-data-[envoi]/envoi:pointer-events-none group-data-[envoi]/envoi:opacity-60">
        <Icone nom="corbeille" taille={15} />
        <span className="group-data-[envoi]/envoi:hidden">Supprimer</span>
        <span className="hidden group-data-[envoi]/envoi:inline">Suppression…</span>
      </button>
    </FormConfirme>
  );
}
