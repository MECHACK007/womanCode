"use client";

import { enregistrerChoix, rouvrirBandeau, useConsentement } from "@/lib/consentement";
import { site } from "@/lib/site";

// Tant que la visiteuse n'a pas autorisé les vidéos externes, le lecteur (iframe YouTube / Facebook)
// n'est pas chargé : on affiche à la place une carte qui explique et propose d'autoriser.
// À placer dans un conteneur `relative` de la taille du lecteur.
export default function PorteMedias({
  fournisseur, lien, children,
}: {
  fournisseur: "YouTube" | "Facebook";
  /** Adresse de la vidéo chez le fournisseur : permet de la voir sans rien autoriser. */
  lien: string;
  children: React.ReactNode;
}) {
  const { pret, choix } = useConsentement();
  if (pret && choix?.medias) return <>{children}</>;

  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-ink p-5 text-center text-white sm:p-8">
      <div aria-hidden="true" className="absolute -left-20 -top-20 size-64 rounded-full bg-brand/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 -right-16 size-64 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="relative max-w-md">
        <span className="gradient-brand mx-auto grid size-14 place-items-center rounded-full shadow-xl shadow-brand/30">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
        </span>
        <p className="mt-4 font-display text-lg font-bold sm:text-xl">Cette vidéo est hébergée par {fournisseur}</p>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Pour la lire ici, {fournisseur} peut déposer des cookies sur votre appareil. Rien n&apos;est chargé tant que vous ne l&apos;avez pas autorisé.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => enregistrerChoix(true)}
            className="gradient-brand rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl">
            Autoriser et lire
          </button>
          <a href={lien} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-white/10 px-6 py-2.5 text-sm font-semibold ring-1 ring-white/20 transition hover:bg-white hover:text-ink">
            Voir sur {fournisseur}<span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
        {site.bandeauCookies && (
          <button type="button" onClick={rouvrirBandeau} className="mt-4 text-xs text-white/50 underline underline-offset-4 transition hover:text-white">
            Gérer mes cookies
          </button>
        )}
      </div>
    </div>
  );
}
