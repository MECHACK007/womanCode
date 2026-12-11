import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner, PageHero } from "@/components/ui";
import { getGalerie } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Galerie",
  description: "La communauté WomanCode en images : formations, ateliers, conférences et moments partagés.",
  alternates: { canonical: "/galerie" },
};

const DEFAULT_ALT = "Moment de la communauté WomanCode";

export default async function GaleriePage() {
  const photos = await getGalerie();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Galerie" }]}
        eyebrow="Galerie"
        title="La communauté WomanCode"
        highlight="en images"
        intro="Formations, ateliers, conférences et moments partagés : découvrez WomanCode sur le terrain."
      />

      <section aria-label="Photos" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        {/* Mosaïque en colonnes ; chaque photo s'ouvre en grand via une ancre (#photo-n), sans JavaScript.
            Fermer renvoie à la vignette (#vignette-n) pour ne pas perdre sa place dans la page. */}
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          {photos.map((p, i) => (
            <li key={`${p.image}-${i}`} id={`vignette-${i + 1}`} className="reveal scroll-mt-28 break-inside-avoid">
              <a href={`#photo-${i + 1}`} className="group relative block overflow-hidden rounded-2xl bg-brand/10">
                <Image
                  src={p.image}
                  alt={p.titreFr ?? DEFAULT_ALT}
                  width={800}
                  height={i % 3 === 0 ? 1000 : 600}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className={`w-full object-cover transition duration-500 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                />
                {p.titreFr && (
                  <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-sm font-medium text-white transition group-hover:translate-y-0 group-focus-visible:translate-y-0">
                    {p.titreFr}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Visionneuse : visible seulement quand son ancre est ciblée (:target). */}
      {photos.map((p, i) => (
        <div
          key={`lb-${p.image}-${i}`}
          id={`photo-${i + 1}`}
          role="dialog"
          aria-label={p.titreFr ?? DEFAULT_ALT}
          className="fixed inset-0 z-[60] hidden place-items-center bg-ink/90 p-4 target:grid"
        >
          {/* Fond cliquable pour fermer */}
          <a href={`#vignette-${i + 1}`} aria-label="Fermer" className="absolute inset-0" />
          <figure className="relative max-h-full w-full max-w-5xl">
            <Image src={p.image} alt={p.titreFr ?? DEFAULT_ALT} width={1600} height={1067} sizes="100vw" className="mx-auto max-h-[80vh] w-auto rounded-2xl object-contain" />
            {p.titreFr && <figcaption className="mt-4 text-center text-white/85">{p.titreFr}</figcaption>}
          </figure>
          <a href={`#vignette-${i + 1}`} aria-label="Fermer la photo" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg hover:bg-brand-light">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </a>
          {i > 0 && (
            <a href={`#photo-${i}`} aria-label="Photo précédente" className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink hover:bg-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
            </a>
          )}
          {i < photos.length - 1 && (
            <a href={`#photo-${i + 2}`} aria-label="Photo suivante" className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink hover:bg-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
            </a>
          )}
        </div>
      ))}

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
