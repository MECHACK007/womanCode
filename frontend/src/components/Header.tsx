import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { pages } from "@/lib/site";

export default function Header() {
  const links = pages.slice(1);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="WomanCode, accueil" className="shrink-0">
          <Image src="/img/logo.png" alt="WomanCode" width={375} height={260} priority sizes="90px" className="h-16 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden gap-7 lg:flex">
          {links.map((p) => (
            <Link key={p.path} href={p.path} className="text-sm font-medium text-ink/80 transition hover:text-brand">
              {p.label}
            </Link>
          ))}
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
              className="absolute right-0 top-14 w-64 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5"
            >
              {links.map((p) => (
                <Link key={p.path} href={p.path} className="block rounded-lg px-4 py-3 font-medium text-ink/85 hover:bg-soft hover:text-brand">
                  {p.label}
                </Link>
              ))}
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
