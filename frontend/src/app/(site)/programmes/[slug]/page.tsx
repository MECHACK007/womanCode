import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Check } from "@/components/ui";
import { notFound } from "next/navigation";
import { getProgrammes } from "@/lib/content";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";

// Pages générées au build pour les programmes connus, puis à la demande pour les
// nouveaux programmes créés dans l'admin ; rafraîchies à chaque enregistrement.
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getProgrammes()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProgrammes()).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: p.nom,
    description: [p.accroche, p.paragraphes[0]].filter(Boolean).join(" "),
    path: `/programmes/${p.slug}`,
    image: p.image,
  });
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const programmesPhares = await getProgrammes();
  const index = programmesPhares.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();

  const p = programmesPhares[index];
  const prev = programmesPhares[(index - 1 + programmesPhares.length) % programmesPhares.length];
  const next = programmesPhares[(index + 1) % programmesPhares.length];
  const autres = programmesPhares.filter((x) => x.slug !== p.slug);

  const num = (i: number) => String(i + 1).padStart(2, "0");
  const d = (v: string) => ({ "--d": v }) as React.CSSProperties;

  return (
    <>
      {/* ================= HÉROS CINÉMA ================= */}
      <section className="relative isolate -mt-20 flex min-h-[88svh] items-end overflow-hidden bg-ink text-white">
        <Image src={p.image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-32 pt-36 md:pb-40 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <BackButton href="/programmes" label="Tous les programmes" light className="fade-up mb-8" style={d("0.05s")} />
            <p className="fade-up mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={d("0.12s")}>
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Programme {num(index)} / {num(programmesPhares.length - 1)}
            </p>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={d("0.2s")}>{p.nom}</h1>
            <p className="fade-up mt-6 max-w-2xl text-xl leading-relaxed text-white/85" style={d("0.35s")}>{p.accroche}</p>
            <div className="fade-up mt-9 flex flex-wrap gap-4" style={d("0.5s")}>
              <Link href="/contact" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
                Rejoindre le programme <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <a href="#presentation" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
                En savoir plus
              </a>
            </div>
          </div>
          {p.chiffre && (
            <div className="fade-up lg:col-span-4" style={d("0.6s")}>
              <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
                <p className="font-display text-6xl font-bold leading-none tracking-tight text-brand-light">{p.chiffre.valeur}</p>
                <p className="mt-3 font-semibold">{p.chiffre.libelle}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{p.chiffre.detail}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= CONTENU ================= */}
      <section id="presentation" className="relative z-10 -mt-20 scroll-mt-24 px-4 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          <article className="fade-up rounded-[2.25rem] bg-white p-8 shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 md:p-12 lg:col-span-8 lg:self-start" style={d("0.65s")}>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand">
              <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" /> Présentation
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              {p.nom}, <span className="text-brand">en bref.</span>
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {p.paragraphes.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>

            {p.liste && (
              <div className="mt-10 border-t border-black/5 pt-10">
                {p.listeTitre && <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">{p.listeTitre}</h3>}
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {p.liste.map((item, k) => (
                    <li key={item} className="group flex items-center gap-3 rounded-2xl bg-soft p-4 font-medium text-ink/90 ring-1 ring-brand/10 transition hover:bg-white hover:shadow-lg hover:shadow-brand/10">
                      <span className="gradient-brand grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-md shadow-brand/25 transition group-hover:rotate-6">
                        <Check />
                      </span>
                      <span className="min-w-0 flex-1">{item}</span>
                      <span className="font-display text-xs font-bold text-ink/25">{num(k)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {p.note && <p className="mt-8 border-l-4 border-brand-light pl-5 text-lg italic text-muted">{p.note}</p>}

            <figure className="group relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-brand/10">
              <Image src={p.image} alt={`Programme ${p.nom}`} fill sizes="(min-width: 1024px) 680px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/60 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-md">{p.nom} · WomanCode</figcaption>
            </figure>
          </article>

          {/* ---------- Barre latérale ---------- */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="fade-up relative isolate overflow-hidden rounded-[2rem] bg-ink p-8 text-white" style={d("0.75s")}>
              <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-brand/50 blur-3xl" />
              <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-20" />
              <h2 className="font-display text-2xl font-bold leading-tight">
                Rejoindre <span className="text-brand-light">{p.nom}</span>
              </h2>
              <p className="mt-3 text-white/75">Vous souhaitez participer, devenir partenaire ou soutenir ce programme ? Écrivez-nous.</p>
              <Link href="/contact" className="gradient-brand group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl">
                Nous contacter <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <Link href="/don" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold transition hover:bg-white hover:text-ink">
                Soutenir le programme
              </Link>
            </div>

            <nav aria-label="Autres programmes" className="rounded-[2rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5">
              <h2 className="px-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">Autres programmes</h2>
              <ul className="mt-3 space-y-1">
                {autres.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/programmes/${a.slug}`} className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-soft">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                        <Image src={a.image} alt="" fill sizes="48px" className="object-cover transition duration-500 group-hover:scale-110" />
                      </span>
                      <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-ink transition group-hover:text-brand">{a.nom}</span>
                      <span className="text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-brand"><Arrow /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      {/* ================= PRÉCÉDENT / SUIVANT ================= */}
      <nav aria-label="Navigation entre programmes" className="px-4 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2">
          {[
            { prog: prev, sens: "Programme précédent", droite: false },
            { prog: next, sens: "Programme suivant", droite: true },
          ].map(({ prog, sens, droite }) => (
            <Link
              key={sens}
              href={`/programmes/${prog.slug}`}
              className={`group relative isolate flex min-h-48 flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-7 text-white shadow-[0_24px_60px_-30px_rgba(18,38,27,0.5)] ${droite ? "items-end text-right" : ""}`}
            >
              <Image src={prog.image} alt="" fill sizes="(min-width: 640px) 560px, 100vw" className="-z-20 object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-40" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <span className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-light ${droite ? "flex-row-reverse" : ""}`}>
                <span className={`transition ${droite ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"}`}>{droite ? <Arrow /> : <Arrow left />}</span> {sens}
              </span>
              <span className="mt-2 font-display text-2xl font-bold leading-tight">{prog.nom}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
