import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { nav, type NavItem } from "@/lib/site";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ItemIcon({ d, small = false }: { d: string; small?: boolean }) {
  return (
    <svg width={small ? 18 : 20} height={small ? 18 : 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Méga-menu (ordinateur) : ouvert au survol et au clavier (focus-within), 100 % CSS.
function DesktopDropdown({ item }: { item: NavItem & { children: NonNullable<NavItem["children"]> } }) {
  return (
    <div className="group relative">
      <Link
        href={item.path}
        className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-soft hover:text-brand group-hover:bg-soft group-hover:text-brand group-focus-within:bg-soft group-focus-within:text-brand"
      >
        {item.label}
        <Chevron className="transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>

      {/* pt-3 : zone de survol continue entre le lien et le panneau. */}
      <div className="invisible absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        {/* Petite flèche vers le lien */}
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

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="WomanCode, accueil" className="shrink-0">
          <Image src="/img/logo.png" alt="WomanCode" width={375} height={260} priority sizes="90px" className="h-16 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {nav.map((p) =>
            p.children ? (
              <DesktopDropdown key={p.label} item={{ ...p, children: p.children }} />
            ) : (
              <Link key={p.path} href={p.path} className="rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-soft hover:text-brand">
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
    </header>
  );
}
