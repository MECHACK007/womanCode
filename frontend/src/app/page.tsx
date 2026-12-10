import Image from "next/image";
import Link from "next/link";
import { getHomeContent } from "@/lib/content";

// ISR : page HTML statique, servie instantanément, régénérée en arrière-plan
// toutes les 5 minutes pour refléter les changements faits dans l'admin.
export const revalidate = 300;

const stats = [
  { value: "2 500+", label: "femmes formées depuis 2019" },
  { value: "1 000+", label: "jeunes filles insérées dans le numérique" },
  { value: "10+", label: "localités couvertes au Congo et au-delà" },
  { value: "5", label: "programmes d'accompagnement" },
];

const pillars = [
  { title: "Former", text: "Des compétences numériques concrètes : code, design, bureautique, entrepreneuriat.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { title: "Inspirer", text: "Des modèles de réussite féminine et un réseau d'ambassadrices engagées.", icon: "M12 3v2m6.4.6-1.4 1.4M21 12h-2M5 12H3m3.6-5L5.2 5.6M9 18h6m-5 3h4M12 7a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" },
  { title: "Connecter", text: "Un pont entre les femmes, les entreprises, les institutions et les opportunités.", icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2" },
  { title: "Transformer", text: "Un impact durable sur l'autonomie économique des femmes et des communautés.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
];

const engage = [
  { title: "Devenir ambassadrice", text: "Portez la mission WomanCode dans votre ville et inspirez la prochaine génération.", href: "/contact", cta: "Je m'engage" },
  { title: "Devenir partenaire", text: "Entreprises, institutions, ONG : construisons ensemble des programmes à fort impact.", href: "/contact", cta: "Nous écrire" },
  { title: "Faire un don", text: "Chaque contribution finance des formations et du matériel pour les participantes.", href: "/contact", cta: "Soutenir" },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${light ? "text-brand-light" : "text-brand"}`}>
      {children}
    </p>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default async function HomePage() {
  const { programmes, temoignages, ambassadrices, partenaires, actualites } = await getHomeContent();

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft to-white">
        {/* Bulles décoratives reprises du logo (CSS pur, aucune image à charger). */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-light/15 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-brand-dark shadow-sm ring-1 ring-brand/15">
              <span className="h-2 w-2 rounded-full bg-brand-light" aria-hidden="true" />
              Brazzaville, Congo · depuis 2019
            </p>
            <h1 className="text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Le numérique, <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">un droit pour toutes</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              WomanCode forme, inspire et connecte les femmes et les jeunes filles aux métiers du numérique,
              de l&apos;innovation, de l&apos;entrepreneuriat et du leadership.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/programmes" className="gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:opacity-90">
                Découvrir nos programmes <Arrow />
              </Link>
              <Link href="/a-propos" className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink ring-1 ring-black/10 transition hover:ring-brand">
                Qui sommes-nous ?
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand/20">
              {/* Image LCP : priorité haute, formats AVIF/WebP, taille adaptée à l'écran. */}
              <Image
                src="/assets/img/hero/slider-1.jpg"
                alt="Une participante WomanCode présente son travail sur ordinateur"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-black/5 sm:-left-6">
              <p className="font-display text-3xl font-bold text-brand">2 500+</p>
              <p className="text-sm text-muted">femmes formées</p>
            </div>
            <div aria-hidden="true" className="absolute -right-3 -top-3 hidden h-16 w-16 rounded-full bg-brand-light/80 sm:block" />
            <div aria-hidden="true" className="absolute -right-8 top-16 hidden h-6 w-6 rounded-full bg-brand sm:block" />
          </div>
        </div>
      </section>

      {/* ---------- CHIFFRES ---------- */}
      <section aria-label="WomanCode en chiffres" className="mx-auto max-w-6xl px-4 pt-10">
        <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-ink px-6 py-10 text-white md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-brand-light md:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-white/70">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- MISSION ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Eyebrow>Notre mission</Eyebrow>
          <h2 className="text-3xl font-bold md:text-4xl">Former, inspirer, connecter et transformer.</h2>
          <p className="mt-4 text-lg text-muted">
            Nous croyons que l&apos;inclusion numérique des femmes est un levier décisif pour le développement du Congo et de l&apos;Afrique.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <article key={p.title} className="reveal rounded-2xl bg-soft p-7 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- PROGRAMMES ---------- */}
      <section className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Nos programmes</Eyebrow>
              <h2 className="text-3xl font-bold md:text-4xl">Un parcours pour chaque étape</h2>
            </div>
            <Link href="/programmes" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
              Tous les programmes <Arrow />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programmes.slice(0, 5).map((p, i) => (
              <Link
                key={p.slug}
                href={`/programmes/${p.slug}`}
                className={`reveal group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl ${i === 0 ? "lg:col-span-2 lg:flex-row" : ""}`}
              >
                <div className={`relative aspect-[16/10] overflow-hidden bg-brand/10 ${i === 0 ? "lg:aspect-auto lg:w-1/2" : ""}`}>
                  {p.image && (
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"}
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className={`flex flex-1 flex-col p-6 ${i === 0 ? "lg:justify-center lg:p-10" : ""}`}>
                  <h3 className="text-xl font-semibold text-ink group-hover:text-brand">{p.nomFr}</h3>
                  {p.descriptionFr && <p className="mt-3 line-clamp-4 text-muted">{p.descriptionFr}</p>}
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                    En savoir plus <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BANDEAU IMPACT ---------- */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white">
        <Image src="/assets/img/community/classe.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="reveal mx-auto max-w-6xl px-4">
          <Eyebrow light>Elle change le monde</Eyebrow>
          <p className="max-w-3xl font-display text-3xl font-semibold leading-snug md:text-4xl">
            Quand une femme maîtrise le numérique, c&apos;est toute une famille et toute une communauté qui avancent.
          </p>
          <Link href="/impact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition hover:bg-brand-light">
            Voir notre impact <Arrow />
          </Link>
        </div>
      </section>

      {/* ---------- TÉMOIGNAGES ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal max-w-2xl">
          <Eyebrow>Témoignages</Eyebrow>
          <h2 className="text-3xl font-bold md:text-4xl">Elles racontent leur parcours</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {temoignages.slice(0, 4).map((t) => (
            <figure key={t.nom} className="reveal flex flex-col rounded-3xl bg-soft p-8 ring-1 ring-black/5">
              <svg width="36" height="36" viewBox="0 0 24 24" className="text-brand-light" fill="currentColor" aria-hidden="true">
                <path d="M7.2 6C4.9 7.4 3.5 9.7 3.5 12.6V18h6v-6h-3c0-1.9.9-3.3 2.6-4.3L7.2 6Zm10 0c-2.3 1.4-3.7 3.7-3.7 6.6V18h6v-6h-3c0-1.9.9-3.3 2.6-4.3L17.2 6Z" />
              </svg>
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/85">{t.temoignageFr}</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {t.image && (
                  <Image src={t.image} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-2 ring-white" />
                )}
                <div>
                  <p className="font-semibold text-ink">{t.nom}</p>
                  {t.roleFr && <p className="text-sm text-muted">{t.roleFr}</p>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- AMBASSADRICES ---------- */}
      <section className="bg-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Nos ambassadrices</Eyebrow>
            <h2 className="text-3xl font-bold md:text-4xl">Des femmes qui ouvrent la voie</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ambassadrices.slice(0, 3).map((a) => (
              <article key={a.nom} className="reveal group overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
                <div className="relative aspect-[4/5] overflow-hidden bg-brand/10">
                  {a.image && (
                    <Image src={a.image} alt={a.nom} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-ink">{a.nom}</h3>
                  {a.roleFr && <p className="mt-1 text-sm text-brand">{a.roleFr}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ACTUALITÉS ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>Actualités</Eyebrow>
            <h2 className="text-3xl font-bold md:text-4xl">Ce qui se passe chez WomanCode</h2>
          </div>
          <Link href="/actualites" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
            Toutes les actualités <Arrow />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {actualites.map((a) => (
            <Link key={a.slug} href={`/actualites/${a.slug}`} className="reveal group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand/10">
                {a.image && (
                  <Image src={a.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                )}
              </div>
              {a.datePub && (
                <p className="mt-4 text-sm text-muted">
                  {new Date(a.datePub).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              )}
              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink group-hover:text-brand">{a.titreFr}</h3>
              {a.extraitFr && <p className="mt-2 line-clamp-2 text-muted">{a.extraitFr}</p>}
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- PARTENAIRES ---------- */}
      <section aria-labelledby="partenaires" className="border-y border-black/5 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="partenaires" className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            Ils nous font confiance
          </h2>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {partenaires.map((p) => (
              <li key={`${p.nom}-${p.image}`}>
                <Image
                  src={p.image!}
                  alt={p.nom}
                  width={140}
                  height={70}
                  className="h-14 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- S'ENGAGER ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="gradient-brand overflow-hidden rounded-[2rem] px-6 py-14 text-white md:px-14">
          <div className="reveal max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Rejoignez le mouvement</p>
            <h2 className="text-3xl font-bold md:text-4xl">Ensemble, changeons le monde.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {engage.map((e) => (
              <div key={e.title} className="reveal flex flex-col rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-sm">
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="mt-2 flex-1 text-white/85">{e.text}</p>
                <Link href={e.href} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark transition hover:bg-ink hover:text-white">
                  {e.cta} <Arrow />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
