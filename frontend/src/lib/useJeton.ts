"use client";

import { useEffect, useState } from "react";
import { obtenirJeton } from "@/app/actions";

// Jeton anti-robot du formulaire. Il est demandé à l'ouverture, puis renouvelé après chaque envoi
// (un jeton ne sert qu'une fois) : passer l'état de l'action en paramètre.
export function useJeton(apresEnvoi: unknown): string {
  const [jeton, setJeton] = useState("");
  useEffect(() => {
    let actif = true;
    void obtenirJeton().then((j) => { if (actif) setJeton(j); });
    return () => { actif = false; };
  }, [apresEnvoi]);
  return jeton;
}
