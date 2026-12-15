import type { Metadata } from "next";
import { Fragment } from "react";
import BackButton from "@/components/BackButton";
import FormulaireTemoignage from "@/components/temoignages/FormulaireTemoignage";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Déposer un témoignage", description: "Racontez votre parcours WomanCode : votre témoignage est relu par l'équipe puis publié sur le site.", path: "/temoignages/deposer" });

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

const ETAPES = [
  { n: 1, titre: "Vous écrivez", texte: "Quelques phrases sur ce que WomanCode a changé pour vous, et une note de 1 à 5 étoiles." },
  { n: 2, titre: "Nous relisons", texte: "L'équipe lit chaque témoignage avant de le publier. Rien n'est mis en ligne sans accord." },
  { n: 3, titre: "Vous êtes publiée", texte: "Vous recevez un e-mail de remerciement dès que votre témoignage apparaît sur le site." },
];

export default function DeposerTemoignagePage() {
  const d = (v: string) => ({ "--d": v }) as React.CSSProperties;

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pb-52 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto max-w-6xl">
          <BackButton href="/temoignages" light label="Témoignages" className="mb-8" />
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
            <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Témoignage
          </p>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <Words text="Racontez-nous" />
            <br />
            <Words text="votre parcours." start={2} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={d("0.5s")}>
            Votre histoire peut donner envie à d&apos;autres femmes de se lancer. Quelques phrases suffisent.
          </p>
        </div>
      </section>

      {/* ================= FORMULAIRE ================= */}
      <section aria-label="Déposer un témoignage" className="relative z-10 -mt-32 px-4 pb-16 md:-mt-36 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <FormulaireTemoignage />
        </div>
      </section>

      {/* ================= COMMENT ÇA MARCHE ================= */}
      <section aria-labelledby="etapes-titre" className="mx-auto max-w-6xl px-4 pb-24 md:pb-32">
        <h2 id="etapes-titre" className="reveal text-center font-display text-3xl font-bold text-ink md:text-4xl">Comment ça marche ?</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {ETAPES.map((e) => (
            <li key={e.n} className="reveal relative rounded-[1.75rem] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5">
              <span className="gradient-brand grid size-12 place-items-center rounded-2xl font-display text-xl font-bold text-white shadow-lg shadow-brand/25">{e.n}</span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{e.titre}</h3>
              <p className="mt-2 leading-relaxed text-muted">{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
