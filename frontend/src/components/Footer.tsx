import Image from "next/image";
import Link from "next/link";
import CopyrightTrigger from "@/components/CopyrightTrigger";
import { getProgrammes } from "@/lib/content";
import { site } from "@/lib/site";

export default async function Footer() {
  const programmes = await getProgrammes();
  const colonnes = [
    {
      titre: "L'association",
      liens: [
        { path: "/a-propos", label: "À propos" },
        { path: "/bureau", label: "Le bureau" },
        { path: "/impact", label: "Notre impact" },
        { path: "/partenaires", label: "Partenaires" },
        { path: "/faq", label: "FAQ" },
      ],
    },
    {
      titre: "Programmes",
      liens: programmes.map((p) => ({ path: `/programmes/${p.slug}`, label: p.nom })),
    },
    {
      titre: "Communauté",
      liens: [
        { path: "/ambassadrices", label: "Nos ambassadrices" },
        { path: "/temoignages", label: "Témoignages" },
        { path: "/galerie", label: "Galerie" },
        { path: "/actualites", label: "Actualités" },
        { path: "/don", label: "Faire un don" },
        { path: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      {/* Halos et filet lumineux en haut */}
      <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-light/10 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-light/50 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 pt-20">
        {/* ---------- Marque + navigation ---------- */}
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="WomanCode, retour à l'accueil" className="inline-block">
              <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} sizes="140px" className="h-20 w-auto" />
            </Link>
            <p className="mt-7 font-display text-2xl font-bold leading-snug md:text-[1.75rem]">
              Elle code. Elle ose.{" "}
              <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">Elle change le monde.</span>
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-white/60">{site.tagline}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/don" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
                Faire un don
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:translate-x-0.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/contact" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
                Nous rejoindre
              </Link>
            </div>
          </div>

          <nav aria-label="Pied de page" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {colonnes.map((c) => (
              <div key={c.titre}>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">{c.titre}</p>
                <ul className="mt-5 space-y-3">
                  {c.liens.map((l) => (
                    <li key={l.path}>
                      <Link href={l.path} className="group inline-flex items-center text-sm text-white/70 transition hover:text-white">
                        <span aria-hidden="true" className="h-px w-0 bg-brand-light transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* ---------- Barre du bas ---------- */}
        <div className="flex flex-col items-start justify-between gap-4 py-6 text-sm text-white/50 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              <CopyrightTrigger /> {new Date().getFullYear()} {site.name} · {site.contact.city}, {site.contact.country}
            </p>
            {site.legal.conception && (
              <p className="text-xs">
                Conçu par <span className="font-semibold text-white/70">{site.legal.conception}</span>
              </p>
            )}
          </div>
          <nav aria-label="Informations légales" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className="transition hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="transition hover:text-white">Confidentialité</Link>
            <Link href="/cgu" className="transition hover:text-white">CGU</Link>
          </nav>
        </div>
      </div>

      {/* Grand nom en filigrane */}
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[2.5vw] select-none whitespace-nowrap text-center font-display text-[14.5vw] font-extrabold leading-[0.85] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)]"
      >
        WomanCode
      </p>
    </footer>
  );
}
