"use client";

import Etoiles from "@/components/Etoiles";
import { publierTemoignage, refuserTemoignage } from "../../actions";
import { FormConfirme } from "../contenus/Confirmation";
import { Icone } from "../ui";
import CopierContact from "@/components/CopierContact";

// Bandeau de modération d'un témoignage déposé depuis le site : publier ou refuser en un clic.
// Pour corriger une faute avant de publier : modifier le formulaire ci-dessous puis enregistrer en « Publié ».
export default function Moderation({
  id, nom, email, note, recu,
}: { id: number; nom: string; email: string | null; note: number | null; recu: string }) {
  const date = new Date(recu).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const bouton = "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition group-data-[envoi]/envoi:pointer-events-none group-data-[envoi]/envoi:opacity-60";

  return (
    <section aria-labelledby="moderation-titre"
      className="relative mb-8 overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white p-5 shadow-[0_8px_30px_-12px_rgba(217,119,6,0.25)] sm:p-6">
      <div aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-amber-200/30 blur-2xl" />
      <div className="relative flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-500/30">
            <Icone nom="horloge" taille={20} />
          </span>
          <div className="min-w-0">
            <h2 id="moderation-titre" className="font-display text-lg font-bold text-ink">Témoignage à valider</h2>
            <p className="mt-0.5 text-sm text-muted">
              Déposé depuis le site le {date}. Il n&apos;est <strong className="text-ink">pas visible</strong> sur le site tant que vous ne l&apos;avez pas publié.
            </p>
            <dl className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {note ? (
                <div className="flex items-center gap-2"><dt className="sr-only">Note</dt><dd><Etoiles note={note} taille={17} vide="text-slate-200" /></dd></div>
              ) : null}
              {email && (
                <div className="flex items-center gap-1.5">
                  <dt className="text-muted">Contact :</dt>
                  <dd><CopierContact valeur={email} quoi="l'adresse e-mail" clair className="font-medium text-brand-dark hover:underline">{email}</CopierContact></dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <FormConfirme
            action={refuserTemoignage}
            question={{
              titre: "Refuser ce témoignage ?",
              message: `Le témoignage de ${nom} sera supprimé. La personne n'est pas prévenue.`,
              confirmer: "Refuser et supprimer",
              danger: true,
            }}
          >
            <input type="hidden" name="id" value={id} />
            <button type="submit" className={`${bouton} border border-slate-200 bg-white text-ink hover:border-red-300 hover:text-red-700`}>
              <Icone nom="corbeille" taille={15} />
              <span className="group-data-[envoi]/envoi:hidden">Refuser</span>
              <span className="hidden group-data-[envoi]/envoi:inline">Suppression…</span>
            </button>
          </FormConfirme>
          <FormConfirme
            action={publierTemoignage}
            question={{
              titre: "Publier ce témoignage ?",
              message: email
                ? `Il apparaîtra tout de suite sur le site, et ${nom} recevra un e-mail de remerciement.`
                : "Il apparaîtra tout de suite sur le site.",
              confirmer: "Publier",
              icone: "coche",
            }}
          >
            <input type="hidden" name="id" value={id} />
            <button type="submit" className={`${bouton} gradient-brand text-white shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/30`}>
              <Icone nom="coche" taille={15} trait={2.6} />
              <span className="group-data-[envoi]/envoi:hidden">Publier sur le site</span>
              <span className="hidden group-data-[envoi]/envoi:inline">Publication…</span>
            </button>
          </FormConfirme>
        </div>
      </div>
      <p className="relative mt-4 border-t border-amber-200/60 pt-3 text-xs text-muted">
        Une faute à corriger ? Modifiez le texte ci-dessous, choisissez « Publié », puis « Enregistrer ».
      </p>
    </section>
  );
}
