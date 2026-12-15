import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { Arrow, Icon, Initials } from "@/components/ui";
import { getBureau } from "@/lib/content";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const revalidate = 300;

export const metadata: Metadata = pageMeta({ title: "Le bureau", description: "Le bureau de WomanCode : les femmes qui pilotent l'association et ses programmes au Congo.", path: "/bureau" });

const missions = [
  { titre: "Piloter", texte: "Définir les orientations de WomanCode et veiller à la réalisation de sa mission.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
  { titre: "Coordonner", texte: "Organiser les programmes, les formations et les événements sur le terrain.", icon: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" },
  { titre: "Représenter", texte: "Porter la voix de WomanCode auprès des partenaires, des institutions et des communautés.", icon: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 10a7 7 0 0 1-14 0m7 7v3" },
];

const kicker = (texte: string, light = false) => (
  <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
    <span className={`h-[3px] w-8 rounded-full ${light ? "bg-current" : "gradient-brand"}`} aria-hidden="true" /> {texte}
  </p>
);

export default async function BureauPage() {
  const membres = await getBureau();
  // La présidence est mise en avant ; les autres membres suivent en grille.
  const iPres = membres.findIndex((m) => /pr[ée]sident/i.test(m.roleFr ?? ""));
  const vedette = membres[iPres >= 0 ? iPres : 0];
  const autres = membres.filter((m) => m !== vedette);

  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink pb-40 pt-36 text-white md:pb-48 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto max-w-6xl px-4">
          <BackButton href="/ambassadrices" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />
          <div className="fade-up" style={{ "--d": "0.12s" } as React.CSSProperties}>{kicker("La communauté", true)}</div>
          <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ "--d": "0.2s" } as React.CSSProperties}>
            Le <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">bureau.</span>
          </h1>
          <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.35s" } as React.CSSProperties}>
            Les femmes engagées qui pilotent WomanCode, coordonnent ses programmes et portent sa mission au quotidien.
          </p>
        </div>
      </section>

      {/* ================= MEMBRES ================= */}
      <section aria-labelledby="membres-titre" className="relative z-10 -mt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="membres-titre" className="sr-only">Les membres du bureau</h2>

          {/* Présidence en vedette */}
          {vedette && (
            <article className="reveal grid overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 md:grid-cols-12">
              <div className="relative isolate min-h-[20rem] overflow-hidden md:col-span-5">
                {vedette.image ? (
                  <Image src={vedette.image} alt={vedette.nom} fill priority sizes="(min-width: 768px) 460px, 100vw" className="object-cover object-top" />
                ) : (
                  <div className="absolute inset-0">
                    <Initials name={vedette.nom} />
                    <span aria-hidden="true" className="spin-slow absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/40" />
                    <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
                  </div>
                )}
                {vedette.roleFr && (
                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[0.7rem] font-extrabold uppercase tracking-widest text-brand-dark shadow-lg">
                    ★ {vedette.roleFr}
                  </span>
                )}
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-12">
                {kicker("À la tête de WomanCode")}
                <h3 className="font-display text-3xl font-bold leading-tight text-ink md:text-4xl">{vedette.nom}</h3>
                {vedette.roleFr && <p className="mt-2 font-semibold text-brand">{vedette.roleFr}</p>}
                {vedette.bioFr && (
                  <blockquote className="relative mt-6 rounded-2xl bg-soft py-5 pl-7 pr-5 text-lg leading-relaxed text-ink/80">
                    <span aria-hidden="true" className="gradient-brand absolute inset-y-4 left-0 w-1 rounded-full" />
                    {vedette.bioFr}
                  </blockquote>
                )}
              </div>
            </article>
          )}

          {/* Autres membres (ajoutés depuis l'administration) */}
          {autres.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {autres.map((m) => (
                <article key={m.nom} className="partner-tile reveal group relative overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                  <div className="relative aspect-[4/5] overflow-hidden bg-brand/10">
                    {m.image ? (
                      <Image src={m.image} alt={m.nom} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                    ) : (
                      <Initials name={m.nom} />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-ink">{m.nom}</h3>
                    {m.roleFr && <p className="mt-1 text-sm font-semibold text-brand">{m.roleFr}</p>}
                    {m.bioFr && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bioFr}</p>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= RÔLE DU BUREAU ================= */}
      <section aria-labelledby="role-titre" className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              {kicker("Son rôle")}
              <h2 id="role-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
                Ce que fait <span className="text-brand">le bureau.</span>
              </h2>
            </div>
            <p className="max-w-sm text-muted">
              Sur le terrain, le bureau s&apos;appuie sur le réseau des{" "}
              <Link href="/ambassadrices" className="font-semibold text-brand hover:text-brand-dark">ambassadrices WomanCode</Link>.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {missions.map((m, i) => (
              <article key={m.titre} className="partner-tile reveal group relative rounded-[1.75rem] bg-white p-8 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                <div className="flex items-center justify-between">
                  <span className="gradient-brand grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon d={m.icon} size={26} />
                  </span>
                  <span className="font-display text-sm font-bold text-ink/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{m.titre}</h3>
                <p className="mt-3 leading-relaxed text-muted">{m.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACTER LE BUREAU ================= */}
      <section aria-labelledby="engager-titre" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal relative isolate grid gap-10 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white md:p-14 lg:grid-cols-12 lg:items-center">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand/45 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-28 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
          <div className="lg:col-span-7">
            {kicker("S'engager", true)}
            <h2 id="engager-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
              Envie de vous engager <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">à nos côtés ?</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/70">Bénévole, formatrice, mentore ou partenaire : contactez le bureau.</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Link href="/contact" className="group flex items-center justify-between rounded-2xl bg-white px-6 py-5 font-semibold text-ink transition hover:bg-brand-light">
              Contacter le bureau <span className="transition group-hover:translate-x-1"><Arrow /></span>
            </Link>
            <CopierContact valeur={site.contact.email} quoi="l'adresse e-mail" icone className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-6 py-5 font-semibold transition hover:border-brand-light/50 hover:bg-white/10">
              <span className="min-w-0 flex-1 break-all">{site.contact.email}</span>
            </CopierContact>
          </div>
        </div>
      </section>
    </>
  );
}
