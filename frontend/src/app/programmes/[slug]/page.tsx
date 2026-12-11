import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, Check } from "@/components/ui";
import { notFound } from "next/navigation";
import { programmesPhares } from "@/lib/programmes";

// Une page statique par programme, générée au build.
export const dynamicParams = false;

export function generateStaticParams() {
  return programmesPhares.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = programmesPhares.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.nom,
    description: `${p.accroche} ${p.paragraphes[0]}`,
    alternates: { canonical: `/programmes/${p.slug}` },
    openGraph: { title: p.nom, description: p.accroche, images: [{ url: p.image, alt: p.nom }] },
  };
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const index = programmesPhares.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();

  const p = programmesPhares[index];
  const prev = programmesPhares[(index - 1 + programmesPhares.length) % programmesPhares.length];
  const next = programmesPhares[(index + 1) % programmesPhares.length];
  const autres = programmesPhares.filter((x) => x.slug !== p.slug);

  return (
    <>
      {/* ---------- EN-TÊTE ---------- */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image src={p.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-white/70">
            <Link href="/" className="hover:text-brand-light">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/programmes" className="hover:text-brand-light">Programmes</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-white">{p.nom}</span>
          </nav>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">
            Programme {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">{p.nom}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/85">{p.accroche}</p>
        </div>
      </section>

      {/* ---------- CONTENU ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold md:text-4xl">Présentation du programme</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {p.paragraphes.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>

            {p.chiffre && (
              <div className="gradient-brand mt-10 flex flex-col gap-4 rounded-3xl p-8 text-white sm:flex-row sm:items-center sm:gap-8">
                <p className="font-display text-5xl font-bold leading-none md:text-6xl">{p.chiffre.valeur}</p>
                <p className="text-lg leading-relaxed text-white/95">
                  <strong className="font-semibold">{p.chiffre.libelle}</strong> {p.chiffre.detail}
                </p>
              </div>
            )}

            {p.liste && (
              <div className="mt-12">
                {p.listeTitre && <h2 className="text-2xl font-bold md:text-3xl">{p.listeTitre}</h2>}
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {p.liste.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-2xl bg-soft p-4 font-medium text-ink/90 ring-1 ring-black/5">
                      <span className="gradient-brand grid h-8 w-8 shrink-0 place-items-center rounded-full text-white">
                        <Check />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                {p.note && <p className="mt-6 italic text-muted">{p.note}</p>}
              </div>
            )}

            {!p.liste && p.note && <p className="mt-8 italic text-muted">{p.note}</p>}

            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] bg-brand/10 shadow-xl shadow-brand/15">
              <Image src={p.image} alt={`Programme ${p.nom}`} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
            </div>
          </div>

          {/* ---------- BARRE LATÉRALE ---------- */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-soft p-7 ring-1 ring-black/5">
              <h2 className="text-xl font-semibold text-ink">Rejoindre {p.nom}</h2>
              <p className="mt-3 text-muted">
                Vous souhaitez participer, devenir partenaire ou soutenir ce programme ? Écrivez-nous.
              </p>
              <Link href="/contact" className="gradient-brand mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-md shadow-brand/20 transition hover:opacity-90">
                Nous contacter <Arrow />
              </Link>
            </div>

            <nav aria-label="Autres programmes" className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <h2 className="text-xl font-semibold text-ink">Autres programmes</h2>
              <ul className="mt-4 space-y-1">
                {autres.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/programmes/${a.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-ink/85 transition hover:bg-soft hover:text-brand">
                      {a.nom} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/programmes" className="mt-4 inline-flex items-center gap-2 px-3 text-sm font-semibold text-brand hover:text-brand-dark">
                Tous les programmes
              </Link>
            </nav>
          </aside>
        </div>
      </section>

      {/* ---------- PRÉCÉDENT / SUIVANT ---------- */}
      <nav aria-label="Navigation entre programmes" className="border-t border-black/5">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-2">
          <Link href={`/programmes/${prev.slug}`} className="group rounded-2xl p-5 ring-1 ring-black/5 transition hover:bg-soft">
            <span className="flex items-center gap-2 text-sm text-muted"><Arrow left /> Programme précédent</span>
            <span className="mt-1 block font-display text-lg font-semibold text-ink group-hover:text-brand">{prev.nom}</span>
          </Link>
          <Link href={`/programmes/${next.slug}`} className="group rounded-2xl p-5 text-right ring-1 ring-black/5 transition hover:bg-soft">
            <span className="flex items-center justify-end gap-2 text-sm text-muted">Programme suivant <Arrow /></span>
            <span className="mt-1 block font-display text-lg font-semibold text-ink group-hover:text-brand">{next.nom}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
