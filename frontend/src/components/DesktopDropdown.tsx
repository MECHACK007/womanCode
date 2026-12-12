"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { NavItem, SubItem } from "@/lib/site";

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ItemIcon({ d, small = false }: { d: string; small?: boolean }) {
  return (
    <svg width={small ? 18 : 20} height={small ? 18 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Méga-menu (ordinateur) : ouvert au survol et au clavier (focus-within), en CSS.
// Le JavaScript sert seulement à le refermer après un clic sur un lien : sans lui,
// la souris toujours posée dessus et le focus resté sur le lien le garderaient ouvert.
// Il se rouvre dès que la souris ressort puis revient, ou que le clavier y revient.
export default function DesktopDropdown({ item }: { item: NavItem & { children: readonly SubItem[] } }) {
  const [closed, setClosed] = useState(false);

  const onClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setClosed(true);
      (document.activeElement as HTMLElement | null)?.blur();
    }
  };

  const open = closed
    ? ""
    : "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100";
  const active = closed
    ? ""
    : "group-hover:bg-soft group-hover:text-brand group-focus-within:bg-soft group-focus-within:text-brand";
  const rotate = closed ? "" : "group-hover:rotate-180 group-focus-within:rotate-180";

  return (
    <div
      className="group relative"
      onClick={onClick}
      onMouseLeave={() => setClosed(false)}
      // Revenir au clavier (Tab) rouvre le menu normalement.
      onFocus={() => setClosed(false)}
      onKeyDown={(e) => {
        // Échap referme le menu au clavier.
        if (e.key === "Escape") {
          setClosed(true);
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
    >
      <Link
        href={item.path}
        className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-soft hover:text-brand group-data-[hero=true]/header:text-white/90 group-data-[hero=true]/header:hover:bg-white/15 group-data-[hero=true]/header:hover:text-white group-data-[hero=true]/header:group-hover:bg-white/15 group-data-[hero=true]/header:group-hover:text-white group-data-[hero=true]/header:group-focus-within:bg-white/15 group-data-[hero=true]/header:group-focus-within:text-white ${active}`}
      >
        {item.label}
        <Chevron className={`transition duration-300 ${rotate}`} />
      </Link>

      {/* pt-3 : zone de survol continue entre le lien et le panneau. */}
      <div className={`invisible absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 ease-out ${open}`}>
        <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-white ring-1 ring-black/5" />
        <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-ink/10 ring-1 ring-black/5">
          <div className={`grid ${item.feature ? "grid-cols-[1fr_14rem]" : ""}`}>
            <ul className="grid grid-cols-2 gap-1 p-3">
              {item.children.map((s) => (
                <li key={s.path}>
                  <Link href={s.path} className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-soft focus-visible:bg-soft">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover/item:bg-brand group-hover/item:text-white">
                      <ItemIcon d={s.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug text-ink group-hover/item:text-brand">{s.label}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted">{s.desc}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {item.feature && (
              <Link href={item.feature.path} className="group/feat relative m-3 ml-0 block overflow-hidden rounded-2xl bg-ink">
                <Image src={item.feature.image} alt="" fill sizes="224px" className="object-cover opacity-70 transition duration-500 group-hover/feat:scale-105 group-hover/feat:opacity-60" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="block font-display text-lg font-bold leading-tight">{item.feature.title}</span>
                  <span className="mt-1 block text-xs text-white/80">{item.feature.text}</span>
                </span>
              </Link>
            )}
          </div>

          {item.overview && (
            <div className="flex items-center justify-between gap-4 border-t border-black/5 bg-soft px-6 py-4">
              <p className="text-sm text-muted">{item.overview.text}</p>
              <Link href={item.overview.path} className="gradient-brand inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">
                {item.overview.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
