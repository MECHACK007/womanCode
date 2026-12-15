import Image from "next/image";
import Link from "next/link";
import DesktopDropdown, { Chevron, ItemIcon } from "@/components/DesktopDropdown";
import HeaderShell from "@/components/HeaderShell";
import MobileMenu from "@/components/MobileMenu";
import { getNav } from "@/lib/content";

export default async function Header() {
  // Menu à jour : la liste des programmes vient de l'admin.
  const nav = await getNav();
  return (
    <HeaderShell>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="WomanCode, accueil" className="shrink-0">
          {/* Logo couleur sur fond blanc ; texte blanc quand le header est posé sur le diaporama. */}
          <Image src="/img/logo.png" alt="WomanCode" width={375} height={260} sizes="90px" className="h-16 w-auto group-data-[hero=true]/header:hidden" />
          <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} loading="eager" sizes="90px" className="hidden h-16 w-auto group-data-[hero=true]/header:block" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {nav.map((p) =>
            p.children ? (
              <DesktopDropdown key={p.label} item={{ ...p, children: p.children }} />
            ) : (
              <Link key={p.path} href={p.path} className="rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-soft hover:text-brand group-data-[hero=true]/header:text-white/90 group-data-[hero=true]/header:hover:bg-white/10 group-data-[hero=true]/header:hover:text-white">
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
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full ring-1 ring-black/10 [&::-webkit-details-marker]:hidden group-data-[hero=true]/header:text-white group-data-[hero=true]/header:ring-white/40"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav
              aria-label="Navigation mobile"
              className="absolute right-0 top-14 max-h-[80vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-black/5"
            >
              {nav.map((p) =>
                p.children ? (
                  // Chaque rubrique est un accordéon.
                  <details key={p.label} className="group/acc border-b border-black/5 last:border-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 font-medium text-ink/85 hover:bg-soft [&::-webkit-details-marker]:hidden">
                      {p.label}
                      <Chevron className="text-muted transition group-open/acc:rotate-180 group-open/acc:text-brand" />
                    </summary>
                    <ul className="space-y-0.5 pb-3">
                      {p.children.map((s) => (
                        <li key={s.path}>
                          <Link href={s.path} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-soft">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                              <ItemIcon d={s.icon} small />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-ink">{s.label}</span>
                              <span className="block truncate text-xs text-muted">{s.desc}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      {p.overview && (
                        <li>
                          <Link href={p.overview.path} className="mx-3 mt-2 flex items-center justify-center gap-2 rounded-xl bg-soft px-4 py-2.5 text-sm font-semibold text-brand ring-1 ring-brand/15">
                            {p.overview.label} →
                          </Link>
                        </li>
                      )}
                    </ul>
                  </details>
                ) : (
                  <Link key={p.path} href={p.path} className="block rounded-xl border-b border-black/5 px-4 py-3 font-medium text-ink/85 last:border-0 hover:bg-soft hover:text-brand">
                    {p.label}
                  </Link>
                ),
              )}
              <Link href="/contact" className="gradient-brand mt-3 block rounded-full px-4 py-3 text-center font-semibold text-white">
                Nous rejoindre
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </HeaderShell>
  );
}
