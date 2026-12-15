"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Etoiles from "@/components/Etoiles";

type Item = { nom: string; roleFr: string | null; temoignageFr: string | null; image: string | null; note?: number | null };

const DELAY = 6500;

function Chevron({ left = false }: { left?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={left ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  );
}

// Carrousel de témoignages : défilement automatique, boutons précédent/suivant,
// points de navigation, glissement au doigt. Pause au survol/au focus et si l'animation est réduite.
export default function TemoignagesCarousel({ items }: { items: Item[] }) {
  const n = items.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tick, setTick] = useState(0); // relance la barre de progression
  const startX = useRef<number | null>(null);

  const go = useCallback(
    (to: number) => {
      setI(((to % n) + n) % n);
      setTick((t) => t + 1);
    },
    [n]
  );

  useEffect(() => {
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const id = setTimeout(() => go(i + 1), DELAY);
    return () => clearTimeout(id);
  }, [i, paused, reduced, n, tick, go]);

  if (n === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label="Témoignages"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(i - 1);
        if (e.key === "ArrowRight") go(i + 1);
      }}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        startX.current = null;
      }}
    >
      <div className="overflow-hidden rounded-[2rem]">
        <ul className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {items.map((t, k) => {
            const dark = k % 2 === 0;
            return (
              <li key={t.nom} className="w-full shrink-0" aria-hidden={k !== i} aria-roledescription="diapositive" aria-label={`${k + 1} sur ${n}`}>
                <figure className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 md:p-14 ${dark ? "bg-ink text-white" : "bg-soft ring-1 ring-black/5"}`}>
                  <span aria-hidden="true" className={`absolute -right-2 -top-12 font-display text-[16rem] leading-none ${dark ? "text-white/5" : "text-brand/10"}`}>&rdquo;</span>
                  {t.note ? <Etoiles note={t.note} taille={22} className="relative mb-6" vide={dark ? "text-white/15" : "text-black/10"} /> : null}
                  <blockquote className={`relative flex-1 text-xl leading-relaxed md:text-3xl md:leading-snug ${dark ? "text-white/95" : "text-ink/90"}`}>
                    &laquo;&nbsp;{t.temoignageFr}&nbsp;&raquo;
                  </blockquote>
                  <figcaption className="relative mt-10 flex items-center gap-4">
                    {t.image && <Image src={t.image} alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-brand-light" />}
                    <div>
                      <p className="text-lg font-semibold">{t.nom}</p>
                      {t.roleFr && <p className={`text-sm ${dark ? "text-brand-light" : "text-muted"}`}>{t.roleFr}</p>}
                    </div>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>

      {n > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choisir un témoignage">
            {items.map((t, k) => (
              <button
                key={t.nom}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Témoignage de ${t.nom}`}
                onClick={() => go(k)}
                className="relative h-2.5 overflow-hidden rounded-full bg-black/15 transition-all duration-500"
                style={{ width: k === i ? 56 : 10 }}
              >
                {k === i && (
                  <span
                    key={`${tick}-${paused}`}
                    className="gradient-brand absolute inset-y-0 left-0 rounded-full"
                    style={reduced || paused ? { width: "100%" } : { animation: `tc-fill ${DELAY}ms linear forwards` }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => go(i - 1)} aria-label="Témoignage précédent"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-md ring-1 ring-black/10 transition hover:bg-brand hover:text-white hover:ring-transparent">
              <Chevron left />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Témoignage suivant"
              className="gradient-brand grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-brand/30 transition hover:scale-105">
              <Chevron />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
