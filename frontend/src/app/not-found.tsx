import type { Metadata } from "next";
import Link from "next/link";
import BandeauCookies from "@/components/BandeauCookies";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";

// Une page d'erreur ne doit jamais apparaître dans Google.
export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

const raccourcis = [
  { href: "/programmes", titre: "Nos programmes", texte: "Academy, Digi'Elle, Nana Digital Tour…" },
  { href: "/actualites", titre: "Actualités", texte: "Les dernières nouvelles de WomanCode" },
  { href: "/temoignages", titre: "Témoignages", texte: "Elles racontent leur parcours" },
  { href: "/contact", titre: "Nous contacter", texte: "Une question ? Écrivez-nous" },
];

// Page 404 globale. La mise en page racine n'a plus d'en-tête ni de pied de page
// (ils sont dans (site)/layout.tsx), on les remet donc ici.
export default function NotFound() {
  const d = (v: string) => ({ "--d": v }) as React.CSSProperties;

  return (
    <>
      <Header />
      <main id="contenu" className="relative isolate flex flex-1 items-center overflow-hidden bg-ink px-4 py-20 text-white md:py-28 [&_.fade-up]:[animation-play-state:running]!">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />

        <div className="mx-auto w-full max-w-4xl text-center">
          {/* Le 404 géant, avec une « balise » de code en clin d'œil à WomanCode */}
          <p aria-hidden="true" className="fade-up font-mono text-sm font-semibold tracking-wide text-brand-light/90 sm:text-base" style={d("0s")}>
            &lt;page introuvable /&gt;
          </p>
          <p
            aria-hidden="true"
            className="fade-up float-slow bg-gradient-to-br from-white via-brand-light to-[#c5eb8a] bg-clip-text font-display text-[8rem] font-extrabold leading-none text-transparent sm:text-[11rem] md:text-[14rem]"
            style={d("0.1s")}
          >
            404
          </p>

          <h1 className="fade-up -mt-2 text-3xl font-extrabold sm:text-4xl md:text-5xl" style={d("0.25s")}>
            Oups, cette page <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">s&apos;est égarée.</span>
          </h1>
          <p className="fade-up mx-auto mt-4 max-w-lg text-lg leading-relaxed text-white/75" style={d("0.4s")}>
            Même les meilleures codeuses se trompent parfois de chemin. Le lien est peut-être erroné, ou la page a été déplacée.
          </p>

          <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3" style={d("0.55s")}>
            <Link href="/" className="gradient-brand inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/40 transition hover:-translate-y-0.5">
              Retour à l&apos;accueil
            </Link>
            <Link href="/contact" className="inline-flex rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">
              Signaler un lien cassé
            </Link>
          </div>

          <p className="fade-up mt-14 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={d("0.7s")}>Ou continuez par ici</p>
          <ul className="fade-up mt-5 grid gap-3 text-left sm:grid-cols-2" style={d("0.8s")}>
            {raccourcis.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur transition hover:border-brand-light/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand-light"
                >
                  <span>
                    <span className="block font-semibold">{r.titre}</span>
                    <span className="block text-sm text-white/65">{r.texte}</span>
                  </span>
                  <span aria-hidden="true" className="text-xl text-brand-light transition group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      {site.bandeauCookies && <BandeauCookies />}
    </>
  );
}
