import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { BadgesMedia } from "@/components/ActualiteMedia";
import AnimatedNumber from "@/components/AnimatedNumber";
import ContactForm from "@/components/ContactForm";
import GalleryGrid from "@/components/GalleryGrid";
import HeroSlider, { type Slide } from "@/components/home/HeroSlider";
import ScrollVideo from "@/components/home/ScrollVideo";
import TemoignagesCarousel from "@/components/home/TemoignagesCarousel";
import { Icon } from "@/components/ui";
import { getGalerie, getHomeContent } from "@/lib/content";
import { getProfil, slugify } from "@/lib/ambassadrices-profils";
import { site } from "@/lib/site";
import { couverture } from "@/lib/video";

// ISR : page HTML statique, servie instantanément, régénérée en arrière-plan
// toutes les 5 minutes pour refléter les changements faits dans l'admin.
export const revalidate = 300;

// ---------- Données de la page ----------

const slides: Slide[] = [
  { src: "/assets/img/community/classe.jpg", alt: "Une salle de formation WomanCode remplie de participantes sur ordinateur", tag: "Former", caption: "Plus de 2 500 femmes et jeunes filles formées aux métiers du numérique." },
  { src: "/assets/img/schedule/02.jpg", alt: "Une formatrice accompagne une participante sur son téléphone lors d'une conférence", tag: "Sensibiliser", caption: "Plus de 5 000 femmes et jeunes sensibilisées lors de conférences et d'ateliers." },
  { src: "/assets/img/hero/slider-2.jpg", alt: "Atelier d'échanges dans les locaux de WomanCode, devant la bannière « Elle change le monde »", tag: "Inspirer", caption: "Des modèles de réussite et un réseau d'ambassadrices engagées." },
  { src: "/assets/img/community/pratique.jpg", alt: "Une participante crée un logo sur ordinateur pendant un atelier de graphisme", tag: "Créer", caption: "Graphisme, marketing digital, intelligence artificielle : des compétences concrètes." },
  { src: "/assets/img/schedule/03.jpg", alt: "Participantes et formateur applaudissent à la fin d'un atelier", tag: "Célébrer", caption: "Chaque réussite est une victoire collective." },
  { src: "/assets/img/hero/slider-1.jpg", alt: "Une jeune femme prend la parole au pupitre devant son ordinateur", tag: "Oser", caption: "Former des leaders qui prennent la parole et ouvrent la voie." },
];

const heroStats = [
  { value: 2500, href: "/impact/femmes-formees", label: "Femmes formées", detail: "aux métiers du numérique", icon: "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5" },
  { value: 5000, href: "/impact/sensibilisees", label: "Sensibilisées", detail: "conférences, ateliers, écoles", icon: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 10a7 7 0 0 1-14 0m7 7v3" },
  { value: 200, href: "/impact/ambassadrices", label: "Ambassadrices", detail: "formées par Digi'Elle", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
  { value: 10, href: "/impact/localites", label: "Localités", detail: "au Congo, et jusqu'au Togo", icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

const pillars = [
  { title: "Former", text: "Des compétences numériques concrètes : marketing digital, IA, graphisme, entrepreneuriat.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { title: "Inspirer", text: "Des modèles de réussite féminine et un réseau d'ambassadrices engagées.", icon: "M12 3v2m6.4.6-1.4 1.4M21 12h-2M5 12H3m3.6-5L5.2 5.6M9 18h6m-5 3h4M12 7a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" },
  { title: "Connecter", text: "Un pont entre les femmes, les entreprises, les institutions et les opportunités.", icon: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a6 6 0 0 1 12 0m1-1a5 5 0 0 1 5-2" },
  { title: "Transformer", text: "Un impact durable sur l'autonomie économique des femmes et des communautés.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
];

const villes = ["Brazzaville", "Pointe-Noire", "Nkayi", "Dolisie", "Oyo", "Ouesso"];

const engage = [
  { title: "Devenir ambassadrice", text: "Portez la mission WomanCode dans votre ville et inspirez la prochaine génération.", href: "/ambassadrices", cta: "Je m'engage", image: "/assets/img/hero/slider-1.jpg", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
  { title: "Faire un don", text: "Chaque contribution finance des formations et du matériel pour les participantes.", href: "/don", cta: "Soutenir", image: "/assets/img/community/don.jpg", imagePos: "object-right", icon: "M12 20s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z", featured: true },
  { title: "Devenir partenaire", text: "Entreprises, institutions, ONG : construisons ensemble des programmes à fort impact.", href: "/partenaires#devenir-partenaire", cta: "Nous écrire", image: "/assets/img/schedule/03.jpg", icon: "M4 8h16v11H4V8Zm5 0V5h6v3m-11 5h16" },
];

const contactItems = [
  { title: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, icon: "M4 6h16v12H4V6Zm0 0 8 7 8-7" },
  { title: "Téléphone", value: site.contact.phoneLabel, href: `tel:${site.contact.phone}`, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { title: "Adresse", value: `${site.contact.street}, ${site.contact.city}`, href: null, icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

// Identifiant de la vidéo YouTube de présentation (ex. "dQw4w9WgXcQ").
// Tant qu'il est vide, une image d'aperçu est affichée à la place du lecteur.
const ABOUT_VIDEO_ID = "";

// ---------- Petits composants ----------

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

// Sur-titre avec un trait dégradé, commun à toutes les sections.
function Eyebrow({ children, light = false, n }: { children: React.ReactNode; light?: boolean; n?: number }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-brand-light" : "text-brand"}`}>
      {n !== undefined && (
        <span aria-hidden="true" className={`font-display tabular-nums tracking-normal ${light ? "text-white/50" : "text-ink/35"}`}>
          {String(n).padStart(2, "0")}
        </span>
      )}
      <span className="gradient-brand h-[3px] w-8 rounded-full" aria-hidden="true" />
      {children}
    </p>
  );
}

// Mots du titre qui montent un à un (voir .hero-reveal dans globals.css).
function Words({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <Fragment key={`${w}-${k}`}>
          <span className="hero-reveal">
            <span className={className} style={{ "--i": start + k } as React.CSSProperties}>
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

const btnPrimary =
  "gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink ring-1 ring-black/10 transition hover:text-brand hover:ring-brand";

// Chiffres clés intégrés en bas du héros, sur un bandeau vitré.
function HeroStats() {
  return (
    <div className="border-t border-white/10 bg-ink/45 backdrop-blur-xl">
      <ul aria-label="WomanCode en chiffres" className="mx-auto grid max-w-6xl grid-cols-2 px-4 lg:grid-cols-4">
        {heroStats.map((s, i) => (
          <li key={s.label} className={`${i % 2 === 1 ? "border-l border-white/10" : ""} ${i === 2 ? "lg:border-l lg:border-white/10" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""}`}>
            <Link href={s.href} className="group flex items-center gap-4 px-3 py-5 transition hover:bg-white/5 sm:px-6 lg:py-7">
              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-brand-light ring-1 ring-white/15 transition duration-300 group-hover:bg-brand-light group-hover:text-ink sm:grid">
                <Icon d={s.icon} size={22} />
              </span>
              <span className="min-w-0">
                <AnimatedNumber value={s.value} suffix="+" className="block font-display text-3xl font-bold tracking-tight md:text-4xl" />
                <span className="mt-0.5 block text-sm text-white/65 transition group-hover:text-white">{s.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function HomePage() {
  const { programmes, temoignages, ambassadrices, partenaires, actualites } = await getHomeContent();
  const photosGalerie = await getGalerie();
  const progs = programmes.slice(0, 5);

  return (
    <>
      {/* ================= HÉROS : DIAPORAMA ================= */}
      <HeroSlider slides={slides} footer={<HeroStats />}>
        <div className="max-w-3xl">
          <p
            className="fade-up mb-7 [@media(max-height:820px)]:mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md"
            style={{ "--d": "0.05s" } as React.CSSProperties}
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-light opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-light" />
            </span>
            Brazzaville, Congo · depuis 2019
          </p>
          <h1 className="text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem] lg:[@media(max-height:820px)]:text-[4.25rem]">
            <Words text="Le numérique," />
            <br />
            <Words text="un droit" start={2} className="bg-gradient-to-r from-brand-light to-[#b8e07a] bg-clip-text text-transparent" />
            <Words text="pour toutes." start={4} />
          </h1>
          <p className="fade-up mt-7 [@media(max-height:820px)]:mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl" style={{ "--d": "0.65s" } as React.CSSProperties}>
            WomanCode forme, inspire et connecte les femmes et les jeunes filles aux métiers du numérique, de
            l&apos;innovation, de l&apos;entrepreneuriat et du leadership.
          </p>
          <div className="fade-up mt-10 [@media(max-height:820px)]:mt-7 flex flex-wrap gap-4" style={{ "--d": "0.8s" } as React.CSSProperties}>
            <Link href="/programmes" className={btnPrimary}>
              Découvrir nos programmes <Arrow className="transition group-hover:translate-x-1" />
            </Link>
            <Link href="/a-propos" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-ink">
              Qui sommes-nous ?
            </Link>
          </div>
        </div>
      </HeroSlider>

      {/* ================= À PROPOS : texte + trois photos ================= */}
      <section id="a-propos" aria-labelledby="a-propos-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Texte */}
          <div className="reveal lg:col-span-6">
            <Eyebrow n={1}>À propos</Eyebrow>
            <h2 id="a-propos-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
              Au service des <span className="text-brand">femmes du numérique</span>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Née à Brazzaville en 2019, WomanCode forme, inspire et connecte les femmes et les jeunes filles aux métiers
              du numérique, de l&apos;innovation et de l&apos;entrepreneuriat.
            </p>
            <blockquote className="relative mt-8 rounded-2xl bg-soft py-6 pl-8 pr-6">
              <span aria-hidden="true" className="gradient-brand absolute inset-y-5 left-0 w-1 rounded-full" />
              <p className="font-display text-lg font-semibold leading-snug text-ink">
                « L&apos;inclusion numérique des femmes est un levier décisif pour l&apos;autonomie économique, le
                développement du Congo et celui de toute l&apos;Afrique. »
              </p>
              <footer className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">Notre conviction</footer>
            </blockquote>
            <Link href="/a-propos" className="group mt-9 inline-flex items-center gap-3 font-semibold text-ink">
              <span className="border-b-2 border-brand pb-0.5 transition group-hover:text-brand">Voir plus</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-brand">
                <Arrow />
              </span>
            </Link>
          </div>

          {/* Trois photos : une haute, deux décalées */}
          <div className="reveal relative lg:col-span-6">
            {/* Badge circulaire qui tourne */}
            <div aria-hidden="true" className="absolute -right-2 -top-10 z-10 hidden h-28 w-28 rounded-full bg-white shadow-xl shadow-ink/10 sm:block">
              <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
                <defs>
                  <path id="badge-cercle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-ink text-[8.5px] font-bold uppercase">
                  <textPath href="#badge-cercle" textLength="230" lengthAdjust="spacing">Elle code · Elle ose · Depuis 2019 ·</textPath>
                </text>
              </svg>
              <span className="gradient-brand absolute inset-[31%] grid place-items-center rounded-full text-white">
                <Icon d="M12 20s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z" size={18} />
              </span>
            </div>
            {/* Carte chiffre flottante */}
            <div className="float-slow absolute -bottom-8 left-4 z-10 hidden items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-2xl shadow-ink/15 ring-1 ring-black/5 sm:flex lg:-left-10">
              <span className="gradient-brand grid h-12 w-12 place-items-center rounded-xl text-white">
                <Icon d="M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5" size={22} />
              </span>
              <span>
                <AnimatedNumber value={2500} suffix="+" className="block font-display text-2xl font-bold tracking-tight text-ink" />
                <span className="block text-sm text-muted">femmes formées depuis 2019</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="group relative row-span-2 overflow-hidden rounded-[2rem]">
                <div className="relative h-full min-h-[22rem] sm:min-h-[30rem]">
                  <Image src="/assets/img/community/formation.jpg" alt="Des participantes WomanCode en séance de formation" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover transition duration-700 ease-out group-hover:scale-105" />
                </div>
              </div>
              <div className="group relative mt-10 overflow-hidden rounded-[2rem]">
                <div className="relative aspect-[4/3] h-full">
                  <Image src="/assets/img/venue/02.jpg" alt="Une intervenante partage son expérience avec les participantes" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover transition duration-700 ease-out group-hover:scale-105" />
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-[2rem]">
                <div className="relative aspect-[4/3] h-full">
                  <Image src="/assets/img/community/pratique.jpg" alt="Une participante crée un logo sur ordinateur pendant un atelier" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover transition duration-700 ease-out group-hover:scale-105" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION ================= */}
      <section aria-labelledby="mission-titre" className="relative overflow-hidden bg-soft py-24 md:py-32">
        <div aria-hidden="true" className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-light/15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow n={2}>Notre mission</Eyebrow>
              <h2 id="mission-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">Former, inspirer, connecter, transformer.</h2>
            </div>
            <p className="max-w-sm text-muted">Quatre verbes qui guident chacune de nos actions, de la salle de classe jusqu&apos;aux opportunités professionnelles.</p>
          </div>
          {/* L'association au centre, ses quatre missions autour */}
          <div className="mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
            {/* Emblème : sur mobile en tête, sur grand écran au centre */}
            <div className="reveal order-first mx-auto lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="relative grid h-64 w-64 place-items-center sm:h-80 sm:w-80">
                <span aria-hidden="true" className="spin-slow absolute inset-0 rounded-full border-2 border-dashed border-brand/30" />
                <span aria-hidden="true" className="spin-slow-rev absolute inset-6 rounded-full border border-brand/20 sm:inset-8">
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-light shadow-[0_0_12px_rgba(124,194,67,0.8)]" />
                  <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand" />
                </span>
                <div className="gradient-brand relative grid h-40 w-40 place-items-center rounded-full text-center text-white shadow-2xl shadow-brand/40 ring-8 ring-white sm:h-48 sm:w-48">
                  <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand-light/20 [animation-duration:3s]" />
                  <div className="relative px-4">
                    <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} sizes="130px" className="mx-auto h-auto w-28 brightness-0 invert sm:w-32" />
                  </div>
                </div>
              </div>
            </div>

            {pillars.map((p, i) => {
              const gauche = i < 2;
              return (
                <article
                  key={p.title}
                  className={`partner-tile reveal group relative rounded-[1.75rem] bg-white p-7 lg:self-stretch ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/15 hover:ring-brand/30 ${
                    gauche ? "lg:col-start-1 lg:text-right" : "lg:col-start-3"
                  } ${i % 2 === 0 ? "lg:row-start-1" : "lg:row-start-2"}`}
                >
                  {/* Trait relié à l'emblème */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 hidden w-10 border-t-2 border-dashed border-brand/30 lg:block ${gauche ? "-right-10" : "-left-10"}`}
                  >
                    <span className={`absolute -top-[5px] h-2 w-2 rounded-full bg-brand ${gauche ? "-right-1" : "-left-1"}`} />
                  </span>
                  <div className={`relative flex items-center gap-4 ${gauche ? "lg:flex-row-reverse" : ""}`}>
                    <span className="gradient-brand grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon d={p.icon} size={26} />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold tracking-widest text-brand">MISSION 0{i + 1}</p>
                      <h3 className="text-2xl font-bold text-ink">{p.title}</h3>
                    </div>
                  </div>
                  <p className="relative mt-4 leading-relaxed text-muted">{p.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= EN VIDÉO (s'agrandit au défilement) ================= */}
      <ScrollVideo
        videoId={ABOUT_VIDEO_ID}
        poster="/assets/img/community/classe.jpg"
        posterAlt="Aperçu de la vidéo de présentation de WomanCode : une salle de formation"
        title="Nous formons la prochaine génération de femmes tech."
      />

      {/* ================= PROGRAMMES (bento) ================= */}
      <section aria-labelledby="programmes-titre" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow n={3}>Nos programmes</Eyebrow>
            <h2 id="programmes-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">Un parcours pour chaque étape.</h2>
          </div>
          <Link href="/programmes" className={btnGhost}>
            Tous les programmes <Arrow />
          </Link>
        </div>
        <div className="mt-14 grid auto-rows-[17rem] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {progs.map((p, i) => (
            <Link
              key={p.slug}
              href={`/programmes/${p.slug}`}
              className={`reveal group relative overflow-hidden rounded-[2rem] bg-ink text-white ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 580px, (min-width: 768px) 100vw, 100vw" : "(min-width: 1024px) 290px, (min-width: 768px) 50vw, 100vw"}
                  className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-60"
                />
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur transition duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-ink">
                <Arrow />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Programme 0{i + 1}</p>
                <h3 className={`mt-2 font-bold leading-tight ${i === 0 ? "text-3xl md:text-4xl" : "text-xl"}`}>{p.nomFr}</h3>
                {p.descriptionFr && (
                  <p className={`mt-3 text-white/80 ${i === 0 ? "max-w-md text-base md:text-lg" : "line-clamp-2 max-h-0 text-sm opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100"}`}>
                    {p.descriptionFr}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= IMPACT (bento sombre, chiffres animés) ================= */}
      <section aria-labelledby="impact-titre" className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-brand/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow light n={4}>Notre impact</Eyebrow>
              <h2 id="impact-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
                Derrière chaque chiffre, <span className="text-brand-light">une histoire</span>.
              </h2>
            </div>
            <Link href="/impact" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold transition hover:bg-white hover:text-ink">
              Voir notre impact <Arrow />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
            {/* Grande carte (cliquable) */}
            <Link href="/impact/femmes-formees" className="reveal group relative overflow-hidden rounded-[2rem] ring-1 ring-white/10 transition hover:ring-brand-light/50 lg:row-span-2">
              <Image src="/assets/img/community/classe.jpg" alt="" fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-80" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/5" />
              <div className="relative flex h-full min-h-[22rem] flex-col justify-end p-8">
                <AnimatedNumber value={2500} suffix="+" className="font-display text-6xl font-bold tracking-tight text-brand-light md:text-7xl" />
                <p className="mt-3 text-xl font-semibold">femmes et jeunes filles formées</p>
                <p className="mt-2 text-white/70">aux métiers du numérique, de l&apos;innovation, du leadership et de l&apos;entrepreneuriat depuis 2019.</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-light">
                  Découvrir leur histoire
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:translate-x-1 group-hover:bg-brand-light group-hover:text-ink">
                    <Arrow />
                  </span>
                </span>
              </div>
            </Link>

            {[
              { value: 1000, label: "jeunes filles formées en deux ans", prog: "Elenge Mwasi Connekt", href: "/impact/elenge-mwasi-connekt", note: "avec le PNUD et le Ministère de la Jeunesse" },
              { value: 800, label: "jeunes filles sensibilisées", prog: "Nana Digital Tour", href: "/impact/nana-digital-tour", note: "conférences, panels et ateliers dans six villes" },
              { value: 200, label: "ambassadrices formées", prog: "Digi'Elle", href: "/impact/ambassadrices", note: "engagées comme actrices du changement" },
            ].map((c) => (
              <Link key={c.prog} href={c.href} className="reveal group rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-brand-light/50 hover:bg-white/10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">{c.prog}</p>
                <AnimatedNumber value={c.value} suffix="+" className="mt-4 block font-display text-5xl font-bold tracking-tight" />
                <p className="mt-2 font-semibold">{c.label}</p>
                <p className="mt-1 text-sm text-white/60">{c.note}</p>
              </Link>
            ))}

            {/* Territoires (cliquable) */}
            <Link href="/impact/localites" className="reveal group relative rounded-[2rem] bg-gradient-to-br from-brand to-brand-light p-8 text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/40">
              <span aria-hidden="true" className="absolute right-6 top-6 grid h-9 w-9 place-items-center rounded-full bg-white/20 transition duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-brand-dark">
                <Arrow />
              </span>
              <div className="flex items-baseline gap-3 pr-12">
                <AnimatedNumber value={10} suffix="+" className="font-display text-5xl font-bold tracking-tight" />
                <p className="font-semibold">localités couvertes</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {[...villes, "Togo"].map((v) => (
                  <li key={v} className={`rounded-full px-3 py-1 text-xs font-semibold ${v === "Togo" ? "bg-ink text-white" : "bg-white/20"}`}>
                    {v}
                  </li>
                ))}
              </ul>
              <span className="sr-only">Découvrir notre présence, du Congo à l&apos;Afrique</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= PARTENAIRES : en-tête + bandeau défilant en couleurs ================= */}
      <section id="partenaires" aria-labelledby="partenaires-titre" className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32">
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute -right-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="reveal mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow n={5}>Ils nous font confiance</Eyebrow>
            <h2 id="partenaires-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
              Ensemble, on va <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">plus loin.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Institutions, réseaux tech et entreprises s&apos;engagent à nos côtés pour former, équiper et accompagner les
              femmes du numérique.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <Link href="/partenaires#devenir-partenaire" className={btnPrimary}>
              Devenir partenaire <Arrow className="transition group-hover:translate-x-1" />
            </Link>
            <Link href="/partenaires" className={btnGhost}>
              Nos partenaires
            </Link>
          </div>
        </div>

        {/* Bandeau : la liste est répétée pour remplir les grands écrans, puis doublée pour une boucle sans à-coup. */}
        <div className="marquee mt-16 overflow-hidden py-4">
          <ul className="marquee-track gap-6 pr-6 [animation-duration:40s]">
            {[0, 1, 2, 3].flatMap((r) =>
              partenaires.map((p) => {
                const dup = r > 0;
                const carte = (
                  <>
                    <Image src={p.image!} alt={dup ? "" : p.nom} width={200} height={100} className="max-h-12 w-auto max-w-[8.5rem] object-contain sm:max-h-[4.5rem] sm:max-w-[11rem] transition duration-500 group-hover:scale-110" />
                    <span className="absolute inset-x-0 bottom-3 text-center text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brand opacity-0 transition duration-300 group-hover:opacity-100">{p.nom}</span>
                  </>
                );
                const cls =
                  "partner-tile group relative grid h-24 w-44 place-items-center rounded-[1.5rem] bg-white px-5 sm:h-32 sm:w-60 sm:rounded-[1.75rem] sm:px-6 shadow-[0_10px_30px_-18px_rgba(18,38,27,0.35)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/15";
                return (
                  <li key={`${p.nom}-${r}`} className={dup ? "marquee-dup" : ""} aria-hidden={dup || undefined}>
                    {p.lien ? (
                      <a href={p.lien} target="_blank" rel="noopener noreferrer" tabIndex={dup ? -1 : undefined} className={cls}>{carte}</a>
                    ) : (
                      <div className={cls}>{carte}</div>
                    )}
                  </li>
                );
              }),
            )}
          </ul>
        </div>
      </section>

      {/* ================= S'ENGAGER : trois cartes photo ================= */}
      <section aria-labelledby="engager-titre" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="reveal grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow n={6}>S&apos;engager</Eyebrow>
            <h2 id="engager-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
              Choisissez votre <span className="text-brand">façon d&apos;agir</span>.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted lg:col-span-5">
            Bénéficiaire, ambassadrice, partenaire ou donatrice : il y a une place pour vous dans WomanCode.
          </p>
        </div>

        {/* Cartes qui s'étirent : celle survolée s'ouvre, les autres se resserrent.
            Au repos, la carte mise en avant (« Faire un don ») est ouverte. */}
        <ul className="engage-list mt-14 flex flex-col gap-4 lg:h-[36rem] lg:flex-row">
          {engage.map((e, i) => (
            <li key={e.title} className={`engage-card reveal relative ${e.featured ? "is-open" : ""}`}>
              <Link
                href={e.href}
                className={`group relative flex h-full min-h-[28rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-7 pt-24 text-white md:p-9 md:pt-28 lg:min-h-0 ${e.featured ? "ring-2 ring-brand-light" : ""}`}
              >
                <Image src={e.image} alt="" fill sizes="(min-width: 1024px) 700px, 100vw" className={`engage-img object-cover ${"imagePos" in e ? e.imagePos : ""}`} />
                <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t ${e.featured ? "from-brand-dark via-brand-dark/50" : "from-ink via-ink/50"} to-ink/10`} />

                {/* Numéro + icône */}
                <div className="absolute inset-x-7 top-7 flex items-start justify-between md:inset-x-9 md:top-9">
                  <span className="font-display text-sm font-bold text-white/80">0{i + 1}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-md transition duration-500 group-hover:rotate-12 group-hover:bg-brand-light group-hover:text-ink">
                    <Icon d={e.icon} size={22} />
                  </span>
                </div>

                {/* Titre vertical quand la carte est resserrée (grand écran) */}
                <span aria-hidden="true" className="engage-vertical absolute bottom-9 left-7 hidden whitespace-nowrap font-display text-2xl font-bold [writing-mode:vertical-rl] rotate-180 lg:block">
                  {e.title}
                </span>

                {/* Contenu quand la carte est ouverte */}
                <div className="engage-body relative max-w-md">
                  {e.featured && <span className="mb-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-dark">Le plus utile</span>}
                  <h3 className="text-3xl font-bold md:text-4xl">{e.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/85">{e.text}</p>
                  <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition duration-300 group-hover:bg-brand-light">
                    {e.cta} <Arrow className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= AMBASSADRICES ================= */}
      <section id="ambassadrices" aria-labelledby="ambassadrices-titre" className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-light/15 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow light n={7}>Notre communauté</Eyebrow>
              <h2 id="ambassadrices-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
                Elles portent <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">la mission.</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/70">Des femmes engagées qui portent la vision de WomanCode dans leur communauté.</p>
            </div>
            <Link href="/ambassadrices/toutes" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-semibold backdrop-blur transition hover:bg-white hover:text-ink">
              Toutes nos ambassadrices <Arrow />
            </Link>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ambassadrices.slice(0, 3).map((a, i) => {
              const p = getProfil(slugify(a.nom));
              const presidente = /pr[ée]sidente/i.test(p?.titre ?? a.roleFr ?? "");
              return (
                <Link
                  key={a.nom}
                  href={`/ambassadrices/${slugify(a.nom)}`}
                  aria-label={`${p?.nom ?? a.nom} : découvrir son histoire`}
                  className={`reveal group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-ink shadow-[0_30px_70px_-25px_rgba(0,0,0,0.7)] ring-1 ring-white/10 outline-none transition-transform duration-500 hover:-translate-y-2 focus-visible:ring-4 focus-visible:ring-brand ${i === 1 ? "lg:mt-14" : ""}`}
                >
                  {a.image && (
                    <Image src={a.image} alt={`Portrait de ${p?.nom ?? a.nom}`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
                  )}
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                  <span aria-hidden="true" className="gradient-brand absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                  {presidente && (
                    <span className="gradient-brand absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-widest text-white shadow-lg">
                      ★ À la tête du réseau
                    </span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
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
        </div>
      </section>


      {/* ================= TÉMOIGNAGES ================= */}
      <section id="temoignages" aria-labelledby="temoignages-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:py-32">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow n={8}>Témoignages</Eyebrow>
            <h2 id="temoignages-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">Elles racontent leur parcours.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/temoignages" className={btnGhost}>
              Tous les témoignages <Arrow />
            </Link>
            <Link href="/temoignages/deposer" className={btnPrimary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg> Déposer un témoignage
            </Link>
          </div>
        </div>
        <div className="mt-14">
          <TemoignagesCarousel items={temoignages} />
        </div>
      </section>

      {/* ================= GALERIE ================= */}
      <section id="galerie" aria-labelledby="galerie-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 md:pb-32">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow n={9}>Galerie</Eyebrow>
            <h2 id="galerie-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">
              WomanCode <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">en images.</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Cliquez sur une photo pour l&apos;agrandir et revivre les moments forts de la communauté.</p>
          </div>
          <Link href="/galerie" className={btnGhost}>
            Voir toute la galerie <Arrow />
          </Link>
        </div>
        <div className="mt-14">
          <GalleryGrid photos={photosGalerie} variant="bento" moreHref="/galerie" moreCount={Math.max(0, photosGalerie.length - 3)} />
        </div>
      </section>

      {/* ================= ACTUALITÉS ================= */}
      <section aria-labelledby="actus-titre" className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow n={10}>Actualités</Eyebrow>
            <h2 id="actus-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-[3.25rem]">Ce qui se passe chez WomanCode.</h2>
          </div>
          <Link href="/actualites" className={btnGhost}>
            Toutes les actualités <Arrow />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {actualites.map((a) => (
            <Link key={a.slug} href={`/actualites/${a.slug}`} className="reveal group flex flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/10">
              <div className="relative aspect-[16/10] overflow-hidden bg-brand/10">
                {couverture(a) && <Image src={couverture(a)!} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                <BadgesMedia a={a} className="absolute bottom-4 left-4" />
                <span aria-hidden="true" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition duration-500 group-hover:rotate-[-45deg] group-hover:bg-brand group-hover:text-white">
                  <Arrow />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                {a.datePub && (
                  <p className="text-sm text-muted">
                    {new Date(a.datePub).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                )}
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink transition group-hover:text-brand">{a.titreFr}</h3>
                {a.extraitFr && <p className="mt-2 line-clamp-2 text-muted">{a.extraitFr}</p>}
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                  Lire l&apos;article <Arrow className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= SOUTIEN : texte à gauche, photo du don à droite ================= */}
      <section aria-labelledby="soutien-titre" className="mx-auto max-w-6xl px-4 pb-24 md:pb-32">
        <div className="relative isolate grid overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white shadow-2xl shadow-brand/25 lg:grid-cols-2">
          <div aria-hidden="true" className="absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-24 left-1/3 -z-10 h-72 w-72 rounded-full bg-white/10" />
          <div className="reveal px-7 py-14 md:px-14 md:py-20">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-white/85">
              <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-white/70" />
              Soutenir WomanCode
            </p>
            <h2 id="soutien-titre" className="text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-[3.5rem]">Votre soutien peut ouvrir une porte.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
              Chaque contribution finance des formations et du matériel pour les femmes et les jeunes filles au Congo.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/don" className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-lg transition hover:bg-ink hover:text-white">
                Faire un don <Arrow className="transition group-hover:translate-x-1" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
                Nous rejoindre
              </Link>
            </div>
          </div>
          {/* Photo du don (le texte imprimé à gauche de l'affiche est recadré) */}
          <div className="relative min-h-[20rem] lg:min-h-full">
            <Image src="/assets/img/community/don.jpg" alt="Des jeunes filles sourient devant un ordinateur pendant une formation WomanCode" fill sizes="(min-width: 1024px) 576px, 100vw" className="object-cover object-right" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-brand/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-brand/70 lg:via-transparent" />
          </div>
        </div>
      </section>

      {/* ================= CONTACT : panneau sombre + formulaire ================= */}
      <section id="contact" aria-labelledby="contact-titre" className="scroll-mt-24 bg-soft py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal grid overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.35)] ring-1 ring-black/5 lg:grid-cols-12">
            {/* Panneau d'informations */}
            <div className="relative isolate overflow-hidden bg-ink p-8 text-white md:p-12 lg:col-span-5">
              <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
              <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-40" />

              <Eyebrow light n={11}>Contact</Eyebrow>
              <h2 id="contact-titre" className="text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">
                Parlons <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">ensemble.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/70">
                Une question, une idée de partenariat ou l&apos;envie de nous rejoindre ? Écrivez-nous, nous vous répondons rapidement.
              </p>

              <ul className="mt-10 space-y-3">
                {contactItems.map((c) => {
                  const contenu = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-brand-light ring-1 ring-white/15 transition duration-300 group-hover:bg-brand-light group-hover:text-ink">
                        <Icon d={c.icon} size={22} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/50">{c.title}</span>
                        <span className="mt-0.5 block break-words font-medium text-white">{c.value}</span>
                      </span>
                      {c.href && (
                        <span aria-hidden="true" className="text-white/40 transition duration-300 group-hover:translate-x-1 group-hover:text-brand-light">
                          <Arrow />
                        </span>
                      )}
                    </>
                  );
                  const cls = "group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition";
                  return (
                    <li key={c.title}>
                      {c.href ? (
                        <a href={c.href} className={`${cls} hover:border-brand-light/40 hover:bg-white/[0.08]`}>{contenu}</a>
                      ) : (
                        <div className={cls}>{contenu}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/60">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-light opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-light" />
                </span>
                {site.contact.city}, {site.contact.country}
              </p>
            </div>

            {/* Formulaire */}
            <div className="p-8 md:p-12 lg:col-span-7">
              <p className="font-display text-2xl font-bold text-ink">Envoyez-nous un message</p>
              <p className="mt-2 text-muted">Tous les champs sont obligatoires, sauf le téléphone.</p>
              <div className="mt-8">
                <ContactForm bare />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
