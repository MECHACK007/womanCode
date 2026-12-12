import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CtaBanner, Eyebrow, Icon, PageHero } from "@/components/ui";
import { chiffresCles, impactDepuis2019, programmesPhares } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Notre impact",
  description:
    "Depuis 2019 : 2 500+ femmes formées, 5 000+ sensibilisées, 10+ localités couvertes au Congo et des ambassadrices jusqu'au Togo. L'impact de WomanCode en chiffres.",
  alternates: { canonical: "/impact" },
};

// Page qui explique chaque grand chiffre (/impact/[slug]).
const pageDuChiffre: Record<string, string> = {
  "2 500+": "/impact/femmes-formees",
  "5 000+": "/impact/sensibilisees",
  "10+": "/impact/localites",
  Afrique: "/impact/localites",
};

// Chiffre phare de chaque programme, repris de lib/programmes.ts.
const parProgramme = programmesPhares.filter((p) => p.chiffre);

const villes = programmesPhares.find((p) => p.slug === "nana-digital-tour")?.liste ?? [];

const leviers = [
  { titre: "Former", texte: "Marketing digital, IA, graphisme, leadership, entrepreneuriat numérique : des compétences concrètes pour l'emploi.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Sensibiliser", texte: "Conférences, masterclasses, campagnes dans les établissements scolaires, ateliers et forums.", icon: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 10a7 7 0 0 1-14 0m7 7v3" },
  { titre: "Faire émerger des leaders", texte: "Des ambassadrices formées pour porter le changement au sein de leurs communautés.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "Notre impact" }]}
        eyebrow="Notre impact"
        title="Derrière chaque chiffre,"
        highlight="une histoire"
        intro="Depuis 2019, WomanCode change concrètement la vie des femmes et des jeunes filles grâce au numérique, au Congo et désormais au-delà de ses frontières."
      />

      {/* ---------- GRANDS CHIFFRES ---------- */}
      <section aria-labelledby="chiffres-titre" className="relative isolate overflow-hidden bg-[#001a8c] py-20 text-white md:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#001a8c] via-[#0b3cc1] to-[#2f8fe0]" />
        <div aria-hidden="true" className="absolute -right-20 -top-10 -z-10 h-[28rem] w-[24rem] bg-[#4fb3ea]/40 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
        <div aria-hidden="true" className="absolute -left-10 bottom-0 -z-10 h-64 w-72 bg-[#1f6fd6]/50 [clip-path:polygon(0_0,100%_100%,0_100%)]" />
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="chiffres-titre" className="scroll-mt-32 text-sm font-bold uppercase tracking-[0.25em]">Notre impact depuis 2019</h2>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {impactDepuis2019.map((s) => (
              <div key={s.valeur} className="reveal group relative rounded-2xl bg-white p-6 text-ink shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
                <dt className="font-display text-4xl font-bold text-brand">
                  <Link href={pageDuChiffre[s.valeur] ?? "/impact"} className="after:absolute after:inset-0 after:rounded-2xl">
                    {s.valeur}
                  </Link>
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted">{s.texte}</dd>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition group-hover:translate-x-1" aria-hidden="true">
                  En savoir plus <Arrow />
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- PAR PROGRAMME ---------- */}
      <section aria-labelledby="programmes-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="reveal max-w-2xl">
          <Eyebrow>Programme par programme</Eyebrow>
          <h2 id="programmes-titre" className="text-3xl font-bold md:text-4xl">Des résultats concrets</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {parProgramme.map((p) => (
            <Link key={p.slug} href={`/programmes/${p.slug}`} className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-brand/10">
                <Image src={p.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-display text-4xl font-bold text-brand">{p.chiffre!.valeur}</p>
                <p className="mt-1 font-semibold text-ink">{p.chiffre!.libelle}</p>
                <p className="mt-2 text-sm text-muted">{p.chiffre!.detail}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand group-hover:text-brand-dark">
                  {p.nom} <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- LEVIERS ---------- */}
      <section aria-labelledby="leviers-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Comment nous agissons</Eyebrow>
            <h2 id="leviers-titre" className="text-3xl font-bold md:text-4xl">Trois leviers de changement</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {leviers.map((l) => (
              <article key={l.titre} className="reveal rounded-2xl bg-white p-7 ring-1 ring-black/5">
                <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon d={l.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{l.titre}</h3>
                <p className="mt-2 text-muted">{l.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TERRITOIRES ---------- */}
      <section aria-labelledby="territoires-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>Sur le terrain</Eyebrow>
            <h2 id="territoires-titre" className="scroll-mt-32 text-3xl font-bold md:text-4xl">Du Congo à l&apos;Afrique</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Plus de 10 localités couvertes au Congo, et un déploiement progressif sur le continent avec de premières
              ambassadrices au Togo.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {[...villes, "Togo"].map((v) => (
                <li key={v} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ${v === "Togo" ? "gradient-brand text-white ring-transparent" : "bg-soft text-brand-dark ring-brand/15"}`}>
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <dl className="reveal grid grid-cols-2 gap-4">
            {chiffresCles.slice(0, 4).map((c) => (
              <div key={c.texte} className="rounded-2xl bg-soft p-5 ring-1 ring-black/5">
                <dt className="font-display text-3xl font-bold text-brand">{c.valeur}</dt>
                <dd className="mt-1 text-sm text-muted">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBanner
        title="Aidez-nous à aller plus loin."
        text="Chaque soutien permet de former plus de femmes et d'atteindre de nouvelles localités."
        href="/don"
        cta="Faire un don"
        secondary={{ href: "/partenaires#devenir-partenaire", label: "Devenir partenaire" }}
      />
    </>
  );
}
