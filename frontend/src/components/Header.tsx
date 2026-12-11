import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { nav } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="WomanCode, accueil" className="shrink-0">
          <Image src="/img/logo.png" alt="WomanCode" width={375} height={260} priority sizes="90px" className="h-16 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden gap-7 lg:flex">
          {nav.map((p) =>
            p.children ? (
              <div key={p.label} className="group relative">
                <Link href={p.path} className="flex items-center gap-1 text-sm font-medium text-ink/80 transition hover:text-brand group-hover:text-brand group-focus-within:text-brand">
                  {p.label}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:rotate-180 group-focus-within:rotate-180">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                {/* pt-4 : zone de survol continue entre le lien et le menu. */}
                <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5">
                    {p.children.map((s) => (
                      <li key={s.path}>
                        <Link href={s.path} className="block rounded-lg px-4 py-2.5 text-sm font-medium text-ink/85 hover:bg-soft hover:text-brand">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={p.path} href={p.path} className="text-sm font-medium text-ink/80 transition hover:text-brand">
                {p.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="gradient-brand hidden rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 sm:inline-block"
          >
            Nous rejoindre
          </Link>

          {/* Menu mobile sans JavaScript : <details> natif, accessible au clavier. */}
          <MobileMenu>
            <summary
              aria-label="Ouvrir le menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full ring-1 ring-black/10 [&::-webkit-details-marker]:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav
              aria-label="Navigation mobile"
              className="absolute right-0 top-14 max-h-[75vh] w-64 overflow-y-auto rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5"
            >
              {nav.map((p) =>
                p.children ? (
                  <div key={p.label}>
                    <Link href={p.path} className="block rounded-lg px-4 py-3 font-medium text-ink/85 hover:bg-soft hover:text-brand">
                      {p.label}
                    </Link>
                    <ul className="ml-4 border-l border-brand/20 pl-2">
                      {p.children
                        .filter((s) => s.path !== p.path)
                        .map((s) => (
                          <li key={s.path}>
                            <Link href={s.path} className="block rounded-lg px-4 py-2 text-sm text-ink/75 hover:bg-soft hover:text-brand">
                              {s.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ) : (
                  <Link key={p.path} href={p.path} className="block rounded-lg px-4 py-3 font-medium text-ink/85 hover:bg-soft hover:text-brand">
                    {p.label}
                  </Link>
                ),
              )}
              <Link href="/contact" className="gradient-brand mt-2 block rounded-full px-4 py-3 text-center font-semibold text-white">
                Nous rejoindre
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
