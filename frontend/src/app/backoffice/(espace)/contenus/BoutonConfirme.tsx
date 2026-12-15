"use client";

import { FormConfirme, type Question } from "./Confirmation";

// Petit formulaire d'une action serveur, avec fenêtre de confirmation avant envoi.
export default function BoutonConfirme({
  action, champs, question, children, className, titre,
}: {
  action: (data: FormData) => Promise<void>;
  champs: Record<string, string | number>;
  question?: Question;
  children: React.ReactNode;
  className?: string;
  titre?: string;
}) {
  return (
    <FormConfirme action={action} question={question} className="inline">
      {Object.entries(champs).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button type="submit" title={titre} className={`${className ?? ""} group-data-[envoi]/envoi:pointer-events-none group-data-[envoi]/envoi:opacity-50`}>
        {children}
      </button>
    </FormConfirme>
  );
}
