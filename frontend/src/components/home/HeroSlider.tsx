"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; tag: string; caption: string };

const DURATION = 6500; // durée d'affichage d'une photo (ms)

// Héros plein écran : diaporama avec rideau aux couleurs de la marque, zoom lent (Ken Burns),
// barres de progression cliquables, flèches, glisser au doigt, clavier et bouton pause.
// Lecture automatique suspendue au survol, onglet masqué, écran de chargement affiché,
// et désactivée si l'utilisateur préfère réduire les animations.
export default function HeroSlider({
  slides,
  children,
  footer,
}: {
  slides: Slide[];
  children: React.ReactNode;
  /** Bandeau posé en bas du héros (chiffres clés). */
  footer?: React.ReactNode;
}) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [first, setFirst] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const indexRef = useRef(0);
  const elapsed = useRef(0);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerX = useRef<number | null>(null);

  const go = useCallback(
    (target: number, d?: 1 | -1) => {
      const next = (target + n) % n;
      if (next === indexRef.current) return;
      setDir(d ?? (next > indexRef.current ? 1 : -1));
      setPrev(indexRef.current);
      setFirst(false);
      indexRef.current = next;
      setIndex(next);
      elapsed.current = 0;
    },
    [n],
  );

  // Préférence « réduire les animations » : pas de lecture automatique.
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) setPlaying(false);
  }, []);

  // Horloge unique (requestAnimationFrame) : avance le temps écoulé et dessine les barres.
  const running = playing && !hovered;
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(t - last, 100);
      last = t;
      const ready = document.documentElement.hasAttribute("data-loaded") && document.visibilityState === "visible";
      if (running && ready) {
        elapsed.current += dt;
        if (elapsed.current >= DURATION) go(indexRef.current + 1, 1);
      }
      bars.current.forEach((el, i) => {
        if (!el) return;
        const p = i < indexRef.current ? 1 : i === indexRef.current ? Math.min(1, elapsed.current / DURATION) : 0;
        el.style.transform = `scaleX(${p})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, go]);

  const current = slides[index]!;

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="WomanCode en images"
      className="relative -mt-20 flex min-h-[max(660px,calc(100svh-7rem))] flex-col overflow-hidden bg-ink text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1, 1);
        if (e.key === "ArrowLeft") go(index - 1, -1);
      }}
      onPointerDown={(e) => (pointerX.current = e.clientX)}
      onPointerUp={(e) => {
        if (pointerX.current === null || e.pointerType === "mouse") return;
        const dx = e.clientX - pointerX.current;
        pointerX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      }}
    >
      {/* ---------- Photos ---------- */}
      <div className="absolute inset-0" data-dir={dir}>
        {slides.map((s, i) => {
          const state = i === index ? "active" : i === prev ? "prev" : "idle";
          return (
            <div
              key={s.src}
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${n} : ${s.tag}`}
              aria-hidden={i !== index}
              className={`hero-slide hero-slide--${state} ${first && i === 0 ? "is-first" : ""}`}
            >
              <div className="hero-curtain" aria-hidden="true" />
              <div className="hero-media">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="hero-img object-cover"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Voiles pour la lisibilité du texte et de l'en-tête */}
      <div aria-hidden="true" className="absolute inset-0 z-[4] bg-gradient-to-r from-ink/90 via-ink/55 to-ink/5" />
      <div aria-hidden="true" className="absolute inset-0 z-[4] bg-gradient-to-t from-ink via-ink/10 to-ink/50" />
      {/* Bulles reprises du logo */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[22%] z-[4] hidden lg:block">
        <span className="absolute h-24 w-24 rounded-full bg-brand-light/25 blur-2xl" />
        <span className="absolute left-28 top-10 h-4 w-4 rounded-full bg-brand-light/70" />
        <span className="absolute left-12 top-32 h-2.5 w-2.5 rounded-full bg-white/60" />
      </div>

      {/* ---------- Contenu ---------- */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pb-8 pt-28 [@media(max-height:820px)]:pb-5 [@media(max-height:820px)]:pt-24">
        {children}
      </div>

      {/* ---------- Légende + commandes ---------- */}
      <div className="relative z-10 pb-20 md:pb-24">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4">
          {/* Barres de progression : une par photo, cliquables */}
          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <p className="font-display text-sm font-semibold tabular-nums tracking-widest text-white/90" aria-hidden="true">
              <span className="text-2xl text-white">{String(index + 1).padStart(2, "0")}</span>
              <span className="mx-1.5 text-white/40">/</span>
              {String(n).padStart(2, "0")}
            </p>
            <div className="flex gap-1.5 sm:gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Afficher la photo ${i + 1} : ${s.tag}`}
                  aria-current={i === index}
                  className="group/bar relative h-8 w-6 sm:w-12"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition group-hover/bar:bg-white/45">
                    <span
                      ref={(el) => {
                        bars.current[i] = el;
                      }}
                      style={{ transform: "scaleX(0)" }}
                      className="gradient-brand absolute inset-0 origin-left rounded-full"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-end gap-2 sm:gap-3">
            {/* Légende de la photo, réanimée à chaque changement */}
            <div key={index} className="mr-2 hidden max-w-xs rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md lg:block" aria-live={playing ? "off" : "polite"}>
              <p className="fade-up text-xs font-semibold uppercase tracking-[0.2em] text-brand-light">{current.tag}</p>
              <p className="fade-up mt-1 text-sm leading-snug text-white/90" style={{ "--d": "0.12s" } as React.CSSProperties}>
                {current.caption}
              </p>
            </div>

            <button type="button" onClick={() => go(index - 1, -1)} aria-label="Photo précédente" className="grid h-10 w-10 place-items-center rounded-full sm:h-12 sm:w-12 border border-white/25 bg-white/5 backdrop-blur transition hover:border-white hover:bg-white hover:text-ink">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6 6-6-6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Mettre le diaporama en pause" : "Lancer le diaporama"} className="grid h-10 w-10 place-items-center rounded-full sm:h-12 sm:w-12 border border-white/25 bg-white/5 backdrop-blur transition hover:border-white hover:bg-white hover:text-ink">
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <button type="button" onClick={() => go(index + 1, 1)} aria-label="Photo suivante" className="gradient-brand grid h-10 w-10 place-items-center rounded-full sm:h-12 sm:w-12 text-white shadow-lg shadow-brand/30 transition hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>

      {footer && <div className="relative z-10">{footer}</div>}
    </section>
  );
}
