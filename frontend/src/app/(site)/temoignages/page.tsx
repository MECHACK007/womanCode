import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import Pagination from "@/components/Pagination";
import { CtaBanner } from "@/components/ui";
import { getTemoignages } from "@/lib/content";
import BackButton from "@/components/BackButton";
import Link from "next/link";
import Etoiles from "@/components/Etoiles";
import { pageMeta } from "@/lib/seo";

const PAR_PAGE = 10;

const initiales = (nom: string) =>
  nom.split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m.charAt(0).toUpperCase()).join("");

const Guillemets = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9.6 5C5.9 6.3 3.5 9.4 3.5 13.3V19h6.3v-6.3H6.6c.1-2.4 1.6-4.3 4-5.2L9.6 5Zm10.9 0c-3.7 1.3-6.1 4.4-6.1 8.3V19h6.3v-6.3h-3.2c.1-2.4 1.6-4.3 4-5.2L20.5 5Z" />
  </svg>
);

function Avatar({ nom, image, grand = false }: { nom: string; image: string | null; grand?: boolean }) {
  const taille = grand ? "h-20 w-20 text-2xl" : "h-12 w-12 text-sm";
  return image ? (
    <Image src={image} alt="" width={grand ? 80 : 48} height={grand ? 80 : 48} className={`${taille} shrink-0 rounded-full object-cover ring-2 ring-brand-light`} />
  ) : (
    <span className={`gradient-brand grid ${taille} shrink-0 place-items-center rounded-full font-display font-bold text-white`}>{initiales(nom)}</span>
  );
}

export const metadata: Metadata = pageMeta({ title: "Témoignages", description: "Elles racontent leur parcours : les témoignages des participantes et ambassadrices WomanCode.", path: "/temoignages" });

function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <Fragment key={`${w}-${k}`}>
          <span className="hero-reveal">
            <span className={className} style={{ "--i": start + k } as React.CSSProperties}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

export default async function TemoignagesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const tous = await getTemoignages();
  const { page } = await searchParams;
  const total = Math.max(1, Math.ceil(tous.length / PAR_PAGE));
  const courante = Math.min(total, Math.max(1, Math.floor(Number(page)) || 1));
  const liste = tous.slice((courante - 1) * PAR_PAGE, courante * PAR_PAGE);
  const vedette = courante === 1 ? liste[0] : undefined;
  const autres = vedette ? liste.slice(1) : liste;
  const d = (v: string) => ({ "--d": v }) as React.CSSProperties;
  // Note moyenne des témoignages notés (les plus anciens n'ont pas d'étoiles).
  const notes = tous.map((t) => t.note).filter((n): n is number => typeof n === "number" && n >= 1);
  const moyenne = notes.length ? notes.reduce((a, b) => a + b, 0) / notes.length : 0;

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pb-52 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-10">
          <div className="max-w-3xl">
            <BackButton href="/ambassadrices" light className="mb-8" />
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Témoignages
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              <Words text="Elles racontent" />
              <br />
              <Words text="leur parcours." start={2} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={d("0.5s")}>
              Derrière chaque formation, une histoire. Voici ce que WomanCode a changé dans la vie de nos participantes.
            </p>
            <div className="fade-up mt-9" style={d("0.6s")}>
              <Link href="/temoignages/deposer" className="gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/40 transition hover:shadow-xl hover:shadow-brand/50">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg> Déposer un témoignage
              </Link>
            </div>
          </div>
          {tous.length > 0 && (
            <div className="fade-up flex items-center gap-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-5 pr-7 backdrop-blur-xl" style={d("0.6s")}>
              <div className="flex -space-x-3" aria-hidden="true">
                {tous.slice(0, 4).map((t) => (
                  <span key={t.nom} className="rounded-full ring-4 ring-ink"><Avatar nom={t.nom} image={t.image} /></span>
                ))}
              </div>
              <p className="text-sm text-white/75">
                <span className="block font-display text-2xl font-bold text-white">{tous.length}</span> témoignage{tous.length > 1 ? "s" : ""}
              </p>
              {notes.length > 0 && (
                <p className="border-l border-white/15 pl-4 text-sm text-white/75">
                  <span className="flex items-baseline gap-1 font-display text-2xl font-bold text-white">
                    {moyenne.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}<span className="text-sm font-medium text-white/60">/5</span>
                  </span>
                  <Etoiles note={moyenne} taille={14} vide="text-white/20" />
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ================= TÉMOIGNAGES ================= */}
      <section id="liste" aria-label="Témoignages" className="relative z-10 -mt-32 scroll-mt-28 px-4 pb-20 md:-mt-36 md:pb-28">
        <div className="mx-auto max-w-6xl">
          {vedette && (
            <figure className="fade-up relative isolate grid overflow-hidden rounded-[2.25rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 md:grid-cols-12" style={d("0.55s")}>
              <figcaption className="gradient-brand relative flex flex-col items-start justify-end gap-4 overflow-hidden p-8 text-white md:col-span-4 md:p-10">
                <span aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ring-1 ring-white/25">Témoignage à la une</span>
                {vedette.note ? <Etoiles note={vedette.note} taille={20} vide="text-white/25" /> : null}
                <Avatar nom={vedette.nom} image={vedette.image} grand />
                <span>
                  <span className="block font-display text-xl font-bold">{vedette.nom}</span>
                  {vedette.roleFr && <span className="mt-0.5 block text-sm text-white/80">{vedette.roleFr}</span>}
                </span>
              </figcaption>
              <blockquote className="relative flex items-center p-8 md:col-span-8 md:p-14">
                <span className="absolute left-8 top-8 text-brand/15 md:left-14 md:top-10"><Guillemets size={64} /></span>
                <p className="relative font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">{vedette.temoignageFr}</p>
              </blockquote>
            </figure>
          )}

          {autres.length > 0 && (
            <ul className={`columns-1 gap-6 md:columns-2 lg:columns-3 [&>li]:mb-6 ${vedette ? "mt-6" : ""}`}>
              {autres.map((t) => (
                <li key={t.nom} className="reveal break-inside-avoid">
                  <figure className="partner-tile group relative flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                    <span className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand transition duration-500 group-hover:bg-brand group-hover:text-white">
                        <Guillemets size={20} />
                      </span>
                      {t.note ? <Etoiles note={t.note} taille={16} /> : null}
                    </span>
                    <blockquote className="mt-5 leading-relaxed text-ink/85">{t.temoignageFr}</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-black/5 pt-5">
                      <Avatar nom={t.nom} image={t.image} />
                      <span>
                        <span className="block font-semibold text-ink">{t.nom}</span>
                        {t.roleFr && <span className="block text-sm text-muted">{t.roleFr}</span>}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}

          {tous.length === 0 && (
            <p className="rounded-[2.25rem] bg-white p-12 text-center text-lg text-muted shadow-xl ring-1 ring-black/5">Les premiers témoignages arrivent bientôt.</p>
          )}

          {total > 1 && <Pagination courante={courante} total={total} base="/temoignages" anchor="#liste" />}
        </div>
      </section>

      <CtaBanner
        title="Écrivez la suite de votre histoire."
        text="Rejoignez un programme WomanCode et devenez, à votre tour, une source d'inspiration."
        href="/programmes"
        cta="Découvrir nos programmes"
        secondary={{ href: "/temoignages/deposer", label: "Partager mon témoignage" }}
      />
    </>
  );
}
