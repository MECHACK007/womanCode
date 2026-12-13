"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Bloc vidéo qui s'agrandit au défilement : la section reste figée à l'écran (sticky),
// le cadre passe d'une carte arrondie au plein écran, puis reste affiché le temps
// de quelques défilements avant que la page continue.
// La progression (0 → 1) est écrite dans la variable CSS --p ; tout le reste est en CSS.
export default function ScrollVideo({
  videoId,
  poster,
  posterAlt,
  title,
}: {
  /** Identifiant YouTube ; vide tant que la vidéo n'est pas disponible. */
  videoId: string;
  poster: string;
  posterAlt: string;
  title: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const course = el.offsetHeight - innerHeight;
      // L'agrandissement occupe les 60 % du parcours ; le reste laisse la vidéo en plein écran.
      const t = Math.min(1, Math.max(0, -r.top / (course * 0.6)));
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      el.style.setProperty("--p", eased.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} aria-label="WomanCode en vidéo" className="sv relative bg-soft">
      <div className="sv-stage">
        <div className="sv-frame relative overflow-hidden bg-ink shadow-2xl shadow-brand/20">
          {playing && videoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <>
              <Image src={poster} alt={posterAlt} fill sizes="100vw" className="sv-img object-cover" />
              <div aria-hidden="true" className="sv-shade absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

              {/* Habillage cinéma : bandes noires et repères, visibles en plein écran */}
              <div aria-hidden="true" className="sv-bar absolute inset-x-0 top-0 bg-black" />
              <div aria-hidden="true" className="sv-bar absolute inset-x-0 bottom-0 bg-black" />
              <div aria-hidden="true" className="sv-hud absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-ink/80 via-ink/40 to-transparent px-5 pb-12 pt-24 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white/85 md:px-10 md:pt-28">
                <span className="flex items-center gap-2.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-light" />
                  WomanCode · Le film
                </span>
                <span className="hidden sm:inline">Brazzaville · Congo</span>
              </div>

              {/* Bouton lecture */}
              <div className="absolute inset-0 grid place-items-center">
                {videoId ? (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Lire la vidéo : ${title}`}
                    className="sv-play group relative grid place-items-center"
                  >
                    <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand-light/40" />
                    <span className="gradient-brand relative grid h-full w-full place-items-center rounded-full text-white shadow-2xl transition group-hover:scale-110">
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                  </button>
                ) : (
                  <span className="sv-play relative grid place-items-center" aria-hidden="true">
                    <span className="absolute inset-0 animate-ping rounded-full bg-brand-light/30" />
                    <span className="gradient-brand relative grid h-full w-full place-items-center rounded-full text-white shadow-2xl">
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    </span>
                  </span>
                )}
              </div>

              {/* Légende, qui grandit avec le cadre */}
              <div className="sv-caption absolute inset-x-0 bottom-0 text-white">
                <p className="mb-3 flex flex-wrap items-center gap-3 whitespace-nowrap text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
                  <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" />
                  En vidéo
                  {!videoId && <span className="rounded-full bg-white/15 px-2.5 py-1 text-[0.65rem] tracking-[0.15em] text-white/90 backdrop-blur">Bientôt disponible</span>}
                </p>
                <p className="sv-title max-w-4xl font-display font-bold leading-[1.08] tracking-tight">{title}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
