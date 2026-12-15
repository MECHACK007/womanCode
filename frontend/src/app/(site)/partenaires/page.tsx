import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import ContactForm from "@/components/ContactForm";
import { Arrow, Check, Icon } from "@/components/ui";
import { getPartenaires } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({ title: "Partenaires", description: "Institutions, entreprises et organisations qui soutiennent WomanCode. Devenez partenaire de l'inclusion numérique des femmes au Congo.", path: "/partenaires" });

const raisons = [
  { titre: "Un impact mesurable", texte: "2 500+ femmes formées et 5 000+ sensibilisées depuis 2019, dans plus de 10 localités du Congo.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
  { titre: "Des programmes éprouvés", texte: "Comme Elenge Mwasi Connekt, mené avec le PNUD et le Ministère de la Jeunesse : 1 000+ jeunes filles formées en deux ans.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Un réseau qui grandit", texte: "200+ ambassadrices, une présence dans six villes du Congo et de premières ambassadrices au Togo.", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" },
];

const formes = [
  "Financer une session de formation ou un programme",
  "Accueillir une étape du Nana Digital Tour",
  "Offrir du matériel informatique",
  "Proposer des stages et des emplois aux participantes",
  "Mettre à disposition des formatrices, formateurs ou mentors",
  "Co-organiser un événement ou une campagne",
];

const chiffres = [
  { valeur: "2 500+", label: "femmes formées" },
  { valeur: "5 000+", label: "sensibilisées" },
  { valeur: "10+", label: "localités" },
];

/** Gabarit commun à toutes les tuiles du mur de logos. */
const TUILE =
  "partner-tile group relative flex h-full flex-col items-center justify-center rounded-[1.5rem] bg-white p-4 py-6 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15 sm:aspect-[4/3] sm:rounded-[1.75rem] sm:p-5";

export default async function PartenairesPage() {
  const partenaires = await getPartenaires();

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink pb-24 pt-36 text-white md:pb-28 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <BackButton href="/ambassadrices" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />
            <p className="fade-up mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={{ "--d": "0.12s" } as React.CSSProperties}>
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Partenaires
            </p>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ "--d": "0.2s" } as React.CSSProperties}>
              Ils nous font <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">confiance.</span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.35s" } as React.CSSProperties}>
              Institutions, entreprises et organisations : ensemble, nous rapprochons les femmes et les jeunes filles des
              opportunités du numérique.
            </p>
            <div className="fade-up mt-9 flex flex-wrap gap-4" style={{ "--d": "0.5s" } as React.CSSProperties}>
              <a href="#devenir-partenaire" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
                Devenir partenaire <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </a>
              <a href="#logos" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
                Voir nos partenaires
              </a>
            </div>
          </div>

          {/* Carte vitrée : chiffres */}
          <div className="fade-up lg:col-span-5" style={{ "--d": "0.6s" } as React.CSSProperties}>
            <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-bold tracking-tight">{partenaires.length}</span>
                <span className="font-semibold text-white/80">partenaires engagés à nos côtés</span>
              </p>
              <ul className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                {chiffres.map((c) => (
                  <li key={c.label}>
                    <p className="font-display text-2xl font-bold text-brand-light">{c.valeur}</p>
                    <p className="mt-0.5 text-xs text-white/65">{c.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MUR DE LOGOS (en couleurs) ================= */}
      <section id="logos" aria-labelledby="logos-titre" className="relative z-10 -mt-12 scroll-mt-28 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="logos-titre" className="sr-only">Nos partenaires</h2>
          <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {partenaires.map((p) => {
              const tuile = (
                <>
                  <span className="grid h-16 w-full flex-1 place-items-center sm:h-24">
                    <Image src={p.image!} alt={p.nom} width={200} height={100} className="max-h-14 w-auto max-w-[80%] object-contain transition duration-500 group-hover:scale-110 sm:max-h-20 sm:max-w-[70%]" />
                  </span>
                  <span className="mt-3 flex h-8 items-center text-center text-[0.62rem] font-bold uppercase leading-tight tracking-[0.12em] text-muted transition group-hover:text-brand sm:mt-4 sm:text-[0.7rem] sm:tracking-[0.18em]">{p.nom}</span>
                </>
              );
              return (
                <li key={`${p.nom}-${p.image}`} className="reveal">
                  {p.lien ? (
                    <a href={p.lien} target="_blank" rel="noopener noreferrer" aria-label={`${p.nom} (nouvel onglet)`} className={TUILE}>{tuile}</a>
                  ) : (
                    <div className={TUILE}>{tuile}</div>
                  )}
                </li>
              );
            })}
            {/* Invitation à rejoindre le réseau : même gabarit que les logos */}
            <li className="reveal">
              <a href="#devenir-partenaire" className={`${TUILE} bg-gradient-to-br from-brand/[0.07] to-brand-light/[0.12]`}>
                <span className="grid h-16 w-full flex-1 place-items-center sm:h-24">
                  <span className="gradient-brand grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-90 group-hover:scale-110 sm:h-14 sm:w-14">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </span>
                <span className="mt-3 flex h-8 items-center text-center text-[0.62rem] font-bold uppercase leading-tight tracking-[0.12em] text-brand sm:mt-4 sm:text-[0.7rem] sm:tracking-[0.18em]">Devenir partenaire</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ================= POURQUOI NOUS REJOINDRE ================= */}
      <section aria-labelledby="pourquoi-titre" className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand">
                <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" /> Pourquoi nous rejoindre
              </p>
              <h2 id="pourquoi-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
                Un partenariat <span className="text-brand">à fort impact.</span>
              </h2>
            </div>
            <Link href="/impact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink ring-1 ring-black/10 transition hover:text-brand hover:ring-brand">
              Voir notre impact <Arrow />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {raisons.map((r, i) => (
              <article key={r.titre} className="partner-tile reveal group relative rounded-[1.75rem] bg-white p-8 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                <div className="flex items-center justify-between">
                  <span className="gradient-brand grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon d={r.icon} size={26} />
                  </span>
                  <span className="font-display text-sm font-bold text-ink/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{r.titre}</h3>
                <p className="mt-3 leading-relaxed text-muted">{r.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DEVENIR PARTENAIRE : panneau + formulaire ================= */}
      <section id="devenir-partenaire" aria-labelledby="devenir-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
        <div className="reveal grid overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.35)] ring-1 ring-black/5 lg:grid-cols-12">
          <div className="relative isolate overflow-hidden bg-ink p-8 text-white md:p-12 lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
              <span className="h-[3px] w-8 rounded-full bg-current" aria-hidden="true" /> Devenir partenaire
            </p>
            <h2 id="devenir-titre" className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Construisons <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">ensemble.</span>
            </h2>
            <p className="mt-5 text-lg text-white/70">
              Plusieurs façons de soutenir nos{" "}
              <Link href="/programmes" className="font-semibold text-brand-light underline-offset-4 hover:underline">programmes</Link>&nbsp;:
            </p>
            <ul className="mt-8 space-y-3">
              {formes.map((f) => (
                <li key={f} className="flex items-start gap-3 text-white/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-light/15 text-brand-light">
                    <Check />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 md:p-12 lg:col-span-7">
            <p className="font-display text-2xl font-bold text-ink">Proposez un partenariat</p>
            <p className="mt-2 text-muted">Présentez votre organisation : nous revenons vers vous rapidement.</p>
            <div className="mt-8">
              <ContactForm
                bare
                type="partenaire"
                placeholder="Présentez votre organisation et le partenariat envisagé."
                submitLabel="Proposer un partenariat"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
