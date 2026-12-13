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
      bars.current.forEach((el, k) => {
        const i = k % n;
        if (!el) return;
        const p = i < indexRef.current ? 1 : i === indexRef.current ? Math.min(1, elapsed.current / DURATION) : 0;
        el.style.transform = `scaleX(${p})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, go, n]);

  const current = slides[index]!;
  const nextSlide = slides[(index + 1) % n]!;
  const ctrl =
    "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition hover:border-white hover:bg-white hover:text-ink";
  const pauseIcon = playing ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
  );
  const prevIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6 6-6-6 6-6" /></svg>;
  const nextIcon = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;

  // Barres de progression : une par photo, cliquables.
  const progress = (offset: number) => (
    <div className="flex flex-1 gap-1.5">
      {slides.map((s, i) => (
        <button
          key={s.src}
          type="button"
          onClick={() => go(i)}
          aria-label={`Afficher la photo ${i + 1} : ${s.tag}`}
          aria-current={i === index}
          className="group/bar relative h-6 flex-1"
        >
          <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 transition group-hover/bar:bg-white/40">
            <span
              ref={(el) => {
                bars.current[offset + i] = el;
              }}
              style={{ transform: "scaleX(0)" }}
              className="gradient-brand absolute inset-0 origin-left rounded-full"
            />
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="WomanCode en images"
      className="relative -mt-20 flex min-h-[max(720px,100svh)] flex-col overflow-hidden bg-ink text-white"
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
                <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" className="hero-img object-cover" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Voiles cinéma : lisibilité du texte, de l'en-tête et du bandeau de chiffres */}
      <div aria-hidden="true" className="absolute inset-0 z-[4] bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 z-[4] bg-gradient-to-t from-ink via-ink/25 to-ink/55" />
      <div aria-hidden="true" className="hero-grain absolute inset-0 z-[4]" />

      {/* ---------- Contenu : titre en bas à gauche, carte vitrée à droite ---------- */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-10 pt-32 md:pb-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">{children}</div>

          {/* Carte vitrée (grand écran) */}
          <div className="fade-up hidden w-[22rem] shrink-0 rounded-[1.75rem] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl lg:block" style={{ "--d": "1s" } as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <p key={`t${index}`} className="fade-up text-xs font-bold uppercase tracking-[0.25em] text-brand-light">{current.tag}</p>
              <p className="font-display text-sm font-semibold tabular-nums text-white/60" aria-hidden="true">
                <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
              </p>
            </div>
            <p key={`c${index}`} className="fade-up mt-2 min-h-[2.75rem] text-sm leading-snug text-white/90" style={{ "--d": "0.1s" } as React.CSSProperties} aria-live={playing ? "off" : "polite"}>
              {current.caption}
            </p>
            <div className="mt-3">{progress(0)}</div>
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
              <button type="button" onClick={() => go(index - 1, -1)} aria-label="Photo précédente" className={ctrl}>{prevIcon}</button>
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Mettre le diaporama en pause" : "Lancer le diaporama"} className={ctrl}>{pauseIcon}</button>
              {/* Aperçu de la photo suivante */}
              <button type="button" onClick={() => go(index + 1, 1)} aria-label={`Photo suivante : ${nextSlide.tag}`} className="group/next ml-auto flex items-center gap-3 rounded-2xl p-1 pr-2 text-left transition hover:bg-white/10">
                <span className="relative h-11 w-16 overflow-hidden rounded-xl ring-1 ring-white/20">
                  <Image src={nextSlide.src} alt="" fill sizes="64px" className="object-cover transition duration-500 group-hover/next:scale-110" />
                </span>
                <span className="text-xs leading-tight">
                  <span className="block text-white/55">Suivante</span>
                  <span className="block font-semibold">{nextSlide.tag}</span>
                </span>
                <span className="gradient-brand grid h-9 w-9 place-items-center rounded-full shadow-lg shadow-brand/30 transition group-hover/next:translate-x-0.5">{nextIcon}</span>
              </button>
            </div>
          </div>

          {/* Commandes compactes (mobile et tablette) */}
          <div className="flex items-center gap-3 lg:hidden">
            <p className="font-display text-sm font-semibold tabular-nums text-white/60" aria-hidden="true">
              <span className="text-lg text-white">{String(index + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </p>
            {progress(n)}
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Mettre le diaporama en pause" : "Lancer le diaporama"} className={ctrl}>{pauseIcon}</button>
            <button type="button" onClick={() => go(index + 1, 1)} aria-label="Photo suivante" className="gradient-brand grid h-10 w-10 shrink-0 place-items-center rounded-full shadow-lg shadow-brand/30">{nextIcon}</button>
          </div>
        </div>
      </div>

      {/* Indicateur « défiler » (grand écran) */}
      <a href="#a-propos" aria-label="Défiler vers la suite" className="absolute bottom-40 right-6 z-10 hidden flex-col items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/60 transition hover:text-white xl:flex">
        <span className="[writing-mode:vertical-rl]">Défiler</span>
        <span className="scroll-cue h-9 w-5 rounded-full border-2 border-white/40" />
      </a>

      {footer && <div className="relative z-10">{footer}</div>}
    </section>
  );
}
