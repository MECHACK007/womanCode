import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import GalleryGrid from "@/components/GalleryGrid";
import Pagination from "@/components/Pagination";
import { CtaBanner } from "@/components/ui";
import { getGalerie } from "@/lib/content";

export const revalidate = 300;

const PAR_PAGE = 20;

export const metadata: Metadata = {
  title: "Galerie",
  description: "La communauté WomanCode en images : formations, ateliers, conférences et moments partagés.",
  alternates: { canonical: "/galerie" },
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

export default async function GaleriePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const toutes = await getGalerie();
  const { page } = await searchParams;
  const total = Math.max(1, Math.ceil(toutes.length / PAR_PAGE));
  const courante = Math.min(total, Math.max(1, Math.floor(Number(page)) || 1));
  const photos = toutes.slice((courante - 1) * PAR_PAGE, courante * PAR_PAGE);

  return (
    <>
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-40 pt-36 text-white md:pb-48 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Fil d'Ariane" className="mb-8 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-white">Galerie</span>
          </nav>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
            <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Galerie
          </p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <Words text="La communauté WomanCode" />
            <br />
            <Words text="en images" start={3} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.5s" } as React.CSSProperties}>
            Formations, ateliers, conférences et moments partagés : découvrez WomanCode sur le terrain.
          </p>
          <p className="fade-up mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur" style={{ "--d": "0.7s" } as React.CSSProperties}>
            {toutes.length} photo{toutes.length > 1 ? "s" : ""}
          </p>
        </div>
      </section>

      <section id="photos" aria-label="Photos" className="relative z-10 -mt-24 scroll-mt-28 px-4 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <GalleryGrid key={courante} photos={photos} variant="masonry" />
          <Pagination courante={courante} total={total} base="/galerie" anchor="#photos" />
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
