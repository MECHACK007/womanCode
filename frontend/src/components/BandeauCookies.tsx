"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { enregistrerChoix, surOuverture, useConsentement } from "@/lib/consentement";

// Bandeau de choix sur les services tiers. Refuser est aussi simple qu'accepter.
// Le site n'utilise ni cookie de publicité ni mesure d'audience : seul le chargement
// des vidéos YouTube et Facebook dépend du choix.

export default function BandeauCookies() {
  const { pret, choix } = useConsentement();
  const [reouvert, setReouvert] = useState(false);
  const [detail, setDetail] = useState(false);
  const [medias, setMedias] = useState(false);
  const titre = useId();
  const zone = useRef<HTMLDivElement>(null);
  const choixRef = useRef(choix);
  useEffect(() => {
    choixRef.current = choix;
  });

  // Lien « Gérer mes cookies » : rouvre le bandeau avec le choix actuel.
  useEffect(
    () =>
      surOuverture(() => {
        setMedias(choixRef.current?.medias ?? false);
        setDetail(true);
        setReouvert(true);
      }),
    [],
  );

  const visible = pret && (!choix || reouvert);

  // Le focus va sur le bandeau quand on le rouvre volontairement.
  useEffect(() => {
    if (reouvert) zone.current?.focus();
  }, [reouvert]);

  const decider = (m: boolean) => {
    enregistrerChoix(m);
    setReouvert(false);
    setDetail(false);
  };

  if (!visible) return null;

  const bouton = "rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <div
      ref={zone}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titre}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "Escape" && choix) decider(choix.medias); // fermer sans rien changer
      }}
      className="fixed inset-x-3 bottom-3 z-[60] outline-none sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[min(33rem,calc(100vw-2.5rem))] motion-safe:animate-[wc-bandeau_.5s_cubic-bezier(.2,.9,.3,1.1)]"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-5 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:p-6">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative flex items-start gap-4">
          <span aria-hidden="true" className="gradient-brand grid size-11 shrink-0 place-items-center rounded-2xl shadow-lg shadow-brand/30">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.5A9 9 0 1 1 11.5 3a4 4 0 0 0 4.5 4.5 4 4 0 0 0 5 5Z" />
              <path d="M8.5 11.5h.01M12 16h.01M15.5 13h.01M9 15.5h.01" strokeWidth="2.4" />
            </svg>
          </span>
          <div className="min-w-0">
            <h2 id={titre} className="font-display text-lg font-bold">Vos choix sur les cookies</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/75">
              Ce site ne vous suit pas : ni publicité, ni mesure d&apos;audience. Seules les <strong className="text-white">vidéos YouTube et Facebook</strong> peuvent déposer
              leurs cookies, et uniquement si vous l&apos;autorisez.{" "}
              <Link href="/confidentialite#cookies" className="font-semibold text-brand-light underline underline-offset-2 hover:text-white">En savoir plus</Link>
            </p>
          </div>
        </div>

        {detail && (
          <div className="relative mt-4 space-y-2.5">
            <div className="flex items-start justify-between gap-4 rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
              <div>
                <p className="text-sm font-semibold">Fonctionnement du site</p>
                <p className="text-xs text-white/60">Aucun cookie : la navigation reste toujours disponible.</p>
              </div>
              <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/70">Toujours actif</span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10 transition hover:bg-white/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-light">
              <div>
                <p className="text-sm font-semibold">Vidéos externes</p>
                <p className="text-xs text-white/60">Lire les vidéos YouTube et Facebook sans quitter le site.</p>
              </div>
              <span className="relative mt-0.5 shrink-0">
                <input type="checkbox" role="switch" checked={medias} onChange={(e) => setMedias(e.target.checked)} className="peer sr-only" />
                <span className="block h-6 w-11 rounded-full bg-white/20 transition peer-checked:bg-brand" />
                <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
              </span>
            </label>
          </div>
        )}

        <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
          {detail ? (
            <>
              <button type="button" onClick={() => decider(medias)} className={`${bouton} gradient-brand text-white shadow-lg shadow-brand/30 hover:shadow-xl`}>
                Enregistrer mes choix
              </button>
              <button type="button" onClick={() => setDetail(false)} className={`${bouton} text-white/70 hover:text-white`}>Retour</button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => decider(true)} className={`${bouton} gradient-brand text-white shadow-lg shadow-brand/30 hover:shadow-xl`}>
                Tout accepter
              </button>
              <button type="button" onClick={() => decider(false)} className={`${bouton} bg-white/10 text-white ring-1 ring-white/20 hover:bg-white hover:text-ink`}>
                Tout refuser
              </button>
              <button type="button" onClick={() => { setMedias(choix?.medias ?? false); setDetail(true); }} className={`${bouton} text-white/70 underline-offset-4 hover:text-white hover:underline`}>
                Personnaliser
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
