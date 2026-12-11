import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CtaBanner, Eyebrow, Icon, Initials, PageHero } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { impactDepuis2019, intro, programmesPhares } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Fondée en 2019 à Brazzaville, WomanCode promeut le leadership féminin, l'inclusion numérique et l'autonomisation économique des femmes et des jeunes filles grâce aux technologies.",
  alternates: { canonical: "/a-propos" },
};

const piliers = [
  { titre: "Former", texte: "Des compétences numériques concrètes : marketing digital, IA, graphisme, leadership, entrepreneuriat.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Inspirer", texte: "Des modèles de réussite féminine et un réseau d'ambassadrices engagées.", icon: "M12 3v2m6.4.6-1.4 1.4M21 12h-2M5 12H3m3.6-5L5.2 5.6M9 18h6m-5 3h4M12 7a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" },
  { titre: "Connecter", texte: "Un pont entre les femmes, les entreprises, les institutions et les opportunités.", icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2" },
  { titre: "Transformer", texte: "Un impact durable sur l'autonomie économique des femmes et des communautés.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
];

// Repères datés uniquement quand la date est connue avec certitude.
const reperes = [
  { quand: "2019", titre: "Naissance de WomanCode", texte: "Création de l'organisation à Brazzaville, avec une mission : rapprocher les femmes et les jeunes filles du numérique." },
  { quand: "2023", titre: "Ambassadrice Google Women Techmakers", texte: "Do-Justel PIANDA est choisie par la communauté Google pour représenter Brazzaville au sein du réseau Women Techmakers." },
  { quand: "En deux ans", titre: "Elenge Mwasi Connekt", texte: "Avec le PNUD et le Ministère de la Jeunesse, plus de 1 000 jeunes filles formées au numérique, à l'employabilité et au leadership." },
  { quand: "Aujourd'hui", titre: "WomanCode s'ouvre à l'Afrique", texte: "Plus de 10 localités couvertes au Congo et de premières ambassadrices au Togo." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "À propos" }]}
        eyebrow="À propos"
        title="Former, inspirer, connecter,"
        highlight="transformer"
        intro="WomanCode est une organisation engagée pour le leadership féminin, l'inclusion numérique et l'autonomisation économique des femmes et des jeunes filles."
      />

      {/* ---------- QUI SOMMES-NOUS ---------- */}
      <section aria-labelledby="qui-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand/10 shadow-xl shadow-brand/15">
              <Image src="/assets/img/hero/slider-2.jpg" alt="Atelier d'échanges dans les locaux de WomanCode, devant la bannière « Elle change le monde »" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-black/5 sm:-left-6">
              <p className="font-display text-3xl font-bold text-brand">2019</p>
              <p className="text-sm text-muted">Fondée à Brazzaville</p>
            </div>
          </div>
          <div className="reveal">
            <Eyebrow>Qui sommes-nous</Eyebrow>
            <h2 id="qui-titre" className="text-3xl font-bold md:text-4xl">Une référence nationale du numérique au féminin</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
              {intro.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MISSION ---------- */}
      <section aria-labelledby="mission-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Notre mission</Eyebrow>
            <h2 id="mission-titre" className="text-3xl font-bold md:text-4xl">Quatre verbes, une même ambition</h2>
            <p className="mt-4 text-lg text-muted">
              Nous croyons que l&apos;inclusion numérique des femmes est un levier décisif pour l&apos;autonomie
              économique, le développement du Congo et celui de toute l&apos;Afrique.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {piliers.map((p) => (
              <article key={p.titre} className="reveal rounded-2xl bg-white p-7 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon d={p.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{p.titre}</h3>
                <p className="mt-2 text-muted">{p.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRÉSIDENTE ---------- */}
      <section aria-labelledby="presidente-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="reveal mx-auto w-full max-w-xs lg:col-span-2">
            <div className="aspect-square overflow-hidden rounded-full shadow-xl shadow-brand/20 ring-8 ring-soft">
              <Initials name={wtm.auteur.nom} />
            </div>
          </div>
          <div className="reveal lg:col-span-3">
            <Eyebrow>La présidente</Eyebrow>
            <h2 id="presidente-titre" className="text-3xl font-bold md:text-4xl">{wtm.auteur.nom}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {wtm.auteur.roles.map((r) => (
                <li key={r} className="rounded-full bg-soft px-3 py-1 text-sm font-medium text-brand-dark ring-1 ring-brand/15">{r}</li>
              ))}
            </ul>
            <blockquote className="mt-6 border-l-4 border-brand-light pl-5 text-xl font-medium leading-relaxed text-ink/85">
              « {wtm.citation} »
            </blockquote>
            <Link href="/ambassadrices" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              Son engagement Women Techmakers <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- REPÈRES ---------- */}
      <section aria-labelledby="reperes-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Notre parcours</Eyebrow>
            <h2 id="reperes-titre" className="text-3xl font-bold md:text-4xl">Quelques repères</h2>
          </div>
          <ol className="relative mt-12 space-y-10 border-l-2 border-brand/20 pl-8 md:ml-4">
            {reperes.map((r) => (
              <li key={r.titre} className="reveal relative">
                <span className="gradient-brand absolute -left-[2.6rem] top-1 h-5 w-5 rounded-full ring-4 ring-soft" aria-hidden="true" />
                <p className="font-display text-sm font-bold uppercase tracking-wider text-brand">{r.quand}</p>
                <h3 className="mt-1 text-xl font-semibold text-ink">{r.titre}</h3>
                <p className="mt-2 max-w-2xl text-muted">{r.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CHIFFRES ---------- */}
      <section aria-labelledby="chiffres-titre" className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="rounded-3xl bg-ink px-6 py-10 text-white md:px-10">
          <h2 id="chiffres-titre" className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">Notre impact depuis 2019</h2>
          <dl className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {impactDepuis2019.map((s) => (
              <div key={s.valeur}>
                <dt className="font-display text-3xl font-bold text-brand-light md:text-4xl">{s.valeur}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-white/75">{s.texte}</dd>
              </div>
            ))}
          </dl>
          <Link href="/impact" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-light hover:text-white">
            Voir notre impact en détail <Arrow />
          </Link>
        </div>
      </section>

      {/* ---------- PROGRAMMES ---------- */}
      <section aria-labelledby="prog-titre" className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Nos programmes</Eyebrow>
            <h2 id="prog-titre" className="text-3xl font-bold md:text-4xl">Nos actions sur le terrain</h2>
          </div>
          <Link href="/programmes" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            Tous les programmes <Arrow />
          </Link>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          {programmesPhares.map((p) => (
            <li key={p.slug}>
              <Link href={`/programmes/${p.slug}`} className="inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-brand-dark shadow-sm ring-1 ring-brand/15 transition hover:bg-brand hover:text-white">
                {p.nom}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner
        title="Rejoignez le mouvement."
        text="Bénéficiaire, ambassadrice, partenaire ou donatrice : il y a une place pour vous dans WomanCode."
        href="/contact"
        cta="Nous rejoindre"
        secondary={{ href: "/don", label: "Faire un don" }}
      />
    </>
  );
}
