import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { Arrow, Icon } from "@/components/ui";
import { wtm } from "@/lib/ambassadrices";
import { getAmbassadrices } from "@/lib/content";
import { getProfil, slugify } from "@/lib/ambassadrices-profils";
import BackButton from "@/components/BackButton";
import { pageMeta } from "@/lib/seo";

// ISR : la liste des ambassadrices vient de l'admin, rafraîchie toutes les 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = pageMeta({ title: "Nos ambassadrices", description: "Les ambassadrices WomanCode et Do-Justel PIANDA, Ambassadrice Google Women Techmakers au Congo : oser être, oser créer, oser inspirer.", path: "/ambassadrices" });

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

// Éventail : la photo du milieu passe devant, les deux autres s'inclinent de chaque côté.
const fanStyle = [
  { cls: "-rotate-[9deg] w-36 sm:w-44", pos: { left: "0%", top: "24%", zIndex: 1 } },
  { cls: "w-44 sm:w-52", pos: { left: "50%", top: "12%", zIndex: 3, translate: "-50% 0" } },
  { cls: "rotate-[9deg] w-36 sm:w-44", pos: { right: "0%", top: "24%", zIndex: 2 } },
];

export default async function AmbassadricesPage() {
  const ambassadrices = await getAmbassadrices();
  // Trois portraits ; la présidente est placée au milieu (au premier plan).
  const avecPhoto = ambassadrices.filter((a) => a.image);
  const estPresidente = (a: (typeof avecPhoto)[number]) => /pr[ée]sidente/i.test(getProfil(slugify(a.nom))?.titre ?? a.roleFr ?? "");
  const presidente = avecPhoto.find(estPresidente);
  const autres = avecPhoto.filter((a) => a !== presidente).slice(0, presidente ? 2 : 3);
  const fan = presidente ? [autres[0], presidente, autres[1]].filter((a): a is (typeof avecPhoto)[number] => !!a) : autres;

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute -left-40 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 right-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-light/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-36 md:pb-32 md:pt-44 lg:grid-cols-2">
          <div>
            <BackButton href="/" light className="mb-8" />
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
                className={`float-slow absolute overflow-hidden rounded-3xl bg-white p-1.5 shadow-2xl shadow-black/40 ${fanStyle[i]!.cls}`}
                style={{ ...fanStyle[i]!.pos, animationDelay: `${i * -2}s` }}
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

      {/* ================= DEVISE (bandeau défilant) ================= */}
      <section aria-label="Devise : oser être, oser créer, oser inspirer" className="gradient-brand overflow-hidden py-5 text-white">
        <div aria-hidden="true" className="marquee">
          <div className="marquee-track [animation-duration:28s]">
            {[0, 1].map((r) => (
              <p key={r} className={`flex shrink-0 items-center gap-8 whitespace-nowrap pr-8 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-4xl ${r ? "marquee-dup" : ""}`}>
                {["Oser être", "Oser créer", "Oser inspirer", "Oser être", "Oser créer", "Oser inspirer"].map((m, k) => (
                  <span key={k} className="flex items-center gap-8">
                    <span className={k % 3 === 1 ? "text-transparent [-webkit-text-stroke:1.5px_#fff]" : ""}>{m}</span>
                    <span className="text-ink/40">✦</span>
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LE RÉSEAU ================= */}
      <section id="reseau" aria-labelledby="equipe-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker>Le réseau WomanCode</Kicker>
            <h2 id="equipe-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Les ambassadrices <span className="text-brand">WomanCode.</span>
            </h2>
            <p className="mt-4 text-lg text-muted">
              Formées notamment par le programme Digi&apos;Elle, elles portent la mission WomanCode dans leurs villes,
              au Congo et jusqu&apos;au Togo.
            </p>
          </div>
          <Link href="/ambassadrices/toutes" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink ring-1 ring-black/10 transition hover:text-brand hover:ring-brand">
            Voir toutes les ambassadrices <span className="transition group-hover:translate-x-1"><Arrow /></span>
          </Link>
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
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                {presidente && (
                  <span className="gradient-brand absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-widest text-white shadow-lg">
                    ★ À la tête du réseau
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-light">{p?.titre ?? a.roleFr ?? "Ambassadrice WomanCode"}</span>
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

      {/* ================= GOOGLE WOMEN TECHMAKERS : récit + programme ================= */}
      <section aria-labelledby="wtm-titre" className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="reveal lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2.25rem] bg-white p-10 shadow-[0_40px_100px_-50px_rgba(18,38,27,0.45)] ring-1 ring-black/5">
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-light/25 blur-2xl" />
                <Image src="/assets/img/partner/wtm.png" alt="Google Women Techmakers" width={300} height={150} className="relative mx-auto h-auto w-full max-w-[240px]" />
                <p className="mt-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">Brazzaville · depuis 2023</p>
                <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-black/5 pt-8 text-center">
                  <div>
                    <dt className="font-display text-2xl font-bold text-brand"><AnimatedNumber value={1000} suffix="+" /></dt>
                    <dd className="mt-1 text-xs leading-snug text-muted">ambassadrices dans le monde</dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-bold text-brand">1×</dt>
                    <dd className="mt-1 text-xs leading-snug text-muted">activité par trimestre, au minimum</dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-bold text-brand">2023</dt>
                    <dd className="mt-1 text-xs leading-snug text-muted">Brazzaville rejoint le réseau</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="reveal lg:col-span-7">
              <Kicker>{wtm.titre}</Kicker>
              <h2 id="wtm-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">{wtm.devise}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">{wtm.recit}</p>
              <div className="mt-8 rounded-[1.75rem] bg-white p-7 ring-1 ring-black/5">
                <h3 className="font-display text-xl font-bold text-ink">{wtm.programme.titre}</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {wtm.programme.texte.map((t) => (<p key={t}>{t}</p>))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SUR LE TERRAIN ================= */}
      <section aria-labelledby="actions-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Kicker>Sur le terrain</Kicker>
          <h2 id="actions-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
            Ce que je fais <span className="text-brand">au Congo.</span>
          </h2>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wtm.actions.map((a, i) => (
            <li key={a.texte} className="partner-tile reveal group relative flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(18,38,27,0.4)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
              <span className="flex items-center justify-between">
                <span className="gradient-brand grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon d={a.icon} size={26} />
                </span>
                <span className="font-display text-sm font-bold text-ink/25">0{i + 1}</span>
              </span>
              <p className="mt-6 leading-relaxed text-ink/85">{a.texte}</p>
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

      {/* ================= DEVENIR AMBASSADRICE ================= */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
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
