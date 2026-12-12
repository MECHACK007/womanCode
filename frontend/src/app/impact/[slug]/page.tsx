import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedNumber from "@/components/AnimatedNumber";
import { Arrow, CtaBanner } from "@/components/ui";
import { chiffres, getChiffre } from "@/lib/chiffres";
import { programmesPhares } from "@/lib/programmes";

export const dynamicParams = false;

export function generateStaticParams() {
  return chiffres.map((c) => ({ slug: c.slug }));
}

const fmt = (n: number) => n.toLocaleString("fr-FR");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getChiffre(slug);
  if (!c) return {};
  return {
    title: `${fmt(c.valeur)}+ ${c.libelle}`,
    description: c.accroche,
    alternates: { canonical: `/impact/${c.slug}` },
    openGraph: { images: [c.image] },
  };
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
      <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export default async function ChiffrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getChiffre(slug);
  if (!c) notFound();

  const i = chiffres.findIndex((x) => x.slug === c.slug);
  const programmes = c.programmes.map((s) => programmesPhares.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const details = (c.details ?? []).map((s) => getChiffre(s)).filter((d) => d !== undefined);
  // L'accroche reprend souvent le libellé (« Femmes et jeunes filles formées aux… ») :
  // on retire ce doublon pour ne garder que l'explication.
  const sansLibelle = c.accroche.replace(new RegExp(`^${c.libelle}\\s*`, "i"), "");
  const accroche = sansLibelle.charAt(0).toUpperCase() + sansLibelle.slice(1);

  return (
    <>
      {/* ================= HÉROS : le chiffre en géant ================= */}
      <section aria-labelledby="chiffre-titre" className="relative -mt-20 overflow-hidden bg-ink text-white">
        <Image src={c.image} alt={c.imageAlt} fill priority sizes="100vw" className="object-cover opacity-40" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-brand/30 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[max(620px,88svh)] max-w-6xl items-center gap-12 px-4 pb-20 pt-32 lg:grid-cols-12">
          <div className="lg:col-span-7">
          <nav aria-label="Fil d'Ariane" className="fade-up mb-10 text-sm text-white/60" style={{ "--d": "0.05s" } as React.CSSProperties}>
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2 text-white/30">/</span>
            <Link href="/impact" className="hover:text-white">Notre impact</Link>
            <span className="mx-2 text-white/30">/</span>
            <span className="text-white" aria-current="page">{fmt(c.valeur)}+</span>
          </nav>

          <p className="fade-up text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={{ "--d": "0.1s" } as React.CSSProperties}>
            Chiffre {String(i + 1).padStart(2, "0")} / {String(chiffres.length).padStart(2, "0")}
          </p>
          <h1 id="chiffre-titre" className="mt-4">
            <AnimatedNumber
              value={c.valeur}
              suffix="+"
              className="block bg-gradient-to-br from-white via-white to-brand-light bg-clip-text font-display text-[5.5rem] font-bold leading-none tracking-tighter text-transparent sm:text-[8rem] lg:text-[11rem]"
            />
            <span className="fade-up mt-4 block max-w-3xl font-display text-3xl font-bold leading-tight md:text-5xl" style={{ "--d": "0.3s" } as React.CSSProperties}>
              {c.libelle}
            </span>
          </h1>
          <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl" style={{ "--d": "0.45s" } as React.CSSProperties}>
            {accroche}
          </p>
          </div>

          {/* Le détail du chiffre, à droite */}
          {details.length > 0 && (
            <aside aria-label="Dans le détail" className="fade-up lg:col-span-5" style={{ "--d": "0.6s" } as React.CSSProperties}>
              <div className="rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 backdrop-blur-xl md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">Dont</p>
                <ul className="mt-4 divide-y divide-white/10">
                  {details.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/impact/${d.slug}`} className="group flex items-center gap-5 py-5">
                        <AnimatedNumber value={d.valeur} suffix="+" className="w-32 shrink-0 font-display text-4xl font-bold tracking-tight text-white" />
                        <span className="flex-1 font-semibold leading-snug text-white/85">{d.libelle}</span>
                        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:rotate-[-45deg] group-hover:bg-brand-light group-hover:text-ink">
                          <Arrow />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* ================= CE QUE RECOUVRE CE CHIFFRE ================= */}
      <section aria-labelledby="explication-titre" className="mx-auto max-w-6xl px-4 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-6">
            <Kicker>L&apos;histoire derrière le chiffre</Kicker>
            <h2 id="explication-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Ce que recouvre ce chiffre.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              {c.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {c.lien && (
              <Link href={c.lien.href} className="group mt-8 inline-flex items-center gap-3 font-semibold text-ink">
                <span className="border-b-2 border-brand pb-0.5 transition group-hover:text-brand">{c.lien.label}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-brand">
                  <Arrow />
                </span>
              </Link>
            )}
          </div>

          {c.liste && (
            <div className="reveal lg:col-span-6">
              <div className="rounded-[2rem] bg-soft p-8 ring-1 ring-brand/10 md:p-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand">{c.listeTitre}</h3>
                <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                  {c.liste.map((item, k) => (
                    <li key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 font-semibold text-ink shadow-sm ring-1 ring-black/5">
                      <span className="gradient-brand grid h-8 w-8 shrink-0 place-items-center rounded-lg font-display text-xs font-bold text-white">
                        {String(k + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
                {c.note && <p className="mt-6 text-sm leading-relaxed text-muted">{c.note}</p>}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= LES PROGRAMMES DERRIÈRE ================= */}
      <section aria-labelledby="programmes-titre" className="border-t border-black/5 bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker>Sur le terrain</Kicker>
            <h2 id="programmes-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">
              {programmes.length > 1 ? "Les programmes derrière ce chiffre." : "Le programme derrière ce chiffre."}
            </h2>
          </div>
          <Link href="/programmes" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            Tous les programmes <Arrow />
          </Link>
        </div>
        <ul className={`mt-12 grid gap-5 ${programmes.length > 1 ? "sm:grid-cols-2" : ""} ${programmes.length > 2 ? "lg:grid-cols-4" : ""}`}>
          {programmes.map((p) => (
            <li key={p.slug} className="reveal">
              <Link href={`/programmes/${p.slug}`} className={`group relative block overflow-hidden rounded-[2rem] bg-ink text-white ${programmes.length === 1 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[4/5]"}`}>
                <Image src={p.image} alt="" fill sizes={programmes.length === 1 ? "1120px" : "(min-width: 1024px) 270px, 50vw"} className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="text-2xl font-bold">{p.nom}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">{p.accroche}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-light">
                    Découvrir <span className="transition group-hover:translate-x-1"><Arrow /></span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <CtaBanner
        title="Aidez-nous à écrire la suite."
        text="Chaque soutien permet de former plus de femmes et d'atteindre de nouvelles localités."
        href="/don"
        cta="Faire un don"
        secondary={{ href: "/partenaires#devenir-partenaire", label: "Devenir partenaire" }}
      />
    </>
  );
}
