import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Check } from "@/components/ui";
import { getProgrammes } from "@/lib/content";
import { chiffresCles, impactDepuis2019, intro } from "@/lib/programmes";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Nos programmes phares", description: "WomanCode Academy, Elenge Mwasi Connekt, Digi'Elle, Nana Digital Tour, Femme Élite et WomanCode s'ouvre à l'Afrique : les programmes de WomanCode pour former, inspirer, connecter et transformer.", path: "/programmes" });

const d = (s: string) => ({ "--d": s }) as React.CSSProperties;
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Trois photos en éventail dans le héros. */
const eventail = [
  { cls: "left-0 top-[18%] w-[52%] -rotate-[8deg]", z: 1 },
  { cls: "right-0 top-[18%] w-[52%] rotate-[8deg]", z: 1 },
  { cls: "left-1/2 top-0 w-[58%] -translate-x-1/2", z: 2 },
];

function Etiquette({ children, clair = false }: { children: React.ReactNode; clair?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${clair ? "text-brand-light" : "text-brand"}`}>
      <span className={`h-[3px] w-8 rounded-full ${clair ? "bg-current" : "gradient-brand"}`} aria-hidden="true" /> {children}
    </p>
  );
}

export const revalidate = 300;

export default async function ProgrammesPage() {
  const programmesPhares = await getProgrammes();
  const devise = intro.devise.split(",").map((m) => m.trim());
  const photos = programmesPhares.slice(0, 3);

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink pb-36 pt-36 text-white md:pb-40 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto grid max-w-6xl gap-14 px-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <BackButton href="/" light className="fade-up mb-8" style={d("0.05s")} />
            <Etiquette clair>
              <span className="fade-up" style={d("0.12s")}>Nos programmes phares</span>
            </Etiquette>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={d("0.2s")}>
              Un parcours pour <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">chaque étape.</span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={d("0.35s")}>
              {intro.paragraphes[0]}
            </p>
            <ul className="fade-up mt-8 flex flex-wrap gap-2" style={d("0.45s")} aria-label="Notre devise">
              {devise.map((m, i) => (
                <li key={m} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                  <span className="font-display text-xs text-brand-light">{num(i)}</span> {m}
                </li>
              ))}
            </ul>
            <div className="fade-up mt-9 flex flex-wrap gap-4" style={d("0.55s")}>
              <a href="#programmes" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
                Découvrir les programmes <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Éventail de photos */}
          <div className="fade-up relative mx-auto hidden aspect-[5/4] w-full max-w-lg lg:col-span-5 lg:block" style={d("0.6s")} aria-hidden="true">
            {photos.map((p, i) => (
              <div
                key={p.slug}
                className={`absolute aspect-[3/4] overflow-hidden rounded-[1.75rem] border-4 border-white/10 shadow-2xl shadow-black/40 ${eventail[i].cls}`}
                style={{ zIndex: eventail[i].z }}
              >
                <Image src={p.image} alt="" fill sizes="300px" className="object-cover" />
                {i === 2 && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 text-sm font-semibold">{p.nom}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOMMAIRE DES PROGRAMMES (chevauche le héros) ================= */}
      <nav aria-label="Accès rapide aux programmes" className="relative z-10 -mt-24 px-4">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {programmesPhares.map((p, i) => (
            <li key={p.slug} className="fade-up" style={d(`${0.65 + i * 0.07}s`)}>
              <a
                href={`#${p.slug}`}
                className="partner-tile group flex h-full flex-col rounded-[1.5rem] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(18,38,27,0.45)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15"
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-brand">{num(i)}</span>
                  <span className="text-ink/30 transition group-hover:translate-y-0.5 group-hover:text-brand">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                  </span>
                </span>
                <span className="mt-6 font-display text-[0.95rem] font-bold leading-snug text-ink">{p.nom}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ================= QUI SOMMES-NOUS + IMPACT ================= */}
      <section aria-labelledby="impact-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <Etiquette>Depuis 2019</Etiquette>
            <h2 id="impact-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Une référence <span className="text-brand">du numérique</span> au féminin.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {intro.paragraphes.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {impactDepuis2019.map((s, i) => (
              <div
                key={s.valeur}
                className={`reveal rounded-[1.75rem] p-7 transition duration-500 hover:-translate-y-1 ${
                  i === 0 ? "bg-ink text-white" : i === 3 ? "gradient-brand text-white" : "bg-soft ring-1 ring-brand/10"
                }`}
              >
                <dt className={`font-display text-4xl font-bold tracking-tight ${i === 0 ? "text-brand-light" : i === 3 ? "text-white" : "text-brand"}`}>{s.valeur}</dt>
                <dd className={`mt-3 text-sm leading-relaxed ${i === 0 || i === 3 ? "text-white/80" : "text-muted"}`}>{s.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= LES PROGRAMMES ================= */}
      <section id="programmes" aria-labelledby="programmes-titre" className="scroll-mt-24 bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand">
              <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" /> {programmesPhares.length} programmes
              <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" />
            </p>
            <h2 id="programmes-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Former, inspirer, <span className="text-brand">connecter, transformer.</span>
            </h2>
          </div>

          <div className="mt-16 space-y-8 md:space-y-10">
            {programmesPhares.map((p, i) => {
              const inverse = i % 2 === 1;
              return (
                <article
                  key={p.slug}
                  id={p.slug}
                  aria-labelledby={`${p.slug}-titre`}
                  className="reveal grid scroll-mt-28 overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_100px_-50px_rgba(18,38,27,0.4)] ring-1 ring-black/5 lg:grid-cols-2"
                >
                  {/* Photo */}
                  <div className={`group relative min-h-72 overflow-hidden sm:min-h-96 ${inverse ? "lg:order-2" : ""}`}>
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <span className="absolute left-6 top-6 rounded-full bg-ink/60 px-4 py-1.5 font-display text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur-md">
                      Programme {num(i)}
                    </span>
                    {p.chiffre && (
                      <div className="absolute bottom-6 left-6 right-6 flex items-end gap-3 rounded-2xl bg-white/10 p-4 text-white ring-1 ring-white/20 backdrop-blur-xl sm:right-auto">
                        <span className="font-display text-4xl font-bold leading-none text-brand-light">{p.chiffre.valeur}</span>
                        <span className="pb-0.5 text-sm font-medium text-white/85">{p.chiffre.libelle}</span>
                      </div>
                    )}
                  </div>

                  {/* Texte */}
                  <div className="flex flex-col p-8 md:p-12">
                    <h3 id={`${p.slug}-titre`} className="font-display text-3xl font-bold leading-tight text-ink md:text-4xl">{p.nom}</h3>
                    <p className="mt-3 text-lg font-semibold text-brand-dark">{p.accroche}</p>
                    <div className="mt-5 space-y-4 leading-relaxed text-muted">
                      {p.paragraphes.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </div>

                    {p.liste && (
                      <div className="mt-6">
                        {p.listeTitre && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-ink">{p.listeTitre}</p>}
                        <ul className="flex flex-wrap gap-2">
                          {p.liste.map((item) => (
                            <li key={item} className="flex items-center gap-2 rounded-full bg-soft py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink/85 ring-1 ring-brand/10">
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand">
                                <Check />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {p.note && <p className="mt-5 border-l-4 border-brand-light pl-4 italic text-muted">{p.note}</p>}

                    {p.chiffre && (
                      <p className="mt-6 text-sm leading-relaxed text-muted">
                        <strong className="font-semibold text-ink">{p.chiffre.valeur} {p.chiffre.libelle}</strong> {p.chiffre.detail}
                      </p>
                    )}

                    <Link
                      href={`/programmes/${p.slug}`}
                      className="gradient-brand group mt-8 inline-flex items-center gap-2 self-start rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:shadow-xl hover:shadow-brand/35"
                    >
                      Découvrir le programme <span className="sr-only">{p.nom}</span>
                      <span className="transition group-hover:translate-x-1"><Arrow /></span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CHIFFRES CLÉS ================= */}
      <section aria-labelledby="chiffres-titre" className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
        <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Etiquette clair>En résumé</Etiquette>
            <h2 id="chiffres-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Les chiffres clés <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">de WomanCode.</span>
            </h2>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-white/10 ring-1 ring-white/10 lg:grid-cols-4">
            {chiffresCles.map((c) => (
              <div key={c.texte} className="reveal bg-ink p-6 transition duration-500 hover:bg-white/[0.06] md:p-8">
                <dt className="font-display text-3xl font-bold tracking-tight text-brand-light md:text-4xl">{c.valeur}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-white/70">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= APPEL À L'ACTION ================= */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal relative isolate overflow-hidden rounded-[2.5rem] bg-ink text-white">
          <Image src={programmesPhares[programmesPhares.length - 1].image} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="-z-20 object-cover opacity-40" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
          <div className="max-w-2xl px-8 py-16 md:px-14 md:py-20">
            <Etiquette clair>Rejoignez-nous</Etiquette>
            <h2 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Rejoignez un programme <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">WomanCode.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Participante, ambassadrice ou partenaire : écrivez-nous pour connaître les prochaines sessions.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl">
                Nous contacter <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <Link href="/partenaires" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
                Devenir partenaire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
