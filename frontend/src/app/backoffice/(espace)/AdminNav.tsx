"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { deconnexion } from "../actions";
import { GROUPES, cheminRelatif, lienActif } from "./navigation";
import { Avatar, Icone } from "./ui";

/** `attente` : nombre d'éléments à traiter par lien du menu (ex. { "/temoignages": 2 }). */
type Props = { base: string; admin: boolean; nom: string; role: string; attente?: Record<string, number> };

function Menu({ base, admin, relatif, attente = {} }: { base: string; admin: boolean; relatif: string; attente?: Record<string, number> }) {
  return (
    <nav aria-label="Administration" className="flex-1 space-y-5 overflow-y-auto px-4 pb-4 [scrollbar-width:thin]">
      {GROUPES.map((g) => (
        <div key={g.titre}>
          <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/30">{g.titre}</p>
          <ul className="space-y-0.5">
            {g.liens.filter((l) => admin || !l.admin).map((l) => {
              const actif = relatif === l.path || relatif.startsWith(`${l.path}/`);
              return (
                <li key={l.path}>
                  <Link
                    href={`${base}${l.path}`}
                    aria-current={actif ? "page" : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-[14px] font-medium transition ${
                      actif
                        ? "bg-gradient-to-r from-brand/35 via-brand/15 to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                        : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {actif && <span className="absolute -left-4 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-brand-light to-brand shadow-[0_0_12px_rgba(124,194,67,0.8)]" />}
                    <span className={`grid size-7 place-items-center rounded-lg transition ${
                      actif ? "bg-gradient-to-br from-brand to-brand-light text-white shadow-lg shadow-brand/40" : "bg-white/[0.04] text-white/55 group-hover:text-brand-light"
                    }`}>
                      <Icone nom={l.icone} taille={15} />
                    </span>
                    {l.label}
                    {(attente[l.path] ?? 0) > 0 && (
                      <span className="ml-auto grid min-w-5 place-items-center rounded-full bg-amber-400 px-1.5 text-[11px] font-bold tabular-nums text-ink shadow-[0_0_12px_rgba(251,191,36,0.55)]"
                        title={`${attente[l.path]} à valider`}>
                        {attente[l.path]}
                        <span className="sr-only"> à valider</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Lateral({ base, admin, nom, role, relatif, attente }: Props & { relatif: string }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-ink text-white">
      {/* Halo et trame : profondeur discrète derrière le menu */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_45%_at_0%_0%,rgba(124,194,67,0.22),transparent_70%),radial-gradient(70%_40%_at_100%_100%,rgba(31,157,85,0.25),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent_35%)]" />

      <div className="relative flex items-center justify-between gap-3 px-6 pb-5 pt-6">
        <Link href={`${base}/tableau-de-bord`} className="flex items-center gap-3">
          <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} sizes="80px" className="h-10 w-auto drop-shadow-[0_4px_16px_rgba(124,194,67,0.35)]" priority />
        </Link>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-light">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-brand-light opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-brand-light" />
          </span>
          Back-office
        </p>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <Menu base={base} admin={admin} relatif={relatif} attente={attente} />
      </div>

      <div className="relative border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noopener" className="mb-3 flex items-center justify-between rounded-xl border lg:hidden border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-white/80 transition hover:border-brand-light/40 hover:text-white">
          Voir le site
          <Icone nom="externe" taille={15} className="text-brand-light" />
        </a>
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-2.5 ring-1 ring-inset ring-white/10">
          <Avatar nom={nom} taille="md" className="ring-ink" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{nom}</p>
            <p className="text-xs text-white/50">{role === "ADMIN" ? "Administrateur" : "Éditeur"}</p>
          </div>
          <form action={deconnexion}>
            <button type="submit" title="Se déconnecter" className="grid size-9 place-items-center rounded-lg text-white/60 transition hover:bg-red-500/15 hover:text-red-300">
              <Icone nom="sortie" taille={17} />
              <span className="sr-only">Se déconnecter</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function AdminNav(props: Props) {
  // Selon le rendu, usePathname peut renvoyer le chemin public ou le chemin interne réécrit.
  const pathname = usePathname();
  const relatif = cheminRelatif(pathname, props.base);
  const actif = lienActif(relatif);
  const [ouvert, setOuvert] = useState(false);

  // Le tiroir mobile se ferme à chaque changement de page.
  const [cheminVu, setCheminVu] = useState(pathname);
  if (cheminVu !== pathname) {
    setCheminVu(pathname);
    setOuvert(false);
  }
  useEffect(() => {
    if (!ouvert) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [ouvert]);

  // Dernier segment : « nouveau » ou un identifiant → sous-page d'une rubrique.
  const suite = actif ? relatif.slice(actif.lien.path.length).split("/").filter(Boolean)[0] : undefined;
  const sousPage = suite === "nouveau" ? "Nouveau" : suite ? (actif?.lien.path === "/demandes" ? "Détail" : "Modifier") : null;

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-72">
        <Lateral {...props} relatif={relatif} />
      </aside>

      {/* Tiroir mobile */}
      <div className={`fixed inset-0 z-50 lg:hidden ${ouvert ? "" : "pointer-events-none"}`} inert={!ouvert}>
        <div onClick={() => setOuvert(false)} className={`absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 ${ouvert ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-y-0 left-0 w-[19rem] max-w-[85vw] shadow-2xl transition-transform duration-300 ease-out ${ouvert ? "translate-x-0" : "-translate-x-full"}`}>
          <Lateral {...props} relatif={relatif} />
        </div>
      </div>

      <div className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl lg:ml-72">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-10">
          <button type="button" onClick={() => setOuvert(true)} className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-ink lg:hidden" aria-label="Ouvrir le menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
          <nav aria-label="Fil d'Ariane" className="min-w-0 flex-1">
            <ol className="flex items-center gap-2 text-sm">
              <li className="hidden text-muted sm:block">{actif?.groupe ?? "Administration"}</li>
              {actif && (
                <>
                  <li aria-hidden="true" className="hidden text-slate-300 sm:block">/</li>
                  <li className="truncate">
                    {sousPage ? (
                      <Link href={`${props.base}${actif.lien.path}`} className="text-muted transition hover:text-ink">{actif.lien.label}</Link>
                    ) : (
                      <span className="font-semibold text-ink">{actif.lien.label}</span>
                    )}
                  </li>
                  {sousPage && (
                    <>
                      <li aria-hidden="true" className="text-slate-300">/</li>
                      <li className="font-semibold text-ink">{sousPage}</li>
                    </>
                  )}
                </>
              )}
            </ol>
          </nav>
          <a href="/" target="_blank" rel="noopener" className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-ink shadow-sm transition hover:border-brand/40 hover:text-brand sm:inline-flex">
            <Icone nom="oeil" taille={16} />
            Voir le site
          </a>
          <Link href={`${props.base}/compte`} title="Mon compte" className="rounded-full transition hover:scale-105">
            <Avatar nom={props.nom} taille="sm" />
          </Link>
        </div>
      </div>
    </>
  );
}
