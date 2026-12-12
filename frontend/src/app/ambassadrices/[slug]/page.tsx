import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Icon } from "@/components/ui";
import { getAmbassadrices } from "@/lib/content";
import { getProfil, slugify } from "@/lib/ambassadrices-profils";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const all = await getAmbassadrices();
  const a = all.find((x) => slugify(x.nom) === slug);
  if (!a) return null;
  return { a, profil: getProfil(slug), autres: all.filter((x) => x !== a) };
}

export async function generateStaticParams() {
  const all = await getAmbassadrices();
  return all.map((a) => ({ slug: slugify(a.nom) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await load(slug);
  if (!d) return {};
  const nom = d.profil?.nom ?? d.a.nom;
  return {
    title: `${nom} — Ambassadrice WomanCode`,
    description: d.profil?.histoire[0]?.slice(0, 160) ?? `${nom}, ambassadrice WomanCode.`,
    alternates: { canonical: `/ambassadrices/${slug}` },
  };
}

const icones: Record<string, string> = {
  Instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5v.01",
  Facebook: "M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z",
  TikTok: "M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.3 2.4 1.9 4 4.5 4.2",
};

export default async function AmbassadriceProfil({ params }: Props) {
  const { slug } = await params;
  const d = await load(slug);
  if (!d) notFound();
  const { a, profil: p, autres } = d;
  const nom = p?.nom ?? a.nom;
  const titre = p?.titre ?? a.roleFr ?? "Ambassadrice WomanCode";

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute -left-40 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-light/20 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-32 md:pb-28 md:pt-40">
          <Link href="/ambassadrices" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-light hover:text-white">
            <span className="transition group-hover:-translate-x-1"><Arrow left /></span> Retour aux ambassadrices
          </Link>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div aria-hidden="true" className="gradient-brand absolute -inset-3 -rotate-3 rounded-[2.5rem] opacity-70" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] bg-brand/20 shadow-2xl shadow-black/40">
                  {a.image && <Image src={a.image} alt={`Portrait de ${nom}`} fill priority sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-top" />}
                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-[0.7rem] font-extrabold uppercase tracking-widest text-brand-dark shadow-lg">
                    Ambassadrice WomanCode
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
                <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> {titre}
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{nom}</h1>
              <p className="mt-5 text-lg font-medium text-white/80">{p?.metier ?? a.roleFr}</p>
              {p?.lieu && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                  <Icon d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" size={16} /> {p.lieu}
                </p>
              )}
              {p?.citation && (
                <figure className="relative mt-8 rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur md:p-9">
                  <svg aria-hidden="true" width="34" height="26" viewBox="0 0 56 44" className="text-brand-light"><path fill="currentColor" d="M0 44V27C0 12 8 3 22 0l3 6c-8 3-12 9-12 16h11v22H0Zm31 0V27C31 12 39 3 53 0l3 6c-8 3-12 9-12 16h11v22H31Z" /></svg>
                  <blockquote className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{p.citation}</blockquote>
                  <figcaption className="mt-4 text-sm font-bold text-brand-light">— {nom}</figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= HISTOIRE ================= */}
      {p && (
        <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-3">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand">
                <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Portrait
              </p>
              <h2 className="text-3xl font-extrabold md:text-5xl">Son histoire</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
                {p.histoire.map((t, i) => (
                  <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:text-brand" : ""}>{t}</p>
                ))}
              </div>
              <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-muted">Ses domaines</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {p.domaines.map((dm) => (
                  <li key={dm} className="rounded-full bg-soft px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark ring-1 ring-brand/20">{dm}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-6 lg:col-span-2">
              <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-xl">
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/30 blur-2xl" />
                <h3 className="relative text-2xl font-extrabold text-brand-light">Ses initiatives</h3>
                <ul className="relative mt-5 space-y-5">
                  {p.initiatives.map((i) => (
                    <li key={i.nom} className="flex gap-3">
                      <span className="gradient-brand mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"><Icon d="m5 12 5 5L20 7" size={13} /></span>
                      <div>
                        <p className="font-bold">{i.nom}</p>
                        {i.texte && <p className="mt-1 text-sm leading-relaxed text-white/70">{i.texte}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-black/5">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted">Retrouvez-la en ligne</p>
                <ul className="mt-5 space-y-3">
                  {p.reseaux.map((r) => {
                    const inner = (
                      <>
                        <span className="flex items-center gap-3 font-bold text-ink">
                          {icones[r.nom] && <span className="text-brand"><Icon d={icones[r.nom]} size={18} /></span>}
                          {r.nom}
                        </span>
                        <span className="flex items-center gap-2 text-sm text-muted">{r.label}{r.url && <span className="text-brand"><Arrow /></span>}</span>
                      </>
                    );
                    return (
                      <li key={r.nom + r.label}>
                        {r.url ? (
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl bg-soft px-5 py-4 transition hover:bg-brand/10">{inner}</a>
                        ) : (
                          <div className="flex items-center justify-between rounded-2xl bg-soft px-5 py-4">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= LES AUTRES ================= */}
      {autres.length > 0 && (
        <section className="bg-soft py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-extrabold md:text-4xl">Les autres ambassadrices</h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {autres.map((o) => {
                const op = getProfil(slugify(o.nom));
                return (
                  <li key={o.nom}>
                    <Link href={`/ambassadrices/${slugify(o.nom)}`} className="group flex items-center gap-5 rounded-3xl bg-white p-4 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl">
                      <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-brand/10">
                        {o.image && <Image src={o.image} alt="" fill sizes="80px" className="object-cover object-top" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold text-ink">{op?.nom ?? o.nom}</span>
                        <span className="block text-sm text-brand-dark">{op?.titre ?? o.roleFr}</span>
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-soft text-brand-dark transition group-hover:bg-brand group-hover:text-white"><Arrow /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="gradient-brand relative isolate overflow-hidden rounded-[2.5rem] px-6 py-14 text-center text-white md:px-14 md:py-20">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">Rejoindre le réseau des ambassadrices</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90">
            Vous partagez les valeurs de WomanCode et souhaitez porter ce mouvement dans votre ville ? Écrivez-nous.
          </p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
            Nous écrire <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
