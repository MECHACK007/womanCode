"use client";

import { rouvrirBandeau } from "@/lib/consentement";
import { site } from "@/lib/site";

// Lien du pied de page : permet de changer d'avis à tout moment.
export default function GererCookies({ className = "" }: { className?: string }) {
  if (!site.bandeauCookies) return null;
  return (
    <button type="button" onClick={rouvrirBandeau} className={className}>
      Gérer mes cookies
    </button>
  );
}
