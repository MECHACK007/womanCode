import Link from "next/link";

// Petits composants partagés par les pages intérieures.

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${light ? "text-brand-light" : "text-brand"}`}>
      {children}
    </p>
  );
}

export function Arrow({ left = false }: { left?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={left ? "rotate-180" : ""}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function Icon({ d, size = 24 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

type Crumb = { label: string; href?: string };

// En-tête clair des pages intérieures : fil d'Ariane, sur-titre, titre (dernier mot en dégradé), intro.
export function PageHero({
  crumbs,
  eyebrow,
  title,
  highlight,
  intro,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-soft to-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-light/15 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-muted">
          <Link href="/" className="hover:text-brand">Accueil</Link>
          {crumbs.map((c, i) => (
            <span key={c.label}>
              <span className="mx-2" aria-hidden="true">/</span>
              {c.href ? (
                <Link href={c.href} className="hover:text-brand">{c.label}</Link>
              ) : (
                <span className={i === crumbs.length - 1 ? "text-ink" : ""}>{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] text-ink sm:text-5xl">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">{highlight}</span>
            </>
          )}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

// Bandeau vert d'appel à l'action en bas de page.
export function CtaBanner({
  title,
  text,
  href,
  cta,
  secondary,
}: {
  title: string;
  text: string;
  href: string;
  cta: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
      <div className="gradient-brand relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white md:px-14 md:py-20">
        <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
        <div aria-hidden="true" className="absolute -bottom-20 -right-10 -z-10 h-72 w-72 rounded-full bg-white/10" />
        <div className="reveal mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href={href} className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
              {cta} <Arrow />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white ring-2 ring-white/70 transition hover:bg-white/10">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Pastille avec initiales, quand une personne n'a pas encore de photo.
export function Initials({ name }: { name: string }) {
  const initials = name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  return (
    <div className="gradient-brand grid h-full w-full place-items-center font-display text-5xl font-bold text-white" aria-hidden="true">
      {initials}
    </div>
  );
}
