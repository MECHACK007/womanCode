import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner, PageHero } from "@/components/ui";
import { getTemoignages } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Témoignages",
  description: "Elles racontent leur parcours : les témoignages des participantes et ambassadrices WomanCode.",
  alternates: { canonical: "/temoignages" },
};

export default async function TemoignagesPage() {
  const temoignages = await getTemoignages();

  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "Témoignages" }]}
        eyebrow="Témoignages"
        title="Elles racontent"
        highlight="leur parcours"
        intro="Derrière chaque formation, une histoire. Voici ce que WomanCode a changé dans la vie de nos participantes."
      />

      <section aria-label="Témoignages" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="columns-1 gap-6 md:columns-2 [&>*]:mb-6">
          {temoignages.map((t) => (
            <figure key={t.nom} className="reveal flex break-inside-avoid flex-col rounded-3xl bg-soft p-8 ring-1 ring-black/5">
              <svg width="36" height="36" viewBox="0 0 24 24" className="text-brand-light" fill="currentColor" aria-hidden="true">
                <path d="M7.2 6C4.9 7.4 3.5 9.7 3.5 12.6V18h6v-6h-3c0-1.9.9-3.3 2.6-4.3L7.2 6Zm10 0c-2.3 1.4-3.7 3.7-3.7 6.6V18h6v-6h-3c0-1.9.9-3.3 2.6-4.3L17.2 6Z" />
              </svg>
              <blockquote className="mt-4 text-lg leading-relaxed text-ink/85">{t.temoignageFr}</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {t.image && (
                  <Image src={t.image} alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-white" />
                )}
                <div>
                  <p className="font-semibold text-ink">{t.nom}</p>
                  {t.roleFr && <p className="text-sm text-muted">{t.roleFr}</p>}
                </div>
              </figcaption>
            </figure>
          ))}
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
