"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryPhoto = { image: string; titreFr: string | null };

const DEFAULT_ALT = "Moment de la communauté WomanCode";

const Zoom = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);
const Chev = ({ left = false }: { left?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={left ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

// Galerie interactive : mosaïque (bento sur l'accueil, colonnes sur la page Galerie)
// et visionneuse plein écran (flèches, clavier, glissement, vignettes).
export default function GalleryGrid({
  photos,
  variant = "masonry",
  moreHref,
  moreCount = 0,
}: {
  photos: GalleryPhoto[];
  variant?: "bento" | "masonry" | "mur";
  moreHref?: string;
  moreCount?: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const n = photos.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + n) % n)), [n]);
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go, close]);

  const openAt = (i: number, el: HTMLElement) => {
    lastFocus.current = el;
    setOpen(i);
  };

  const current = open !== null ? photos[open] : null;

  return (
    <>
      {variant === "bento" ? (
        <ul className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {photos.slice(0, 4).map((p, i) => {
            const span = i === 0 ? "col-span-2 row-span-2" : i === 1 ? "lg:col-span-2" : "";
            const last = i === 3 && moreHref;
            return (
              <li key={p.image + i} className={`reveal ${span}`}>
                {last ? (
                  <Link href={moreHref} className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] bg-ink">
                    <Image src={p.image} alt="" fill sizes="25vw" className="object-cover opacity-40 blur-[2px] transition duration-700 group-hover:scale-110" />
                    <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand-dark/80 to-ink/80 text-center text-white">
                      <span>
                        {moreCount > 0 && <span className="block font-display text-4xl font-extrabold">+{moreCount}</span>}
                        <span className="mt-1 block text-sm font-bold uppercase tracking-widest">Voir toutes les photos</span>
                      </span>
                    </span>
                  </Link>
                ) : (
                  <Tile p={p} onOpen={(el) => openAt(i, el)} fill />
                )}
              </li>
            );
          })}
        </ul>
      ) : variant === "mur" ? (
        <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {photos.map((p, i) => {
            // Motif de 6 photos = 12 cases : remplit exactement 2, 3 ou 4 colonnes, sans trou.
            const motif = ["col-span-2 row-span-2", "row-span-2", "row-span-2", "col-span-2", "", ""];
            const complet = i < n - (n % 6);
            const span = complet ? motif[i % 6] : "";
            return (
              <li key={p.image + i} className={`reveal ${span}`}>
                <Tile p={p} onOpen={(el) => openAt(i, el)} fill />
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          {photos.map((p, i) => (
            <li key={p.image + i} className="reveal break-inside-avoid">
              <Tile p={p} onOpen={(el) => openAt(i, el)} ratio={i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square"} />
            </li>
          ))}
        </ul>
      )}

      {current && open !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.titreFr ?? DEFAULT_ALT}
          className="fixed inset-0 z-[300] flex flex-col bg-ink/95 backdrop-blur-md"
          onClick={close}
          onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (startX.current === null) return;
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            startX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white" onClick={(e) => e.stopPropagation()}>
            <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold tabular-nums">{open + 1} / {n}</span>
            <button ref={closeRef} type="button" onClick={close} aria-label="Fermer" className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:bg-brand-light">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            <figure key={open} className="fade-up flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <Image src={current.image} alt={current.titreFr ?? DEFAULT_ALT} width={1600} height={1067} sizes="100vw" priority className="max-h-[68vh] w-auto rounded-2xl object-contain shadow-2xl shadow-black/50" />
              {current.titreFr && <figcaption className="mt-5 max-w-2xl text-center text-white/85">{current.titreFr}</figcaption>}
            </figure>
            {n > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Photo précédente" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition hover:bg-white md:left-6">
                  <Chev left />
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Photo suivante" className="gradient-brand absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-white shadow-lg transition hover:scale-105 md:right-6">
                  <Chev />
                </button>
              </>
            )}
          </div>

          {n > 1 && (
            <div className="hidden justify-center gap-2 overflow-x-auto px-5 py-4 sm:flex" onClick={(e) => e.stopPropagation()}>
              {photos.map((p, i) => (
                <button key={p.image + i} type="button" onClick={() => setOpen(i)} aria-label={`Voir la photo ${i + 1}`} aria-current={i === open}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-brand-light" : "opacity-50 hover:opacity-100"}`}>
                  <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>,
        document.body
      )}
    </>
  );
}

function Tile({ p, onOpen, fill = false, ratio = "" }: { p: GalleryPhoto; onOpen: (el: HTMLElement) => void; fill?: boolean; ratio?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      aria-label={`Agrandir : ${p.titreFr ?? DEFAULT_ALT}`}
      className={`group relative block w-full overflow-hidden rounded-[1.75rem] bg-brand/10 shadow-lg shadow-brand/10 outline-none focus-visible:ring-4 focus-visible:ring-brand ${fill ? "h-full" : ratio}`}
    >
      <Image src={p.image} alt={p.titreFr ?? DEFAULT_ALT} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      <span aria-hidden="true" className="gradient-brand absolute right-4 top-4 grid h-11 w-11 scale-50 place-items-center rounded-full text-white opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
        <Zoom />
      </span>
      {p.titreFr && (
        <span className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-left text-sm font-semibold text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {p.titreFr}
        </span>
      )}
    </button>
  );
}
