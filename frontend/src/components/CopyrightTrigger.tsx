"use client";

import { ouvrirAdmin } from "@/app/acces";

// Bouton caché : un clic sur « © » ouvre la connexion à l'administration.
// Aucun indice visuel, le « © » garde l'apparence d'un simple caractère.
export default function CopyrightTrigger() {
  return (
    <button
      type="button"
      onClick={() => void ouvrirAdmin()}
      aria-label="©"
      className="cursor-text appearance-none border-0 bg-transparent p-0 text-inherit [font:inherit]"
    >
      ©
    </button>
  );
}
