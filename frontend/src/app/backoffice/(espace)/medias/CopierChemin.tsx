"use client";

import { useState } from "react";
import { Icone } from "../ui";

export default function CopierChemin({ chemin }: { chemin: string }) {
  const [copie, setCopie] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(chemin);
        setCopie(true);
        setTimeout(() => setCopie(false), 1500);
      }}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${copie ? "bg-emerald-50 text-emerald-700" : "text-brand hover:bg-brand/10"}`}
    >
      <Icone nom={copie ? "coche" : "journal"} taille={14} trait={copie ? 3 : 2} />
      {copie ? "Copié" : "Copier le chemin"}
    </button>
  );
}
