"use client";

import { useEffect, useState } from "react";

// Remplace les liens « mailto: » et « tel: » : un clic sur ces liens fait apparaître une fenêtre du navigateur
// (« Ouvrir Microsoft Edge ? », « Ouvrir l'application ? ») quand aucun logiciel de messagerie ou d'appel n'est configuré.
// Ici, un clic copie simplement l'adresse ou le numéro dans le presse-papiers, sans aucune fenêtre.
type Props = {
  /** Texte copié (adresse e-mail, numéro de téléphone). */
  valeur: string;
  children: React.ReactNode;
  className?: string;
  /** Ce qui est copié, pour les lecteurs d'écran : « l'adresse e-mail », « le numéro »… */
  quoi?: string;
  /** Affiche une petite icône « copier » à droite (cartes de coordonnées). */
  icone?: boolean;
  /** À utiliser sur un fond clair (pages blanches, administration). */
  clair?: boolean;
};

async function ecrireDansLePressePapiers(texte: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    // Contexte non sécurisé ou navigateur ancien : copie par un champ temporaire.
    try {
      const champ = document.createElement("textarea");
      champ.value = texte;
      champ.setAttribute("readonly", "");
      champ.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(champ);
      champ.select();
      const ok = document.execCommand("copy");
      champ.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function CopierContact({ valeur, children, className = "", quoi = "l'adresse", icone = false, clair = false }: Props) {
  const [etat, setEtat] = useState<"repos" | "copie" | "echec">("repos");

  // Le message « Copié » disparaît tout seul au bout de 2 secondes.
  useEffect(() => {
    if (etat === "repos") return;
    const minuteur = setTimeout(() => setEtat("repos"), 2200);
    return () => clearTimeout(minuteur);
  }, [etat]);

  async function copier() {
    setEtat((await ecrireDansLePressePapiers(valeur)) ? "copie" : "echec");
  }

  return (
    <button type="button" onClick={copier} title={`Copier ${quoi}`} aria-label={`Copier ${quoi} : ${valeur}`} className={`cursor-pointer text-left ${className}`}>
      {children}
      {etat === "copie" ? (
        <span aria-hidden="true" className={`ml-2 inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${clair ? "bg-brand/10 text-brand-dark" : "bg-brand-light/20 text-brand-light"}`}>
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
          Copié
        </span>
      ) : etat === "echec" ? (
        <span aria-hidden="true" className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${clair ? "bg-red-100 text-red-700" : "bg-red-500/20 text-red-300"}`}>Copie impossible</span>
      ) : (
        icone && (
          <span aria-hidden="true" className="ml-2 inline-flex shrink-0 text-white/40 transition group-hover:text-brand-light">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
          </span>
        )
      )}
      <span role="status" className="sr-only">{etat === "copie" ? "Copié dans le presse-papiers" : etat === "echec" ? "La copie a échoué" : ""}</span>
    </button>
  );
}
