import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { Arrow, Icon } from "@/components/ui";
import { getProgrammes } from "@/lib/content";
import { chiffresCles, impactDepuis2019 } from "@/lib/programmes";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Notre impact", description: "Depuis 2019 : 2 500+ femmes formées, 5 000+ sensibilisées, 10+ localités couvertes au Congo et des ambassadrices jusqu'au Togo. L'impact de WomanCode en chiffres.", path: "/impact" });

// Page qui explique chaque grand chiffre (/impact/[slug]).
const pageDuChiffre: Record<string, string> = {
  "2 500+": "/impact/femmes-formees",
  "5 000+": "/impact/sensibilisees",
  "10+": "/impact/localites",
  Afrique: "/impact/localites",
};

// Chiffre phare de chaque programme, repris de lib/programmes.ts.
const leviers = [
  { titre: "Former", texte: "Marketing digital, IA, graphisme, leadership, entrepreneuriat numérique : des compétences concrètes pour l'emploi.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Sensibiliser", texte: "Conférences, masterclasses, campagnes dans les établissements scolaires, ateliers et forums.", icon: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 10a7 7 0 0 1-14 0m7 7v3" },
  { titre: "Faire émerger des leaders", texte: "Des ambassadrices formées pour porter le changement au sein de leurs communautés.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

const kicker = (texte: string, light = false) => (
  <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
    <span className={`h-[3px] w-8 rounded-full ${light ? "bg-current" : "gradient-brand"}`} aria-hidden="true" /> {texte}
  </p>
);

export const revalidate = 300;

export default async function ImpactPage() {
  const programmesPhares = await getProgrammes();
  const parProgramme = programmesPhares.filter((p) => p.chiffre);

  const villes = programmesPhares.find((p) => p.slug === "nana-digital-tour")?.liste ?? [];
  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink pb-44 pt-36 text-white md:pb-52 md:pt-44">
        <Image src="/assets/img/community/classe.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4">
          <BackButton href="/ambassadrices" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />
          <div className="fade-up" style={{ "--d": "0.12s" } as React.CSSProperties}>{kicker("Notre impact", true)}</div>
          <h1 className="fade-up max-w-4xl text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ "--d": "0.2s" } as React.CSSProperties}>
            Derrière chaque chiffre, <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">une histoire.</span>
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.35s" } as React.CSSProperties}>
            Depuis 2019, WomanCode change concrètement la vie des femmes et des jeunes filles grâce au numérique, au Congo et
            désormais au-delà de ses frontières.
          </p>
        </div>
      </section>

      {/* ================= GRANDS CHIFFRES (posés sur le héros) ================= */}
      <section aria-labelledby="chiffres-titre" className="relative z-10 -mt-28 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="chiffres-titre" className="sr-only">Notre impact depuis 2019</h2>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactDepuis2019.map((s, i) => (
              <div key={s.valeur} className={`partner-tile reveal group relative flex flex-col rounded-[1.75rem] p-7 shadow-[0_30px_70px_-35px_rgba(18,38,27,0.5)] ring-1 transition duration-500 hover:-translate-y-1.5 ${i === 0 ? "gradient-brand text-white ring-transparent" : "bg-white text-ink ring-black/5 hover:shadow-2xl hover:shadow-brand/15"}`}>
                <dt className={`font-display text-5xl font-bold tracking-tight ${i === 0 ? "" : "text-brand"}`}>
                  <Link href={pageDuChiffre[s.valeur] ?? "/impact"} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
                    {s.valeur}
                  </Link>
                </dt>
                <dd className={`mt-3 flex-1 text-sm leading-relaxed ${i === 0 ? "text-white/85" : "text-muted"}`}>{s.texte}</dd>
                <span className={`mt-6 grid h-10 w-10 place-items-center rounded-full transition duration-300 group-hover:translate-x-1 ${i === 0 ? "bg-white/20 group-hover:bg-white group-hover:text-brand-dark" : "bg-soft text-brand group-hover:bg-brand group-hover:text-white"}`} aria-hidden="true">
                  <Arrow />
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= PAR PROGRAMME ================= */}
      <section aria-labelledby="programmes-titre" className="mx-auto max-w-6xl px-4 pb-20 md:pb-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            {kicker("Programme par programme")}
            <h2 id="programmes-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Des résultats <span className="text-brand">concrets.</span>
            </h2>
          </div>
          <Link href="/programmes" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink ring-1 ring-black/10 transition hover:text-brand hover:ring-brand">
            Tous les programmes <Arrow />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {parProgramme.map((p) => (
            <Link key={p.slug} href={`/programmes/${p.slug}`} className="reveal group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-7 text-white">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-60" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <span aria-hidden="true" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur transition duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-ink">
                <Arrow />
              </span>
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">{p.nom}</p>
                <p className="mt-3 font-display text-5xl font-bold tracking-tight">{p.chiffre!.valeur}</p>
                <p className="mt-2 font-semibold">{p.chiffre!.libelle}</p>
                <p className="mt-1 text-sm text-white/70">{p.chiffre!.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= LEVIERS ================= */}
      <section aria-labelledby="leviers-titre" className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            {kicker("Comment nous agissons")}
            <h2 id="leviers-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Trois leviers <span className="text-brand">de changement.</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {leviers.map((l, i) => (
              <article key={l.titre} className="partner-tile reveal group relative rounded-[1.75rem] bg-white p-8 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                <div className="flex items-center justify-between">
                  <span className="gradient-brand grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon d={l.icon} size={26} />
                  </span>
                  <span className="font-display text-sm font-bold text-ink/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{l.titre}</h3>
                <p className="mt-3 leading-relaxed text-muted">{l.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TERRITOIRES ================= */}
      <section aria-labelledby="territoires-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal relative isolate grid gap-12 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white md:p-14 lg:grid-cols-2 lg:items-center">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand/45 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-28 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
          <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
          <div>
            {kicker("Sur le terrain", true)}
            <h2 id="territoires-titre" className="scroll-mt-32 text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Du Congo <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">à l&apos;Afrique.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Plus de 10 localités couvertes au Congo, et un déploiement progressif sur le continent avec de premières
              ambassadrices au Togo.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {[...villes, "Togo"].map((v) => (
                <li key={v} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${v === "Togo" ? "gradient-brand text-white" : "bg-white/10 text-white/90 ring-1 ring-white/15"}`}>
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {chiffresCles.slice(0, 4).map((c) => (
              <div key={c.texte} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <dt className="font-display text-3xl font-bold text-brand-light">{c.valeur}</dt>
                <dd className="mt-1 text-sm text-white/70">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= SOUTIEN ================= */}
      <section aria-labelledby="soutien-titre" className="mx-auto max-w-6xl px-4 pb-20 md:pb-28">
        <div className="reveal relative isolate grid overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white shadow-2xl shadow-brand/25 lg:grid-cols-2">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div className="px-7 py-14 md:px-14 md:py-16">
            {kicker("Aller plus loin", true)}
            <h2 id="soutien-titre" className="text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">Aidez-nous à aller plus loin.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
              Chaque soutien permet de former plus de femmes et d&apos;atteindre de nouvelles localités.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/don" className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
                Faire un don <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <Link href="/partenaires#devenir-partenaire" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
                Devenir partenaire
              </Link>
            </div>
          </div>
          <div className="relative min-h-[18rem] overflow-hidden">
            <Image src="/assets/img/community/don.jpg" alt="Des jeunes filles sourient devant un ordinateur pendant une formation WomanCode" fill sizes="(min-width: 1024px) 760px, 100vw" className="origin-right scale-[1.35] object-cover object-right" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-brand/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-brand/70 lg:via-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
