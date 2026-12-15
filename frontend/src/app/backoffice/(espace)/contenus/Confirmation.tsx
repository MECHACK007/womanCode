"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import type { NomIcone } from "../navigation";
import { Icone } from "../ui";

// Fenêtre de confirmation de l'admin, à la place du confirm() du navigateur.
// Basée sur <dialog> : focus gardé dans la fenêtre, Échap pour annuler, fond assombri.

export type Question = {
  titre: string;
  message?: React.ReactNode;
  /** Texte du bouton de confirmation (« Supprimer », « Désactiver »…). */
  confirmer?: string;
  /** Action irréversible : bouton rouge et icône corbeille. */
  danger?: boolean;
  icone?: NomIcone;
};

type Demande = Question & { repondre: (ok: boolean) => void };

function Fenetre({ demande, onRepondre }: { demande: Demande | null; onRepondre: (ok: boolean) => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Ouvre / ferme la fenêtre native selon la demande en cours.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (demande && !d.open) d.showModal();
    if (!demande && d.open) d.close();
  }, [demande]);

  const danger = demande?.danger ?? false;
  const icone = demande?.icone ?? (danger ? "corbeille" : "bouclier");

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirmation-titre"
      // Échap : le navigateur fermerait seul la fenêtre ; on passe par notre réponse.
      onCancel={(e) => {
        e.preventDefault();
        onRepondre(false);
      }}
      // Clic sur le fond assombri (hors de la carte) : annuler.
      onClick={(e) => {
        if (e.target === e.currentTarget) onRepondre(false);
      }}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] overflow-visible rounded-3xl bg-transparent p-0 backdrop:bg-ink/55 backdrop:backdrop-blur-sm open:animate-[wc-modale_.2s_cubic-bezier(.2,.9,.3,1.2)]"
    >
      {demande && (
        <div className="rounded-3xl bg-white p-6 text-center shadow-2xl shadow-ink/30 ring-1 ring-black/5 sm:p-7">
          <span className={`mx-auto grid size-14 place-items-center rounded-2xl ring-8 ${danger ? "bg-red-50 text-red-600 ring-red-50/50" : "bg-brand/10 text-brand ring-brand/5"}`}>
            <Icone nom={icone} taille={26} />
          </span>
          <h2 id="confirmation-titre" className="mt-5 text-balance font-display text-xl font-bold text-ink">{demande.titre}</h2>
          {demande.message && <p className="mt-2 text-balance text-sm leading-relaxed text-muted">{demande.message}</p>}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <button
              type="button" autoFocus onClick={() => onRepondre(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-200"
            >
              Annuler
            </button>
            <button
              type="button" onClick={() => onRepondre(true)}
              className={`rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-px focus-visible:outline-none focus-visible:ring-4 ${danger ? "bg-red-600 shadow-red-600/25 hover:bg-red-700 focus-visible:ring-red-200" : "gradient-brand shadow-brand/25 focus-visible:ring-brand/25"}`}
            >
              {demande.confirmer ?? "Confirmer"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** demander(question) renvoie une promesse : true si l'on confirme. Placer {fenetre} dans le rendu. */
export function useConfirmation() {
  const [demande, setDemande] = useState<Demande | null>(null);
  // Question en cours, lue au moment de répondre (pas d'effet de bord dans setState).
  const enCours = useRef<Demande | null>(null);

  const demander = useCallback(
    (q: Question) =>
      new Promise<boolean>((repondre) => {
        enCours.current?.repondre(false); // une seule question à la fois
        enCours.current = { ...q, repondre };
        setDemande(enCours.current);
      }),
    [],
  );
  const repondre = useCallback((ok: boolean) => {
    const d = enCours.current;
    enCours.current = null;
    setDemande(null);
    d?.repondre(ok);
  }, []);

  // Composant retiré (changement de page) pendant une question : la réponse est « non ».
  useEffect(() => () => enCours.current?.repondre(false), []);

  return { demander, fenetre: <Fenetre demande={demande} onRepondre={repondre} /> };
}

/**
 * Formulaire d'une action serveur, envoyé seulement après confirmation.
 * Sans question : envoi direct. Pendant l'envoi, le formulaire porte data-envoi (pour griser le bouton).
 */
export function FormConfirme({
  action, question, children, className,
}: {
  action: (data: FormData) => Promise<void>;
  question?: Question;
  children: React.ReactNode;
  className?: string;
}) {
  const { demander, fenetre } = useConfirmation();
  const [envoi, demarrer] = useTransition();

  return (
    <form
      action={action}
      data-envoi={envoi || undefined}
      aria-busy={envoi}
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (question && !(await demander(question))) return;
        demarrer(() => action(data));
      }}
      className={`group/envoi ${className ?? ""}`}
    >
      {children}
      {fenetre}
    </form>
  );
}
