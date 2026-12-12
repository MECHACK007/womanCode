import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import Pagination from "@/components/Pagination";
import { CtaBanner } from "@/components/ui";
import { getTemoignages } from "@/lib/content";

const PAR_PAGE = 10;

export const metadata: Metadata = {
  title: "Témoignages",
  description: "Elles racontent leur parcours : les témoignages des participantes et ambassadrices WomanCode.",
  alternates: { canonical: "/temoignages" },
};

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

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-40 pt-36 text-white md:pb-48 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <span aria-hidden="true" className="float-slow pointer-events-none absolute right-[8%] top-24 -z-10 font-display text-[22rem] leading-none text-white/[0.04]">&rdquo;</span>
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Fil d'Ariane" className="mb-8 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/ambassadrices" className="hover:text-white">La communauté</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-white">Témoignages</span>
          </nav>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
            <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Témoignages
          </p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <Words text="Elles racontent" />
            <br />
            <Words text="leur parcours" start={2} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.5s" } as React.CSSProperties}>
            Derrière chaque formation, une histoire. Voici ce que WomanCode a changé dans la vie de nos participantes.
          </p>
        </div>
      </section>

      {/* ================= LISTE ================= */}
      <section id="liste" aria-label="Témoignages" className="relative z-10 -mt-24 scroll-mt-28 px-4 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {liste.map((t, i) => {
              const vedette = courante === 1 && i === 0;
              const sombre = vedette || (i + (courante === 1 ? 0 : 1)) % 4 === 3;
              return (
                <figure
                  key={t.nom}
                  className={`reveal relative flex flex-col overflow-hidden rounded-[2rem] p-8 shadow-xl md:p-10 ${vedette ? "md:col-span-2 md:p-14" : ""} ${vedette ? "gradient-brand text-white shadow-brand/30" : sombre ? "bg-ink text-white shadow-ink/20" : "bg-white ring-1 ring-black/5"}`}
                >
                  <span aria-hidden="true" className={`absolute -right-2 -top-10 font-display text-[12rem] leading-none ${sombre ? "text-white/5" : "text-brand/10"}`}>&rdquo;</span>
                  <blockquote className={`relative flex-1 leading-relaxed ${vedette ? "text-xl md:text-3xl md:leading-snug" : "text-lg"} ${sombre ? "text-white/95" : "text-ink/85"}`}>
                    &laquo;&nbsp;{t.temoignageFr}&nbsp;&raquo;
                  </blockquote>
                  <figcaption className="relative mt-8 flex items-center gap-4">
                    {t.image ? (
                      <Image src={t.image} alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-brand-light" />
                    ) : (
                      <span className="gradient-brand grid h-16 w-16 place-items-center rounded-full text-xl font-bold text-white">{t.nom.charAt(0)}</span>
                    )}
                    <div>
                      <p className="font-semibold">{t.nom}</p>
                      {t.roleFr && <p className={`text-sm ${vedette ? "text-white/80" : sombre ? "text-brand-light" : "text-muted"}`}>{t.roleFr}</p>}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <Pagination courante={courante} total={total} base="/temoignages" anchor="#liste" />
        </div>
      </section>

      <CtaBanner
        title="Écrivez la suite de votre histoire."
        text="Rejoignez un programme WomanCode et devenez, à votre tour, une source d'inspiration."
        href="/programmes"
        cta="Découvrir nos programmes"
        secondary={{ href: "/contact", label: "Partager mon témoignage" }}
      />
    </>
  );
}
