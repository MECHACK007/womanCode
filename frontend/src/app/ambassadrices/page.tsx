import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { Arrow, Icon } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { getAmbassadrices } from "@/lib/content";
import { getProfil, slugify } from "@/lib/ambassadrices-profils";

// ISR : la liste des ambassadrices vient de l'admin, rafraîchie toutes les 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Nos ambassadrices",
  description:
    "Les ambassadrices WomanCode et Do-Justel PIANDA, Ambassadrice Google Women Techmakers au Congo : oser être, oser créer, oser inspirer.",
  alternates: { canonical: "/ambassadrices" },
};

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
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

const tilt = ["-rotate-6 -translate-x-2", "rotate-3 translate-y-6", "rotate-[9deg] -translate-x-4"];

export default async function AmbassadricesPage() {
  const ambassadrices = await getAmbassadrices();
  const fan = ambassadrices.filter((a) => a.image).slice(0, 3);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute -left-40 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-light/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-36 md:pb-32 md:pt-44 lg:grid-cols-2">
          <div>
            <nav aria-label="Fil d'Ariane" className="mb-8 text-sm text-white/60">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>La communauté</span>
            </nav>
            <Kicker light>La communauté</Kicker>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              <Words text="Nos" />
              <br />
              <Words text="ambassadrices" start={1} className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent" />
            </h1>
            <p className="fade-up mt-7 max-w-lg text-lg leading-relaxed text-white/80" style={{ "--d": "0.5s" } as React.CSSProperties}>
              Des femmes qui osent, qui transmettent et qui ouvrent la voie aux autres, au Congo et au-delà.
            </p>
            <div className="fade-up mt-9 flex flex-wrap gap-4" style={{ "--d": "0.7s" } as React.CSSProperties}>
              <a href="#reseau" className="gradient-brand group inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/50">
                Les rencontrer <span className="transition group-hover:translate-x-1"><Arrow /></span>
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
                Devenir ambassadrice
              </Link>
            </div>
          </div>

          {/* Portraits en éventail */}
          <div className="relative mx-auto flex h-[26rem] w-full max-w-md items-center justify-center sm:h-[30rem]">
            <div aria-hidden="true" className="spin-slow absolute h-[24rem] w-[24rem] rounded-full border border-dashed border-white/20 sm:h-[28rem] sm:w-[28rem]" />
            {fan.map((a, i) => (
              <figure
                key={a.nom}
                className={`float-slow absolute w-40 overflow-hidden rounded-3xl bg-white p-1.5 shadow-2xl shadow-black/40 sm:w-48 ${tilt[i]}`}
                style={{ left: `${i * 26 + 4}%`, top: `${[6, 24, 2][i]}%`, zIndex: i + 1, animationDelay: `${i * -2}s` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.1rem]">
                  <Image src={a.image!} alt={a.nom} fill sizes="200px" className="object-cover object-top" priority={i === 0} />
                </div>
              </figure>
            ))}
            <div className="absolute -bottom-2 left-0 z-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl sm:left-4">
              <span className="gradient-brand grid h-10 w-10 place-items-center rounded-xl text-white">
                <Icon d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" size={20} />
              </span>
              <span className="text-sm font-bold leading-tight">Google Women<br />Techmakers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DEVISE ================= */}
      <section aria-label="Devise" className="overflow-hidden border-b border-black/5 bg-white py-8">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-center font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
          <span className="text-ink">Oser être</span>
          <span aria-hidden="true" className="text-brand">✦</span>
          <span className="text-transparent [-webkit-text-stroke:2px_var(--color-brand)]">oser créer</span>
          <span aria-hidden="true" className="text-brand">✦</span>
          <span className="text-ink">oser inspirer</span>
        </p>
      </section>

      {/* ================= RÉCIT ================= */}
      <section aria-labelledby="wtm-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="reveal lg:col-span-2">
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-soft to-white p-10 shadow-xl shadow-brand/10 ring-1 ring-black/5">
              <div aria-hidden="true" className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-brand-light/30 blur-xl" />
              <Image src="/assets/img/partner/wtm.png" alt="Google Women Techmakers" width={300} height={150} className="mx-auto h-auto w-full max-w-[260px]" />
              <p className="mt-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">Brazzaville · depuis 2023</p>
            </div>
          </div>
          <div className="reveal lg:col-span-3">
            <Kicker>{wtm.titre}</Kicker>
            <h2 id="wtm-titre" className="text-3xl font-extrabold leading-tight md:text-5xl">{wtm.devise}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{wtm.recit}</p>
          </div>
        </div>
      </section>

      {/* ================= LE PROGRAMME ================= */}
      <section aria-labelledby="wtm-quoi" className="relative overflow-hidden bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Kicker>Le programme</Kicker>
              <h2 id="wtm-quoi" className="text-3xl font-extrabold md:text-5xl">{wtm.programme.titre}</h2>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {wtm.programme.texte.map((t) => (<p key={t}>{t}</p>))}
            </div>
          </div>
          <dl className="mt-14 grid gap-5 sm:grid-cols-3">
            <div className="reveal rounded-3xl bg-white p-8 shadow-lg shadow-brand/5 ring-1 ring-black/5">
              <dt className="font-display text-5xl font-extrabold text-brand"><AnimatedNumber value={1000} suffix="+" /></dt>
              <dd className="mt-3 text-muted">ambassadrices dans le monde</dd>
            </div>
            <div className="reveal rounded-3xl bg-white p-8 shadow-lg shadow-brand/5 ring-1 ring-black/5">
              <dt className="font-display text-5xl font-extrabold text-brand">1×</dt>
              <dd className="mt-3 text-muted">activité de leadership par trimestre, au minimum</dd>
            </div>
            <div className="reveal gradient-brand rounded-3xl p-8 text-white shadow-lg shadow-brand/30">
              <dt className="font-display text-5xl font-extrabold">2023</dt>
              <dd className="mt-3 text-white/90">Brazzaville rejoint le réseau</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ================= SUR LE TERRAIN ================= */}
      <section aria-labelledby="actions-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Kicker>Sur le terrain</Kicker>
          <h2 id="actions-titre" className="text-3xl font-extrabold md:text-5xl">Ce que je fais au Congo</h2>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {wtm.actions.map((a, i) => (
            <li key={a.texte} className="reveal group relative overflow-hidden rounded-[2rem] bg-soft p-8 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20 md:p-10">
              <div aria-hidden="true" className="gradient-brand absolute inset-0 translate-y-full transition duration-500 group-hover:translate-y-0" />
              <span aria-hidden="true" className="absolute right-6 top-2 font-display text-[6rem] font-extrabold leading-none text-brand/10 transition group-hover:text-white/20">{i + 1}</span>
              <div className="relative">
                <span className="gradient-brand grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg shadow-brand/30 transition group-hover:bg-white group-hover:[background:#fff] group-hover:text-brand">
                  <Icon d={a.icon} size={26} />
                </span>
                <p className="mt-6 text-lg leading-relaxed text-ink/85 transition group-hover:text-white">{a.texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= POURQUOI + CITATION ================= */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <Image src="/assets/img/community/classe.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-3xl">
            <Kicker light>{wtm.pourquoi.titre}</Kicker>
            <p className="text-xl leading-relaxed text-white/90 md:text-3xl md:leading-snug">{wtm.pourquoi.texte}</p>
          </div>
          <figure className="reveal mt-16 max-w-4xl border-l-4 border-brand-light pl-6 md:pl-10">
            <blockquote className="font-display text-2xl font-semibold leading-snug md:text-3xl">« {wtm.citation} »</blockquote>
            <figcaption className="mt-8">
              <p className="text-lg font-semibold text-brand-light">{wtm.auteur.nom}</p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/70">
                {wtm.auteur.roles.map((r) => (<li key={r}>{r}</li>))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ================= LE RÉSEAU ================= */}
      <section id="reseau" aria-labelledby="equipe-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Kicker>Le réseau WomanCode</Kicker>
          <h2 id="equipe-titre" className="text-3xl font-extrabold md:text-5xl">Les ambassadrices WomanCode</h2>
          <p className="mt-4 text-lg text-muted">
            Formées notamment par le programme Digi&apos;Elle, elles portent la mission WomanCode dans leurs villes,
            au Congo et jusqu&apos;au Togo.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ambassadrices.map((a) => {
            const p = getProfil(slugify(a.nom));
            const presidente = /pr[ée]sidente/i.test(p?.titre ?? a.roleFr ?? "");
            return (
              <Link
                key={a.nom}
                href={`/ambassadrices/${slugify(a.nom)}`}
                aria-label={`${p?.nom ?? a.nom} : découvrir son histoire`}
                className="reveal group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_60px_-24px_rgba(18,38,27,0.55)] outline-none ring-brand/60 transition-transform duration-500 hover:-translate-y-1.5 focus-visible:ring-4"
              >
                {a.image && (
                  <Image src={a.image} alt={`Portrait de ${p?.nom ?? a.nom}`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
                )}
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                {presidente && (
                  <span className="gradient-brand absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-widest text-white shadow-lg">
                    ★ À la tête du réseau
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-brand-light">{p?.titre ?? a.roleFr ?? "Ambassadrice WomanCode"}</span>
                    <span className="mt-2 block font-display text-2xl font-extrabold leading-tight">{p?.nom ?? a.nom}</span>
                    {p?.metier && <span className="mt-1.5 block text-sm leading-snug text-white/75">{p.metier.split(" · ")[0]}</span>}
                  </span>
                  <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
                    <Arrow />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= DEVENIR AMBASSADRICE ================= */}
      <section className="mx-auto max-w-6xl px-4 pb-20 md:pb-28">
        <div className="gradient-brand relative isolate overflow-hidden rounded-[2.5rem] px-6 py-16 text-center text-white md:px-14 md:py-24">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-10 -z-10 h-72 w-72 rounded-full bg-white/10" />
          <div className="reveal mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">Devenez ambassadrice WomanCode.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
              Portez la mission WomanCode dans votre ville et inspirez la prochaine génération.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
                Je m&apos;engage <Arrow />
              </Link>
              <Link href="/programmes/digi-elle" className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white ring-2 ring-white/70 transition hover:bg-white/10">
                Découvrir Digi&apos;Elle
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
