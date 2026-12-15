import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { Arrow } from "@/components/ui";
import { getActualites } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { couverture, lireVideo } from "@/lib/video";
import { BadgesMedia, PastilleLecture } from "@/components/ActualiteMedia";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({ title: "Actualités", description: "Les dernières nouvelles de WomanCode : formations, événements, Nana Digital Tour, ambassadrices et partenariats.", path: "/actualites" });

const d = (s: string) => ({ "--d": s }) as React.CSSProperties;

const Calendrier = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </svg>
);

export default async function ActualitesPage() {
  const articles = await getActualites();
  const [une, ...autres] = articles;

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pb-52 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-10">
          <div className="max-w-3xl">
            <BackButton href="/" light className="fade-up mb-8" style={d("0.05s")} />
            <p className="fade-up mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={d("0.12s")}>
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Actualités
            </p>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={d("0.2s")}>
              Ce qui se passe <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">chez WomanCode.</span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={d("0.35s")}>
              Formations, événements, nouvelles ambassadrices et partenariats : suivez la vie de WomanCode.
            </p>
          </div>
          {articles.length > 0 && (
            <p className="fade-up inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-md" style={d("0.5s")}>
              <span className="font-display text-xl font-bold text-brand-light">{articles.length}</span> article{articles.length > 1 ? "s" : ""} publié{articles.length > 1 ? "s" : ""}
            </p>
          )}
        </div>
      </section>

      <section aria-label="Articles" className="relative z-10 -mt-32 px-4 pb-20 md:-mt-36 md:pb-28">
        <div className="mx-auto max-w-6xl">
          {une ? (
            <>
              {/* ---------- Article à la une ---------- */}
              <Link
                href={`/actualites/${une.slug}`}
                className="fade-up group grid overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 lg:grid-cols-12"
                style={d("0.55s")}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand/10 lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]">
                  {couverture(une) && (
                    <Image src={couverture(une)!} alt="" fill priority sizes="(min-width: 1024px) 680px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  )}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  {lireVideo(une.video) && <PastilleLecture grand />}
                  <BadgesMedia a={une} className="absolute bottom-6 left-6" />
                  <span className="gradient-brand absolute left-6 top-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-brand/30">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden="true" /> À la une
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-5">
                  {formatDate(une.datePub) && (
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      <Calendrier /> {formatDate(une.datePub)}
                    </p>
                  )}
                  <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-ink transition group-hover:text-brand md:text-3xl">{une.titreFr}</h2>
                  {une.extraitFr && <p className="mt-4 line-clamp-4 text-lg leading-relaxed text-muted">{une.extraitFr}</p>}
                  <span className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition group-hover:bg-brand">
                    {lireVideo(une.video) ? "Voir la vidéo" : "Lire l\u2019article"} <span className="transition group-hover:translate-x-1"><Arrow /></span>
                  </span>
                </div>
              </Link>

              {/* ---------- Autres articles ---------- */}
              {autres.length > 0 && (
                <>
                  <div className="reveal mt-20 flex items-end justify-between gap-6">
                    <div>
                      <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand">
                        <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" /> Tous les articles
                      </p>
                      <h2 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
                        Les dernières <span className="text-brand">nouvelles.</span>
                      </h2>
                    </div>
                  </div>
                  <ul className={`mt-12 grid gap-6 md:grid-cols-2 ${autres.length === 1 ? "md:max-w-md md:grid-cols-1" : autres.length % 3 === 0 || autres.length > 4 ? "lg:grid-cols-3" : ""}`}>
                    {autres.map((a) => (
                      <li key={a.slug} className="reveal">
                        <Link
                          href={`/actualites/${a.slug}`}
                          className="partner-tile group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15"
                        >
                          <span className="relative block aspect-[16/10] overflow-hidden bg-brand/10">
                            {couverture(a) && (
                              <Image src={couverture(a)!} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                            )}
                            {lireVideo(a.video) && <PastilleLecture />}
                            <BadgesMedia a={a} className="absolute bottom-4 left-4" />
                            {formatDate(a.datePub) && (
                              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur">
                                <span className="text-brand"><Calendrier /></span> {formatDate(a.datePub)}
                              </span>
                            )}
                          </span>
                          <span className="flex flex-1 flex-col p-6">
                            <span className="font-display text-lg font-bold leading-snug text-ink transition group-hover:text-brand">{a.titreFr}</span>
                            {a.extraitFr && <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{a.extraitFr}</span>}
                            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand">
                              Lire la suite <span className="transition group-hover:translate-x-1"><Arrow /></span>
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          ) : (
            <div className="rounded-[2.25rem] bg-white p-12 text-center shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5">
              <p className="font-display text-2xl font-bold text-ink">Aucune actualité pour le moment.</p>
              <p className="mt-2 text-muted">Revenez bientôt !</p>
            </div>
          )}
        </div>
      </section>

      {/* ================= APPEL À L'ACTION ================= */}
      <section className="px-4 pb-20 md:pb-28">
        <div className="reveal relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink px-8 py-14 text-white md:px-14 md:py-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-28 left-1/3 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-balance text-3xl font-bold leading-tight md:text-4xl">
                Une information à <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">partager ?</span>
              </h2>
              <p className="mt-3 text-lg text-white/75">Un événement, un partenariat, une réussite : écrivez-nous.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl">
                Nous contacter <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <Link href="/galerie" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
                Voir la galerie
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
