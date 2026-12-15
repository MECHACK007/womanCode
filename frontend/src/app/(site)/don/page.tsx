import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import ContactForm from "@/components/ContactForm";
import { Arrow, Icon } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { site } from "@/lib/site";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = pageMeta({ title: "Faire un don", description: "Soutenez WomanCode : chaque contribution finance des formations et du matériel pour les femmes et les jeunes filles au Congo.", path: "/don" });

// ---------- Données de la page ----------

const usages = [
  { titre: "Des sessions de formation", texte: "aux métiers du numérique pour les femmes et les jeunes filles.", href: "/impact/femmes-formees", cta: "Voir l'impact", icon: "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5" },
  { titre: "Du matériel informatique", texte: "pour que chaque participante puisse pratiquer sur un ordinateur.", href: "#formulaire", cta: "Offrir du matériel", icon: "M4 5h16v10H4V5Zm-2 14h20M9 19l1-4h4l1 4" },
  { titre: "Le Nana Digital Tour", texte: "et ses étapes dans de nouvelles villes du Congo.", href: "/impact/nana-digital-tour", cta: "Voir l'impact", icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
  { titre: "Les futures ambassadrices", texte: "accompagnées pour porter le changement dans leurs communautés.", href: "/impact/ambassadrices", cta: "Voir l'impact", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

const facons = [
  { titre: "Don financier", texte: "Contribuez au financement des formations et des programmes.", icon: "M12 2v20m5-17H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
  { titre: "Don de matériel", texte: "Ordinateurs, tablettes, vidéoprojecteurs : offrez-leur une seconde vie utile.", icon: "M4 5h16v10H4V5Zm-2 14h20M9 19l1-4h4l1 4" },
  { titre: "Don de compétences", texte: "Devenez formatrice, formateur ou mentor bénévole sur votre domaine d'expertise.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

const etapes = [
  { titre: "Vous nous écrivez", texte: "Indiquez le type de don et, si vous le souhaitez, le montant envisagé." },
  { titre: "Nous vous recontactons", texte: "Notre équipe revient vers vous rapidement avec les modalités pour finaliser votre don." },
  { titre: "Votre don agit", texte: "Il devient formations, matériel et accompagnement pour les femmes et les jeunes filles." },
];

function Kicker({ children, light = false, center = false }: { children: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${center ? "justify-center" : ""} ${light ? "text-brand-light" : "text-brand"}`}>
      <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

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

export default function DonPage() {
  return (
    <>
      {/* ================= HÉROS : la porte qui s'ouvre ================= */}
      <section aria-labelledby="don-titre" className="relative -mt-20 overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-brand/30 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-1/4 h-[24rem] w-[24rem] rounded-full bg-brand-light/20 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[max(700px,100svh)] max-w-6xl items-center gap-14 px-4 pb-20 pt-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BackButton href="/" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md" style={{ "--d": "0.1s" } as React.CSSProperties}>
              <span className="heart-beat text-brand-light" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.4A5.3 5.3 0 0 1 12 5.6a5.3 5.3 0 0 1 9.6 6C19.5 16.4 12 21 12 21Z" /></svg>
              </span>
              Faire un don
            </p>
            <h1 id="don-titre" className="mt-7 text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4rem]">
              <Words text="Votre soutien" />
              <br />
              <Words text="peut" start={2} />{" "}
              <Words text="ouvrir une porte." start={3} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl" style={{ "--d": "0.6s" } as React.CSSProperties}>
              Chaque contribution finance des formations et du matériel pour les femmes et les jeunes filles. Ensemble, faisons
              du numérique un droit pour toutes.
            </p>
            <div className="fade-up mt-10 flex flex-wrap gap-4" style={{ "--d": "0.75s" } as React.CSSProperties}>
              <Link href="/don/payer" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/50">
                Je fais un don
                <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </Link>
              <Link href="/impact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
                Voir notre impact
              </Link>
            </div>
          </div>

          {/* Image derrière une porte qui s'ouvre */}
          <div className="relative lg:col-span-6">
            <div className="door relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/40 lg:max-w-none">
              <Image
                src="/assets/img/community/don.jpg"
                alt="Des jeunes filles sourient devant un ordinateur pendant une formation au codage"
                fill
                priority
                sizes="(min-width: 1024px) 540px, 90vw"
                className="door-img object-cover object-right"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <span aria-hidden="true" className="door-leaf door-leaf--l" />
              <span aria-hidden="true" className="door-leaf door-leaf--r" />
            </div>

            {/* Cartes flottantes */}
            <div className="float-slow absolute -left-2 bottom-10 rounded-2xl border border-white/15 bg-ink/70 px-5 py-4 shadow-2xl backdrop-blur-xl sm:-left-8">
              <AnimatedNumber value={2500} suffix="+" className="block font-display text-3xl font-bold text-brand-light" />
              <p className="text-sm text-white/75">femmes formées depuis 2019</p>
            </div>
            <div className="float-slow absolute -right-2 top-10 grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand shadow-2xl sm:-right-6" style={{ animationDelay: "-3s" }} aria-hidden="true">
              <span className="heart-beat">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.4A5.3 5.3 0 0 1 12 5.6a5.3 5.3 0 0 1 9.6 6C19.5 16.4 12 21 12 21Z" /></svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= À QUOI SERT VOTRE DON ================= */}
      <section aria-labelledby="usage-titre" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>À quoi sert votre don</Kicker>
            <h2 id="usage-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">
              Un impact <span className="text-brand">direct</span> sur le terrain.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted lg:col-span-5">
            Depuis 2019, plus de 2 500 femmes et jeunes filles ont été formées. Votre soutien permet de financer :
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {usages.map((u, i) => {
            const contenu = (
              <>
                <span aria-hidden="true" className="gradient-brand absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="relative flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand transition duration-500 group-hover:rotate-6 group-hover:bg-white/20 group-hover:text-white">
                    <Icon d={u.icon} size={26} />
                  </span>
                  <span className="font-display text-sm font-bold text-ink/25 transition group-hover:text-white/60">0{i + 1}</span>
                </span>
                <h3 className="relative mt-8 text-xl font-bold text-ink transition group-hover:text-white">{u.titre}</h3>
                <p className="relative mt-2 flex-1 leading-relaxed text-muted transition group-hover:text-white/90">{u.texte}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition group-hover:text-white">
                  {u.cta} <span className="transition group-hover:translate-x-1"><Arrow /></span>
                </span>
              </>
            );
            const cls = "group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/25";
            return (
              <li key={u.titre} className="reveal">
                {u.href.startsWith("#") ? <a href={u.href} className={cls}>{contenu}</a> : <Link href={u.href} className={cls}>{contenu}</Link>}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ================= TROIS FAÇONS DE DONNER ================= */}
      <section aria-labelledby="facons-titre" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-brand/30 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Kicker light center>Comment donner</Kicker>
            <h2 id="facons-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Trois façons de soutenir WomanCode.</h2>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {facons.map((f, i) => (
              <li key={f.titre} className="reveal">
                <Link
                  href={f.titre === "Don financier" ? "/don/payer" : "#formulaire"}
                  className="glow-card group relative flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-brand-light/50 hover:bg-white/[0.08] md:p-10"
                >
                  <span className="font-display text-sm font-bold text-brand-light">0{i + 1}</span>
                  <span className="gradient-brand mt-6 grid h-16 w-16 place-items-center rounded-2xl text-white shadow-lg shadow-brand/40 transition duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon d={f.icon} size={30} />
                  </span>
                  <h3 className="mt-8 text-2xl font-bold">{f.titre}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/70">{f.texte}</p>
                  <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold transition duration-300 group-hover:bg-brand-light group-hover:text-ink">
                    Je choisis <span className="transition group-hover:translate-x-1"><Arrow /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= COMMENT ÇA SE PASSE ================= */}
      <section aria-labelledby="etapes-titre" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="reveal max-w-2xl">
          <Kicker>En trois étapes</Kicker>
          <h2 id="etapes-titre" className="text-4xl font-bold leading-[1.1] md:text-5xl">Comment ça se passe ?</h2>
        </div>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute left-8 right-8 top-8 hidden h-0.5 bg-gradient-to-r from-brand via-brand-light to-brand/20 md:block" />
          {etapes.map((e, i) => (
            <li key={e.titre} className="reveal relative">
              <span className="gradient-brand relative grid h-16 w-16 place-items-center rounded-full font-display text-xl font-bold text-white shadow-lg shadow-brand/30 ring-8 ring-white">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-bold text-ink">{e.titre}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-muted">{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ================= FORMULAIRE ================= */}
      <section id="formulaire" aria-labelledby="form-titre" className="scroll-mt-24 px-4 pb-24 md:pb-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-dark via-brand to-brand-light p-2">
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/3 h-80 w-80 rounded-full bg-white/10" />
          <div className="relative grid gap-10 p-6 md:p-10 lg:grid-cols-5 lg:gap-12 lg:p-12">
            <div className="text-white lg:col-span-2">
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-white/90"><span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Je soutiens WomanCode</p>
              <h2 id="form-titre" className="text-3xl font-bold leading-tight md:text-4xl">Faites-nous part de votre don.</h2>
              <p className="mt-4 leading-relaxed text-white/85">
                Indiquez le type de don et, si vous le souhaitez, le montant envisagé. Notre équipe vous recontacte rapidement
                avec les modalités pour le finaliser.
              </p>

              <figure className="mt-10 rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                <svg aria-hidden="true" width="36" height="28" viewBox="0 0 56 44" className="text-white/60"><path fill="currentColor" d="M0 44V27C0 12 8 3 22 0l3 6c-8 3-12 9-12 16h11v22H0Zm31 0V27C31 12 39 3 53 0l3 6c-8 3-12 9-12 16h11v22H31Z" /></svg>
                <blockquote className="mt-3 font-medium leading-relaxed">
                  Mon objectif est simple : qu&apos;aucune femme congolaise ne pense que la technologie n&apos;est pas pour elle.
                </blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-white/75">— {wtm.auteur.nom}, présidente</figcaption>
              </figure>

              <p className="mt-8 text-sm text-white/85">Vous pouvez aussi nous joindre directement :</p>
              <div className="mt-3 flex flex-col gap-2">
                <CopierContact valeur={site.contact.email} quoi="l'adresse e-mail" className="inline-flex w-fit items-center gap-2 font-semibold hover:underline">
                  <Icon d="M4 6h16v12H4V6Zm0 0 8 7 8-7" size={18} /> {site.contact.email}
                </CopierContact>
                <CopierContact valeur={site.contact.phoneLabel} quoi="le numéro de téléphone" className="inline-flex w-fit items-center gap-2 font-semibold hover:underline">
                  <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" size={18} /> {site.contact.phoneLabel}
                </CopierContact>
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-2xl md:p-10 lg:col-span-3">
              <p className="font-display text-2xl font-bold text-ink">Votre proposition</p>
              <p className="mt-2 text-muted">Tous les champs sont obligatoires, sauf le téléphone.</p>
              <div className="mt-8">
              <ContactForm
                bare
                type="don"
                placeholder="Ex. : je souhaite faire un don financier de… / offrir 3 ordinateurs portables / animer un atelier."
                submitLabel="Envoyer ma proposition de don"
              />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
