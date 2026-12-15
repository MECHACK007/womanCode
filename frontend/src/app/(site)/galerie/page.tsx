import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import GalleryGrid from "@/components/GalleryGrid";
import Pagination from "@/components/Pagination";
import { CtaBanner } from "@/components/ui";
import { getGalerie } from "@/lib/content";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

const PAR_PAGE = 20;

export const metadata: Metadata = pageMeta({ title: "Galerie", description: "La communauté WomanCode en images : formations, ateliers, conférences et moments partagés.", path: "/galerie" });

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

export default async function GaleriePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  // Une même photo saisie plusieurs fois dans l'administration n'apparaît qu'une fois.
  const vues = new Set<string>();
  const toutes = (await getGalerie()).filter((p) => !vues.has(p.image) && vues.add(p.image));
  const { page } = await searchParams;
  const total = Math.max(1, Math.ceil(toutes.length / PAR_PAGE));
  const courante = Math.min(total, Math.max(1, Math.floor(Number(page)) || 1));
  const photos = toutes.slice((courante - 1) * PAR_PAGE, courante * PAR_PAGE);

  return (
    <>
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-40 pt-36 text-white md:pb-48 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <BackButton href="/" light className="mb-8" />
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Galerie
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              <Words text="La communauté WomanCode" />
              <br />
              <Words text="en images." start={3} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.5s" } as React.CSSProperties}>
              Formations, ateliers, conférences et moments partagés : découvrez WomanCode sur le terrain.
            </p>
            <div className="fade-up mt-9 flex flex-wrap items-center gap-4" style={{ "--d": "0.65s" } as React.CSSProperties}>
              <a href="#photos" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
                Voir les photos
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:translate-y-0.5"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
              </a>
              <span className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-md">
                <span className="font-display text-xl font-bold text-brand-light">{toutes.length}</span> photo{toutes.length > 1 ? "s" : ""} à découvrir
              </span>
            </div>
          </div>

          {/* Mosaïque d'aperçu */}
          <div className="fade-up hidden lg:col-span-5 lg:block" style={{ "--d": "0.6s" } as React.CSSProperties} aria-hidden="true">
            <div className="grid rotate-3 grid-cols-2 gap-3">
              {toutes.slice(0, 4).map((p, i) => (
                <div key={p.image} className={`relative overflow-hidden rounded-[1.5rem] border-4 border-white/10 shadow-2xl shadow-black/40 ${i % 2 === 1 ? "translate-y-8" : ""} ${i < 2 ? "aspect-[4/5]" : "aspect-square"}`}>
                  <Image src={p.image} alt="" fill sizes="240px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="photos" aria-label="Photos" className="relative z-10 -mt-24 scroll-mt-28 px-4 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <GalleryGrid key={courante} photos={photos} variant="mur" />
          {total > 1 && <Pagination courante={courante} total={total} base="/galerie" anchor="#photos" />}
        </div>
      </section>

      <CtaBanner
        title="Vivez l'expérience WomanCode."
        text="Rejoignez nos prochaines formations et nos événements partout au Congo."
        href="/programmes"
        cta="Découvrir nos programmes"
        secondary={{ href: "/actualites", label: "Voir les actualités" }}
      />
    </>
  );
}
