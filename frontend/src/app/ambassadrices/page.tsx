import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Eyebrow } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { getAmbassadrices } from "@/lib/content";

// ISR : la liste des ambassadrices vient de l'admin, rafraîchie toutes les 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Nos ambassadrices",
  description:
    "Les ambassadrices WomanCode et Do-Justel PIANDA, Ambassadrice Google Women Techmakers au Congo : oser être, oser créer, oser inspirer.",
  alternates: { canonical: "/ambassadrices" },
};

export default async function AmbassadricesPage() {
  const ambassadrices = await getAmbassadrices();

  return (
    <>
      {/* ---------- EN-TÊTE ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-light/15 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-muted">
            <Link href="/" className="hover:text-brand">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span>La communauté</span>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-ink">Nos ambassadrices</span>
          </nav>
          <Eyebrow>La communauté</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] text-ink sm:text-5xl">
            Nos <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">ambassadrices</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Des femmes qui osent, qui transmettent et qui ouvrent la voie aux autres, au Congo et au-delà.
          </p>
        </div>
      </section>

      {/* ---------- WOMEN TECHMAKERS : RÉCIT ---------- */}
      <section aria-labelledby="wtm-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="reveal lg:col-span-2">
            <div className="rounded-[2rem] bg-white p-10 shadow-xl shadow-brand/10 ring-1 ring-black/5">
              <Image src="/assets/img/partner/wtm.png" alt="Google Women Techmakers" width={300} height={150} className="mx-auto h-auto w-full max-w-[260px]" />
              <p className="mt-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                Brazzaville · depuis 2023
              </p>
            </div>
          </div>
          <div className="reveal lg:col-span-3">
            <Eyebrow>{wtm.titre}</Eyebrow>
            <h2 id="wtm-titre" className="text-3xl font-bold leading-tight md:text-4xl">{wtm.devise}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{wtm.recit}</p>
          </div>
        </div>
      </section>

      {/* ---------- WOMEN TECHMAKERS, C'EST QUOI ? ---------- */}
      <section aria-labelledby="wtm-quoi" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Le programme</Eyebrow>
              <h2 id="wtm-quoi" className="text-3xl font-bold md:text-4xl">{wtm.programme.titre}</h2>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {wtm.programme.texte.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <dl className="reveal mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { v: "1 000+", l: "ambassadrices dans le monde" },
              { v: "1×", l: "activité de leadership par trimestre, au minimum" },
              { v: "2023", l: "Brazzaville rejoint le réseau" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
                <dt className="font-display text-3xl font-bold text-brand">{s.v}</dt>
                <dd className="mt-2 text-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- CE QUE JE FAIS AU CONGO ---------- */}
      <section aria-labelledby="actions-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="reveal max-w-2xl">
          <Eyebrow>Sur le terrain</Eyebrow>
          <h2 id="actions-titre" className="text-3xl font-bold md:text-4xl">Ce que je fais au Congo</h2>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {wtm.actions.map((a) => (
            <li key={a.texte} className="reveal flex gap-5 rounded-2xl bg-soft p-7 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="gradient-brand grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={a.icon} />
                </svg>
              </span>
              <p className="text-lg leading-relaxed text-ink/85">{a.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- POURQUOI + CITATION ---------- */}
      <section className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
        <Image src="/assets/img/community/classe.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-3xl">
            <Eyebrow light>{wtm.pourquoi.titre}</Eyebrow>
            <p className="text-xl leading-relaxed text-white/90 md:text-2xl">{wtm.pourquoi.texte}</p>
          </div>
          <figure className="reveal mt-14 max-w-4xl border-l-4 border-brand-light pl-6 md:pl-10">
            <blockquote className="font-display text-2xl font-semibold leading-snug md:text-3xl">
              « {wtm.citation} »
            </blockquote>
            <figcaption className="mt-8">
              <p className="text-lg font-semibold text-brand-light">{wtm.auteur.nom}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70">
                {wtm.auteur.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- LES AMBASSADRICES WOMANCODE ---------- */}
      <section aria-labelledby="equipe-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Eyebrow>Le réseau WomanCode</Eyebrow>
          <h2 id="equipe-titre" className="text-3xl font-bold md:text-4xl">Les ambassadrices WomanCode</h2>
          <p className="mt-4 text-lg text-muted">
            Formées notamment par le programme Digi&apos;Elle, elles portent la mission WomanCode dans leurs villes,
            au Congo et jusqu&apos;au Togo.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ambassadrices.map((a) => (
            <article key={a.nom} className="reveal group overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
              <div className="relative aspect-[4/5] overflow-hidden bg-brand/10">
                {a.image && (
                  <Image src={a.image} alt={a.nom} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink">{a.nom}</h3>
                {a.roleFr && <p className="mt-1 text-sm text-brand">{a.roleFr}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- DEVENIR AMBASSADRICE ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-20 md:pb-28">
        <div className="gradient-brand relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white md:px-14 md:py-20">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-10 -z-10 h-72 w-72 rounded-full bg-white/10" />
          <div className="reveal mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">Devenez ambassadrice WomanCode.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
              Portez la mission WomanCode dans votre ville et inspirez la prochaine génération.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
                Je m&apos;engage <Arrow />
              </Link>
              <Link href="/programmes/digi-elle" className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white ring-2 ring-white/70 transition hover:bg-white/10">
                Découvrir Digi&apos;Elle
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
