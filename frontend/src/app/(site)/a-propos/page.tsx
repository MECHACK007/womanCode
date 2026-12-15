import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { Arrow, Icon, Initials } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { getProgrammes } from "@/lib/content";
import { impactDepuis2019, intro } from "@/lib/programmes";
import { site } from "@/lib/site";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "À propos", description: "Fondée en 2019 à Brazzaville, WomanCode promeut le leadership féminin, l'inclusion numérique et l'autonomisation économique des femmes et des jeunes filles grâce aux technologies.", path: "/a-propos" });

// ---------- Données de la page ----------

const verbes = ["former", "inspirer", "connecter", "transformer"];

// Colonnes de photos qui défilent dans le héros.
const colonnes = [
  ["/assets/img/community/classe.jpg", "/assets/img/schedule/03.jpg", "/assets/img/venue/02.jpg", "/assets/img/community/pratique.jpg"],
  ["/assets/img/hero/slider-1.jpg", "/assets/img/schedule/01.jpg", "/assets/img/community/formation.jpg", "/assets/img/blog/03.jpg"],
  ["/assets/img/schedule/02.jpg", "/assets/img/venue/01.jpg", "/assets/img/hero/slider-2.jpg", "/assets/img/venue/03.jpg"],
];

const piliers = [
  { titre: "Former", texte: "Des compétences numériques concrètes : marketing digital, IA, graphisme, leadership, entrepreneuriat.", image: "/assets/img/community/classe.jpg", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Inspirer", texte: "Des modèles de réussite féminine et un réseau d'ambassadrices engagées.", image: "/assets/img/hero/slider-1.jpg", icon: "M12 3v2m6.4.6-1.4 1.4M21 12h-2M5 12H3m3.6-5L5.2 5.6M9 18h6m-5 3h4M12 7a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" },
  { titre: "Connecter", texte: "Un pont entre les femmes, les entreprises, les institutions et les opportunités.", image: "/assets/img/schedule/01.jpg", icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2" },
  { titre: "Transformer", texte: "Un impact durable sur l'autonomie économique des femmes et des communautés.", image: "/assets/img/schedule/03.jpg", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
];

// Valeurs animées des chiffres d'impact (dans l'ordre de impactDepuis2019).
const impactValeurs: (number | null)[] = [2500, 5000, 10, null];

// Repères datés uniquement quand la date est connue avec certitude.
const reperes = [
  { quand: "2019", titre: "Naissance de WomanCode", texte: "Création de l'organisation à Brazzaville, avec une mission : rapprocher les femmes et les jeunes filles du numérique." },
  { quand: "2023", titre: "Ambassadrice Google Women Techmakers", texte: "Do-Justel PIANDA est choisie par la communauté Google pour représenter Brazzaville au sein du réseau Women Techmakers." },
  { quand: "En deux ans", titre: "Elenge Mwasi Connekt", texte: "Avec le PNUD et le Ministère de la Jeunesse, plus de 1 000 jeunes filles formées au numérique, à l'employabilité et au leadership." },
  { quand: "Aujourd'hui", titre: "WomanCode s'ouvre à l'Afrique", texte: "Plus de 10 localités couvertes au Congo et de premières ambassadrices au Togo." },
];

// ---------- Petits composants ----------

function Kicker({ children, light = false, center = false }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 ${center ? "justify-center" : ""} text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
      <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

// Mots qui montent un à un (même effet que le titre de l'accueil).
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <Fragment key={`${w}-${k}`}>
          <span className="hero-reveal">
            <span style={{ "--i": start + k } as React.CSSProperties}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

// Texte qui s'allume mot à mot au fil du défilement.
function LitText({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <Fragment key={`${w}-${k}`}>
          <span className="lit-word">{w}</span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export const revalidate = 300;

export default async function AProposPage() {
  const programmesPhares = await getProgrammes();
  const [manifeste, ...suite] = intro.paragraphes;

  return (
    <>
      {/* ================= HÉROS ================= */}
      <section aria-labelledby="apropos-titre" className="relative -mt-20 overflow-hidden bg-ink text-white">
        {/* Lueurs de fond */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/3 h-[22rem] w-[22rem] rounded-full bg-brand-light/20 blur-[120px]" />

        {/* Mur de photos en mouvement */}
        <div aria-hidden="true" className="photo-wall absolute inset-y-0 right-0 w-full opacity-30 lg:w-[44%] lg:opacity-100">
          <div className="flex h-full -rotate-6 scale-125 gap-4 lg:gap-5">
            {colonnes.map((col, c) => (
              <div key={c} className={`photo-col flex-1 ${c === 1 ? "photo-col--down" : ""} ${c === 2 ? "hidden sm:block" : ""}`}>
                {[...col, ...col].map((src, k) => (
                  <div key={`${src}-${k}`} className="relative mb-4 aspect-[3/4] overflow-hidden rounded-3xl lg:mb-5">
                    <Image src={src} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink from-30% via-ink/85 to-ink/20 lg:from-45% lg:via-ink/60 lg:to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="relative mx-auto flex min-h-[max(680px,100svh)] max-w-6xl flex-col justify-center px-4 pb-24 pt-32">
          <BackButton href="/" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />

          <h1 id="apropos-titre" className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.5rem]">
            <span className="sr-only">Nous sommes là pour former, inspirer, connecter et transformer.</span>
            <span aria-hidden="true">
              <Words text="Nous sommes là" />
              <br />
              <Words text="pour" start={3} />
              <span className="word-cycle">
                {verbes.map((v, i) => (
                  <span key={v} style={{ "--i": i } as React.CSSProperties} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">
                    {v}.
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl" style={{ "--d": "0.6s" } as React.CSSProperties}>
            Depuis 2019, WomanCode rapproche les femmes et les jeunes filles du numérique, à Brazzaville, partout au Congo et
            désormais en Afrique.
          </p>

          <div className="fade-up mt-10 flex flex-wrap items-center gap-x-10 gap-y-6" style={{ "--d": "0.75s" } as React.CSSProperties}>
            <a href="#histoire" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
              Découvrir notre histoire
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:translate-y-0.5"><path d="M12 5v14m-6-6 6 6 6-6" /></svg>
            </a>
            <dl className="flex gap-8">
              <div>
                <dt className="sr-only">Année de création</dt>
                <dd className="font-display text-3xl font-bold">2019</dd>
                <p className="text-sm text-white/55" aria-hidden="true">Création</p>
              </div>
              <div className="border-l border-white/15 pl-8">
                <dt className="sr-only">Femmes formées</dt>
                <dd className="font-display text-3xl font-bold">2 500+</dd>
                <p className="text-sm text-white/55" aria-hidden="true">Femmes formées</p>
              </div>
            </dl>
          </div>
        </div>

        {/* Indicateur de défilement */}
        <a href="#histoire" aria-label="Défiler vers la suite" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
          <span className="scroll-cue block h-12 w-7 rounded-full border-2 border-white/30" />
        </a>
      </section>

      {/* ================= MANIFESTE (s'allume au défilement) ================= */}
      <section id="histoire" aria-labelledby="manifeste-titre" className="relative scroll-mt-20 overflow-hidden">
        <div className="relative mx-auto max-w-5xl px-4 py-24 md:py-36">
          <Kicker>Qui sommes-nous</Kicker>
          <h2 id="manifeste-titre" className="sr-only">Qui sommes-nous</h2>
          <p className="font-display text-3xl font-semibold leading-[1.25] tracking-tight text-ink md:text-5xl md:leading-[1.2]">
            <LitText text={manifeste ?? ""} />
          </p>
        </div>
      </section>

      {/* ================= HISTOIRE : photos superposées ================= */}
      <section aria-label="Notre engagement" className="mx-auto max-w-6xl px-4 pb-24 md:pb-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-ink/20">
              <Image src="/assets/img/hero/slider-2.jpg" alt="Atelier d'échanges dans les locaux de WomanCode, devant la bannière « Elle change le monde »" fill sizes="(min-width: 1024px) 512px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-4 w-[48%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:-right-10">
              <div className="relative aspect-square">
                <Image src="/assets/img/community/formation.jpg" alt="Séance de formation WomanCode" fill sizes="240px" className="object-cover" />
              </div>
            </div>
            <div className="float-slow absolute -left-4 top-10 rounded-2xl bg-white/90 px-5 py-4 shadow-xl ring-1 ring-black/5 backdrop-blur sm:-left-10">
              <p className="font-display text-3xl font-bold text-brand">2019</p>
              <p className="text-sm text-muted">Fondée à Brazzaville</p>
            </div>
            <span aria-hidden="true" className="gradient-brand absolute -left-6 -bottom-6 -z-10 h-32 w-32 rounded-[2rem] opacity-80" />
          </div>

          <div className="reveal">
            <Kicker>Notre engagement</Kicker>
            <h2 className="text-4xl font-bold leading-[1.1] md:text-5xl">
              Une référence nationale du <span className="text-brand">numérique au féminin</span>.
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {suite.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {intro.devise.split(", ").map((v) => (
                <li key={v} className="rounded-full bg-soft px-4 py-2 text-sm font-semibold text-brand-dark ring-1 ring-brand/15">{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= QUATRE VERBES ================= */}
      <section aria-labelledby="mission-titre" className="relative overflow-hidden bg-soft py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Kicker>Notre mission</Kicker>
              <h2 id="mission-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Quatre verbes, une même ambition.</h2>
            </div>
            <p className="max-w-sm text-muted">
              L&apos;inclusion numérique des femmes est un levier décisif pour l&apos;autonomie économique, le développement du
              Congo et celui de toute l&apos;Afrique.
            </p>
          </div>

          <ol className="mt-14 border-t border-ink/10">
            {piliers.map((p, i) => (
              <li key={p.titre} className="verb-row group relative border-b border-ink/10">
                <div className="relative z-10 grid items-center gap-3 py-7 md:grid-cols-12 md:gap-6 md:py-9">
                  <span className="font-display text-sm font-bold text-brand md:col-span-1">0{i + 1}</span>
                  <h3 className="verb font-display text-5xl font-bold tracking-tight md:col-span-6 md:text-6xl lg:text-7xl">{p.titre}</h3>
                  <p className="text-muted md:col-span-4 md:text-lg">{p.texte}</p>
                  <span className="hidden h-12 w-12 place-items-center justify-self-end rounded-full border border-ink/15 text-ink transition duration-300 group-hover:rotate-[-45deg] group-hover:border-brand group-hover:bg-brand group-hover:text-white md:col-span-1 md:grid">
                    <Icon d={p.icon} size={20} />
                  </span>
                </div>
                {/* Photo qui apparaît au survol */}
                <div aria-hidden="true" className="verb-photo pointer-events-none absolute left-[44%] top-1/2 z-0 hidden h-44 w-36 overflow-hidden rounded-2xl shadow-2xl lg:block">
                  <Image src={p.image} alt="" fill sizes="144px" className="object-cover" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= IMPACT ================= */}
      <section aria-labelledby="impact-titre" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-brand/30 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker light>Notre impact</Kicker>
              <h2 id="impact-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Depuis 2019, en chiffres.</h2>
            </div>
            <Link href="/impact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold transition hover:bg-white hover:text-ink">
              Notre impact en détail <Arrow />
            </Link>
          </div>

          <dl className="mt-14 grid gap-5 md:grid-cols-6">
            {impactDepuis2019.map((s, i) => {
              const v = impactValeurs[i];
              const big = i === 0 || i === 1;
              return (
                <div
                  key={s.valeur}
                  className={`reveal group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition duration-500 hover:border-brand-light/40 hover:bg-white/[0.07] ${big ? "md:col-span-3" : "md:col-span-3 lg:col-span-3"}`}
                >
                  <span aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-light/0 blur-3xl transition duration-500 group-hover:bg-brand-light/25" />
                  <dt className="relative font-display text-6xl font-bold tracking-tight md:text-7xl">
                    {v !== null ? (
                      <AnimatedNumber value={v} suffix="+" className="bg-gradient-to-br from-white to-brand-light bg-clip-text text-transparent" />
                    ) : (
                      <span className="bg-gradient-to-br from-white to-brand-light bg-clip-text text-transparent">{s.valeur}</span>
                    )}
                  </dt>
                  <dd className="relative mt-4 max-w-md leading-relaxed text-white/70">{s.texte}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* ================= LA PRÉSIDENTE ================= */}
      <section aria-labelledby="presidente-titre" className="relative overflow-hidden py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="reveal lg:col-span-5">
              <div className="relative isolate mx-auto max-w-sm overflow-hidden rounded-[2.25rem] bg-ink p-10 text-center text-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.55)]">
                <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 h-60 w-60 rounded-full bg-brand/40 blur-3xl" />
                <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 h-60 w-60 rounded-full bg-brand-light/20 blur-3xl" />
                <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
                <div className="relative mx-auto h-32 w-32">
                  <span aria-hidden="true" className="spin-slow absolute -inset-3 rounded-full border-2 border-dashed border-brand-light/40" />
                  <span className="relative block h-full w-full overflow-hidden rounded-full ring-4 ring-white/10">
                    <Initials name={wtm.auteur.nom} />
                  </span>
                </div>
                <p className="mt-8 font-display text-2xl font-bold">{wtm.auteur.nom}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">Présidente de WomanCode</p>
                <div className="mt-8 rounded-2xl bg-white px-6 py-4">
                  <Image src="/assets/img/partner/wtm.png" alt="Google Women Techmakers" width={300} height={150} className="mx-auto h-auto w-full max-w-[170px]" />
                </div>
                <p className="mt-3 text-xs text-white/60">Ambassadrice au Congo depuis 2023</p>
              </div>
            </div>

            <div className="reveal lg:col-span-7">
              <Kicker>La présidente</Kicker>
              <h2 id="presidente-titre" className="text-4xl font-bold md:text-5xl">{wtm.auteur.nom}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {wtm.auteur.roles.map((r) => (
                  <li key={r} className="rounded-full bg-soft px-3.5 py-1.5 text-sm font-medium text-brand-dark ring-1 ring-brand/15">{r}</li>
                ))}
              </ul>
              <figure className="relative mt-8">
                <svg aria-hidden="true" width="56" height="44" viewBox="0 0 56 44" className="mb-4 text-brand-light/60"><path fill="currentColor" d="M0 44V27C0 12 8 3 22 0l3 6c-8 3-12 9-12 16h11v22H0Zm31 0V27C31 12 39 3 53 0l3 6c-8 3-12 9-12 16h11v22H31Z" /></svg>
                <blockquote className="relative text-2xl font-medium leading-relaxed text-ink md:text-3xl md:leading-snug">
                  {wtm.pourquoi.texte.replace(/ ([»:;!?])/g, "\u00a0$1").replace(/« /g, "«\u00a0")}
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold uppercase tracking-wider text-muted">— {wtm.auteur.nom}</figcaption>
              </figure>
              <Link href="/ambassadrices" className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
                Son engagement Women Techmakers <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PARCOURS ================= */}
      <section aria-labelledby="parcours-titre" className="bg-soft py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Kicker center>Notre parcours</Kicker>
            <h2 id="parcours-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Quelques repères.</h2>
          </div>

          <ol className="timeline relative mt-16">
            <span aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-0.5 bg-brand/15 md:left-1/2 md:-translate-x-1/2" />
            <span aria-hidden="true" className="timeline-fill gradient-brand absolute bottom-0 left-5 top-0 w-0.5 md:left-1/2 md:-translate-x-1/2" />
            {reperes.map((r, i) => {
              const droite = i % 2 === 1;
              return (
                <li key={r.titre} className="relative pb-12 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                  <span aria-hidden="true" className="absolute left-5 top-6 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-white ring-4 ring-brand/20 md:left-1/2">
                    <span className="gradient-brand h-2.5 w-2.5 rounded-full" />
                  </span>
                  <article className={`reveal rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 ${droite ? "md:col-start-2" : "md:text-right"}`}>
                    <p className="font-display text-3xl font-bold text-brand">{r.quand}</p>
                    <h3 className="mt-2 text-xl font-semibold text-ink">{r.titre}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{r.texte}</p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ================= PROGRAMMES (grille) ================= */}
      <section aria-labelledby="prog-titre" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker>Sur le terrain</Kicker>
              <h2 id="prog-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Nos programmes phares.</h2>
            </div>
            <Link href="/programmes" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              Tous les programmes <Arrow />
            </Link>
          </div>
        </div>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {programmesPhares.map((p, i) => (
            <li key={p.slug} className="reveal">
              <Link href={`/programmes/${p.slug}`} className="group relative block aspect-[5/4] overflow-hidden rounded-[2rem] bg-ink text-white shadow-[0_24px_60px_-30px_rgba(18,38,27,0.5)] transition duration-500 hover:-translate-y-1.5">
                <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <span className="absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 font-display text-sm font-bold backdrop-blur">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-2xl font-bold">{p.nom}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{p.accroche}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-light">
                    Découvrir <span className="transition group-hover:translate-x-1"><Arrow /></span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= FINAL : slogan géant ================= */}
      <section aria-labelledby="final-titre" className="relative overflow-hidden bg-ink pb-24 pt-20 text-white md:pb-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[140px]" />
        <div aria-hidden="true" className="marquee relative">
          <div className="marquee-track slogan-track">
            {[0, 1].map((d) => (
              <p key={d} className={`slogan-outline whitespace-nowrap pr-16 font-display text-7xl font-bold tracking-tight md:text-[9rem] ${d ? "marquee-dup" : ""}`}>
                {site.slogan} <span className="text-brand-light">✦</span>
              </p>
            ))}
          </div>
        </div>
        <div className="reveal relative mx-auto mt-14 max-w-2xl px-4 text-center">
          <h2 id="final-titre" className="text-3xl font-bold leading-tight md:text-5xl">Rejoignez le mouvement.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Bénéficiaire, ambassadrice, partenaire ou donatrice : il y a une place pour vous dans WomanCode.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
              Nous rejoindre <span className="transition group-hover:translate-x-1"><Arrow /></span>
            </Link>
            <Link href="/don" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-ink">
              Faire un don
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
