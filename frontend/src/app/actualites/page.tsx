import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import { getActualites } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Actualités",
  description: "Les dernières nouvelles de WomanCode : formations, événements, Nana Digital Tour, ambassadrices et partenariats.",
  alternates: { canonical: "/actualites" },
};

export default async function ActualitesPage() {
  const [une, ...autres] = await getActualites();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Actualités" }]}
        eyebrow="Actualités"
        title="Ce qui se passe"
        highlight="chez WomanCode"
        intro="Formations, événements, nouvelles ambassadrices et partenariats : suivez la vie de WomanCode."
      />

      <section aria-label="Articles" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        {une ? (
          <>
            {/* Article à la une */}
            <Link href={`/actualites/${une.slug}`} className="reveal group grid overflow-hidden rounded-3xl bg-soft ring-1 ring-black/5 transition hover:shadow-xl lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-brand/10 lg:aspect-auto lg:min-h-[22rem]">
                {une.image && (
                  <Image src={une.image} alt="" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                )}
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">À la une</p>
                {formatDate(une.datePub) && <p className="mt-3 text-sm text-muted">{formatDate(une.datePub)}</p>}
                <h2 className="mt-3 text-2xl font-bold leading-snug text-ink group-hover:text-brand md:text-3xl">{une.titreFr}</h2>
                {une.extraitFr && <p className="mt-4 line-clamp-3 text-lg text-muted">{une.extraitFr}</p>}
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
                  Lire l&apos;article <Arrow />
                </span>
              </div>
            </Link>

            {autres.length > 0 && (
              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {autres.map((a) => (
                  <Link key={a.slug} href={`/actualites/${a.slug}`} className="reveal group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand/10">
                      {a.image && (
                        <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                      )}
                    </div>
                    {formatDate(a.datePub) && <p className="mt-4 text-sm text-muted">{formatDate(a.datePub)}</p>}
                    <h2 className="mt-3 text-lg font-semibold leading-snug text-ink group-hover:text-brand">{a.titreFr}</h2>
                    {a.extraitFr && <p className="mt-2 line-clamp-2 text-muted">{a.extraitFr}</p>}
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      Lire la suite <Arrow />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="text-center text-lg text-muted">Aucune actualité pour le moment. Revenez bientôt !</p>
        )}
      </section>
    </>
  );
}
