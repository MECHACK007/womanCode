import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/ui";
import { getActualite, getActualites } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await getActualite(slug);
  if (!a) return {};
  return {
    title: a.titreFr,
    description: a.extraitFr ?? `Actualité WomanCode : ${a.titreFr}`,
    alternates: { canonical: `/actualites/${a.slug}` },
    openGraph: { type: "article", title: a.titreFr, ...(a.image ? { images: [{ url: a.image }] } : {}) },
  };
}

// Le contenu vient de l'admin : on l'affiche en texte brut (balises retirées), jamais en HTML,
// pour exclure toute injection de script. Une ligne vide ou un saut de ligne = un paragraphe.
function toParagraphs(text: string) {
  return text
    .replace(/<\/(p|div|h[1-6]|li)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function ActualitePage({ params }: Props) {
  const { slug } = await params;
  const a = await getActualite(slug);
  if (!a) notFound();

  const paragraphes = a.contenuFr ? toParagraphs(a.contenuFr) : [];
  const autres = (await getActualites()).filter((x) => x.slug !== a.slug).slice(0, 3);
  const date = formatDate(a.datePub);

  return (
    <>
      <article>
        <header className="bg-gradient-to-b from-soft to-white">
          <div className="mx-auto max-w-3xl px-4 pb-10 pt-16 md:pt-24">
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-muted">
              <Link href="/" className="hover:text-brand">Accueil</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/actualites" className="hover:text-brand">Actualités</Link>
            </nav>
            {date && <time dateTime={a.datePub ?? undefined} className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{date}</time>}
            <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">{a.titreFr}</h1>
            {a.extraitFr && <p className="mt-5 text-xl leading-relaxed text-muted">{a.extraitFr}</p>}
          </div>
        </header>

        {a.image && (
          <div className="mx-auto max-w-5xl px-4">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-brand/10 shadow-xl shadow-brand/15">
              <Image src={a.image} alt="" fill priority sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover" />
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          {paragraphes.length > 0 ? (
            <div className="space-y-6 text-lg leading-relaxed text-ink/85">
              {paragraphes.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl bg-soft p-6 text-muted ring-1 ring-black/5">
              L&apos;article complet sera bientôt disponible. Pour en savoir plus, n&apos;hésitez pas à{" "}
              <Link href="/contact" className="font-semibold text-brand hover:text-brand-dark">nous contacter</Link>.
            </p>
          )}

          <Link href="/actualites" className="mt-12 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            <Arrow left /> Toutes les actualités
          </Link>
        </div>
      </article>

      {autres.length > 0 && (
        <section aria-labelledby="autres-titre" className="border-t border-black/5 bg-soft py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="autres-titre" className="text-2xl font-bold md:text-3xl">À lire aussi</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {autres.map((x) => (
                <Link key={x.slug} href={`/actualites/${x.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand/10">
                    {x.image && <Image src={x.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-ink group-hover:text-brand">{x.titreFr}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
