import type { Metadata } from "next";
import Link from "next/link";
import AmbassadriceCard from "@/components/AmbassadriceCard";
import { Arrow } from "@/components/ui";
import { getAmbassadrices } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Toutes nos ambassadrices",
  description: "Rencontrez toutes les ambassadrices WomanCode : des femmes engagées qui portent la mission dans leur communauté.",
  alternates: { canonical: "/ambassadrices/toutes" },
};

export default async function ToutesLesAmbassadrices() {
  const ambassadrices = await getAmbassadrices();

  return (
    <>
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div className="mx-auto max-w-6xl text-center">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/ambassadrices" className="hover:text-white">Ambassadrices</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-white">Toutes</span>
          </nav>
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
            <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Notre communauté
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Toutes nos <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">ambassadrices</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Entrepreneures, formatrices, créatrices d&apos;emplois : des femmes engagées qui portent la vision de WomanCode dans leur communauté.
          </p>
        </div>
      </section>

      <section className="relative z-10 -mt-28 px-4 pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ambassadrices.map((a) => (
              <li key={a.nom}>
                <AmbassadriceCard nom={a.nom} roleFr={a.roleFr} image={a.image} />
              </li>
            ))}
          </ul>
          <div className="mt-16 text-center">
            <Link href="/ambassadrices" className="group inline-flex items-center gap-2 font-semibold text-brand-dark hover:text-brand">
              <span className="transition group-hover:-translate-x-1"><Arrow left /></span> Retour à la page ambassadrices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
