import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Check, Eyebrow } from "@/components/ui";
import { chiffresCles, impactDepuis2019, intro, programmesPhares } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Nos programmes phares",
  description:
    "WomanCode Academy, Elenge Mwasi Connekt, Digi'Elle, Nana Digital Tour, Femme Élite et WomanCode s'ouvre à l'Afrique : les programmes de WomanCode pour former, inspirer, connecter et transformer.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesPage() {
  return (
    <>
      {/* ---------- EN-TÊTE ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-light/15 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-muted">
            <Link href="/" className="hover:text-brand">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-ink">Programmes</span>
          </nav>
          <Eyebrow>{intro.devise}</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] text-ink sm:text-5xl">
            Les programmes phares de <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">WomanCode</span>
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
            {intro.paragraphes.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Accès rapide aux programmes */}
          <ul className="mt-10 flex flex-wrap gap-3">
            {programmesPhares.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-dark shadow-sm ring-1 ring-brand/15 transition hover:bg-brand hover:text-white">
                  {p.nom}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- IMPACT DEPUIS 2019 ---------- */}
      <section aria-labelledby="impact-titre" className="mx-auto max-w-6xl px-4 pt-8">
        <div className="rounded-3xl bg-ink px-6 py-10 text-white md:px-10">
          <h2 id="impact-titre" className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">
            Notre impact depuis 2019
          </h2>
          <dl className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {impactDepuis2019.map((s) => (
              <div key={s.valeur}>
                <dt className="font-display text-3xl font-bold text-brand-light md:text-4xl">{s.valeur}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-white/75">{s.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- PROGRAMMES ---------- */}
      <section aria-labelledby="programmes-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>Nos programmes phares</Eyebrow>
          <h2 id="programmes-titre" className="text-3xl font-bold md:text-4xl">Un parcours pour chaque étape</h2>
        </div>

        <div className="mt-16 space-y-20 md:space-y-28">
          {programmesPhares.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              aria-labelledby={`${p.slug}-titre`}
              className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={`reveal relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand/10 shadow-xl shadow-brand/15">
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                </div>
                {p.chiffre && (
                  <div className={`absolute -bottom-6 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-black/5 ${i % 2 === 1 ? "right-4 sm:-right-6" : "left-4 sm:-left-6"}`}>
                    <p className="font-display text-3xl font-bold text-brand">{p.chiffre.valeur}</p>
                    <p className="text-sm text-muted">{p.chiffre.libelle}</p>
                  </div>
                )}
              </div>

              <div className="reveal">
                <p className="font-display text-sm font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 id={`${p.slug}-titre`} className="mt-1 text-3xl font-bold text-ink md:text-4xl">{p.nom}</h3>
                <p className="mt-3 text-lg font-medium text-brand-dark">{p.accroche}</p>
                <div className="mt-5 space-y-4 leading-relaxed text-muted">
                  {p.paragraphes.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>

                {p.liste && (
                  <div className="mt-6">
                    {p.listeTitre && <p className="mb-3 font-semibold text-ink">{p.listeTitre}</p>}
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {p.liste.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-ink/85">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                            <Check />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {p.note && <p className="mt-5 italic text-muted">{p.note}</p>}

                {p.chiffre && (
                  <p className="mt-6 rounded-2xl bg-soft p-5 text-ink/85 ring-1 ring-brand/10">
                    <strong className="font-display text-brand">{p.chiffre.valeur} {p.chiffre.libelle}</strong>{" "}
                    {p.chiffre.detail}
                  </p>
                )}

                <Link
                  href={`/programmes/${p.slug}`}
                  className="gradient-brand mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:opacity-90"
                >
                  Découvrir le programme <span className="sr-only">{p.nom}</span> <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- CHIFFRES CLÉS ---------- */}
      <section aria-labelledby="chiffres-titre" className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>En résumé</Eyebrow>
            <h2 id="chiffres-titre" className="text-3xl font-bold md:text-4xl">Les chiffres clés de WomanCode</h2>
          </div>
          <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {chiffresCles.map((c) => (
              <div key={c.texte} className="reveal rounded-2xl bg-white p-6 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
                <dt className="font-display text-3xl font-bold text-brand">{c.valeur}</dt>
                <dd className="mt-2 text-muted">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- APPEL À L'ACTION ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="gradient-brand relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center text-white md:px-14 md:py-20">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-10 -z-10 h-72 w-72 rounded-full bg-white/10" />
          <div className="reveal mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">Rejoignez un programme WomanCode.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
              Participante, ambassadrice ou partenaire : écrivez-nous pour connaître les prochaines sessions.
            </p>
            <Link href="/contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
              Nous contacter <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
