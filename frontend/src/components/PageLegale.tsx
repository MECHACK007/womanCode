import Link from "next/link";
import { Fragment } from "react";
import BackButton from "@/components/BackButton";

// Modèle commun des pages légales (mentions légales, confidentialité, CGU) :
// héros sombre, sommaire collant, sections numérotées, liens vers les autres pages légales.

export const lienTexte = "font-semibold text-brand-dark underline decoration-brand/30 underline-offset-4 transition hover:decoration-brand";

export type SectionLegale = { id: string; titre: string; contenu: React.ReactNode };

const AUTRES = [
  { path: "/mentions-legales", label: "Mentions légales" },
  { path: "/confidentialite", label: "Confidentialité" },
  { path: "/cgu", label: "Conditions d'utilisation" },
] as const;

function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <Fragment key={`${w}-${k}`}>
          <span className="hero-reveal">
            <span className={className} style={{ "--i": start + k } as React.CSSProperties}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

// Liste à puces vertes.
export function Puces({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

// Ligne « libellé : valeur » ; non affichée si la valeur est vide.
export function Ligne({ label, children }: { label: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="grid gap-1 border-b border-black/5 py-3 last:border-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
      <dt className="text-sm font-semibold text-ink">{label}</dt>
      <dd className="text-ink/80">{children}</dd>
    </div>
  );
}

export default function PageLegale({
  surtitre, mots, motsAccent, intro, sections, miseAJour, courante,
}: {
  surtitre: string;
  /** Début du titre (blanc) et fin du titre (dégradé vert). */
  mots: string;
  motsAccent: string;
  intro: string;
  sections: SectionLegale[];
  miseAJour: string;
  /** Chemin de la page affichée (retiré de la liste « À lire aussi »). */
  courante: (typeof AUTRES)[number]["path"];
}) {
  const nbMots = mots.split(" ").length;
  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-40 pt-36 text-white md:pb-48 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto max-w-6xl">
          <BackButton href="/" light className="mb-8" />
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
            <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> {surtitre}
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <Words text={mots} />
            <Words text={motsAccent} start={nbMots} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.4s" } as React.CSSProperties}>{intro}</p>
        </div>
      </section>

      {/* ================= CONTENU ================= */}
      <div className="relative z-10 -mt-28 px-4 pb-24 md:-mt-32 md:pb-32">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="Sommaire" className="rounded-[1.75rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Sommaire</p>
            <ol className="mt-4 space-y-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-ink/75 transition hover:bg-brand/5 hover:text-brand-dark">
                    <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-soft text-xs font-bold text-muted transition group-hover:bg-brand group-hover:text-white">{i + 1}</span>
                    {s.titre}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-6">
            <article className="rounded-[2.25rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 sm:p-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-28 border-b border-black/5 py-9 first:pt-0 last:border-0 last:pb-0">
                  <h2 id={`${s.id}-t`} className="flex items-center gap-4 font-display text-2xl font-bold text-ink">
                    <span className="gradient-brand grid size-10 shrink-0 place-items-center rounded-xl text-base text-white shadow-md shadow-brand/25">{i + 1}</span>
                    {s.titre}
                  </h2>
                  <div className="mt-5 space-y-4 leading-relaxed text-ink/80">{s.contenu}</div>
                </section>
              ))}
              <p className="mt-9 border-t border-black/5 pt-6 text-sm text-muted">Dernière mise à jour : {miseAJour}.</p>
            </article>

            <nav aria-label="À lire aussi" className="flex flex-wrap items-center gap-3 rounded-[1.75rem] bg-white p-5 ring-1 ring-black/5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">À lire aussi</span>
              {AUTRES.filter((a) => a.path !== courante).map((a) => (
                <Link key={a.path} href={a.path} className="rounded-full bg-soft px-4 py-2 text-sm font-semibold text-ink ring-1 ring-black/5 transition hover:bg-brand hover:text-white hover:ring-transparent">
                  {a.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
