import type { Metadata } from "next";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import { Arrow, Icon } from "@/components/ui";
import { getProgrammes } from "@/lib/content";
import type { ProgrammeDetail } from "@/lib/programmes";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = pageMeta({ title: "Questions fréquentes", description: "Tout savoir sur WomanCode : qui peut participer, nos programmes, devenir ambassadrice ou partenaire, faire un don et nous contacter.", path: "/faq" });

// Questions construites à partir des programmes à jour (gérés dans l'admin).
function contenuFaq(programmesPhares: ProgrammeDetail[]) {
  const academy = programmesPhares.find((p) => p.slug === "womancode-academy");
  const tour = programmesPhares.find((p) => p.slug === "nana-digital-tour");

  // Réponses rédigées uniquement à partir des contenus validés (documents des programmes et du site).
  // `texte` sert aussi aux données structurées FAQPage pour Google.
  type Question = { q: string; texte: string; lien?: { href: string; label: string } };

  const questions: Question[] = [
    {
      q: "Qu'est-ce que WomanCode ?",
      texte:
        "Fondée en 2019 à Brazzaville, WomanCode est une organisation engagée dans la promotion du leadership féminin, de l'inclusion numérique et de l'autonomisation économique des femmes et des jeunes filles grâce aux technologies. Sa devise : former, inspirer, connecter, transformer.",
      lien: { href: "/a-propos", label: "En savoir plus sur WomanCode" },
    },
    {
      q: "Qui peut participer aux programmes ?",
      texte:
        "Nos programmes s'adressent aux femmes et aux jeunes filles qui souhaitent développer leurs compétences numériques, leur leadership ou leur projet entrepreneurial. Chaque programme a son public : Elenge Mwasi Connekt et le Nana Digital Tour visent les jeunes filles, Femme Élite accompagne les femmes dans leur parcours professionnel.",
    },
    {
      q: "Quels programmes proposez-vous ?",
      texte: `WomanCode porte ${programmesPhares.length} programmes phares : ${programmesPhares.map((p) => p.nom).join(", ")}.`,
      lien: { href: "/programmes", label: "Voir tous les programmes" },
    },
    {
      q: "Quelles compétences puis-je acquérir ?",
      texte: `La WomanCode Academy forme notamment en : ${(academy?.liste ?? []).join(", ").toLowerCase()}.`,
      lien: { href: "/programmes/womancode-academy", label: "Découvrir la WomanCode Academy" },
    },
    {
      q: "Comment m'inscrire à une formation ?",
      texte:
        "Écrivez-nous via le formulaire de contact en précisant le programme qui vous intéresse. Nous vous informerons des prochaines sessions et de leurs modalités. Les nouvelles sessions sont aussi annoncées dans nos actualités.",
      lien: { href: "/contact", label: "Nous écrire" },
    },
    {
      q: "Où intervenez-vous ?",
      texte: `WomanCode couvre plus de 10 localités au Congo, notamment ${(tour?.liste ?? []).join(", ")}. L'organisation s'ouvre aussi à l'Afrique, avec de premières ambassadrices au Togo.`,
      lien: { href: "/programmes/womancode-afrique", label: "WomanCode s'ouvre à l'Afrique" },
    },
    {
      q: "Comment devenir ambassadrice WomanCode ?",
      texte:
        "Les ambassadrices sont identifiées, formées et accompagnées à travers le programme Digi'Elle (leadership, prise de parole, gestion de projets, innovation, engagement citoyen). Plus de 200 jeunes femmes ont déjà été formées. Pour proposer votre candidature, contactez-nous.",
      lien: { href: "/ambassadrices", label: "Rencontrer nos ambassadrices" },
    },
    {
      q: "Mon organisation peut-elle devenir partenaire ?",
      texte:
        "Oui. Institutions, entreprises et ONG peuvent financer une formation, accueillir une étape du Nana Digital Tour, offrir du matériel, proposer des stages ou co-organiser un événement. Elenge Mwasi Connekt, par exemple, est mené avec le PNUD et le Ministère de la Jeunesse.",
      lien: { href: "/partenaires#devenir-partenaire", label: "Proposer un partenariat" },
    },
    {
      q: "Comment soutenir WomanCode ?",
      texte:
        "Vous pouvez faire un don, offrir du matériel informatique ou partager vos compétences comme formatrice, formateur ou mentor. Chaque contribution finance des formations et du matériel pour les participantes.",
      lien: { href: "/don", label: "Faire un don" },
    },
    {
      q: "Comment vous contacter ?",
      texte: `Par e-mail à ${site.contact.email}, par téléphone au ${site.contact.phoneLabel}, ou via notre formulaire de contact. Nous sommes basées à ${site.contact.city}, ${site.contact.country}.`,
      lien: { href: "/contact", label: "Page contact" },
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.texte },
    })),
  };
  return { questions, jsonLd };
}

// Questions regroupées par thème (index dans `questions`).
const themes = [
  { id: "womancode", titre: "WomanCode", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0", items: [0] },
  { id: "programmes", titre: "Programmes et formations", icon: "M22 10 12 5 2 10l10 5 10-5Zm-16 2v5c3 2 9 2 12 0v-5", items: [1, 2, 3, 4, 5] },
  { id: "engager", titre: "S'engager", icon: "M12 20s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z", items: [6, 7, 8] },
  { id: "contact", titre: "Nous contacter", icon: "M4 6h16v12H4V6Zm0 0 8 7 8-7", items: [9] },
];

export const revalidate = 300;

export default async function FaqPage() {
  const { questions, jsonLd } = contenuFaq(await getProgrammes());
  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink pb-20 pt-36 text-white md:pb-24 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <BackButton href="/ambassadrices" light className="fade-up mb-8" style={{ "--d": "0.05s" } as React.CSSProperties} />
            <p className="fade-up mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={{ "--d": "0.12s" } as React.CSSProperties}>
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> FAQ
            </p>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ "--d": "0.2s" } as React.CSSProperties}>
              Questions <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">fréquentes.</span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={{ "--d": "0.35s" } as React.CSSProperties}>
              Les réponses aux questions que l&apos;on nous pose le plus souvent. Vous ne trouvez pas la vôtre ? Écrivez-nous.
            </p>
          </div>
          {/* Accès rapide aux thèmes */}
          <nav aria-label="Thèmes" className="fade-up lg:col-span-5" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <ul className="grid grid-cols-2 gap-3">
              {themes.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="group flex h-full flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl transition hover:border-brand-light/50 hover:bg-white/15">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-light transition group-hover:bg-brand-light group-hover:text-ink">
                      <Icon d={t.icon} size={20} />
                    </span>
                    <span className="text-sm font-semibold leading-snug">{t.titre}</span>
                    <span className="text-xs text-white/55">{t.items.length} question{t.items.length > 1 ? "s" : ""}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ================= QUESTIONS ================= */}
      <section aria-label="Questions et réponses" className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Colonne latérale (collante sur grand écran) */}
          <aside className="order-last lg:order-none lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="hidden text-xs font-bold uppercase tracking-[0.25em] text-brand lg:block">Sommaire</p>
              <ul className="mt-5 hidden space-y-1 lg:block">
                {themes.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="group flex items-center justify-between rounded-xl px-4 py-3 font-semibold text-ink/75 transition hover:bg-soft hover:text-ink">
                      {t.titre}
                      <span className="text-xs font-bold text-muted transition group-hover:text-brand">{String(t.items.length).padStart(2, "0")}</span>
                    </a>
                  </li>
                ))}
              </ul>
              {/* Carte contact */}
              <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink p-7 text-white lg:mt-8">
                <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-brand/50 blur-3xl" />
                <p className="font-display text-xl font-bold">Une autre question ?</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">Notre équipe vous répond rapidement.</p>
                <CopierContact valeur={site.contact.email} quoi="l'adresse e-mail" className="mt-5 block break-words text-sm font-semibold text-brand-light hover:text-white">{site.contact.email}</CopierContact>
                <CopierContact valeur={site.contact.phoneLabel} quoi="le numéro de téléphone" className="mt-1 block text-sm font-semibold text-brand-light hover:text-white">{site.contact.phoneLabel}</CopierContact>
                <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-brand-light">
                  Nous écrire <Arrow />
                </Link>
              </div>
            </div>
          </aside>

          {/* Questions par thème */}
          <div className="space-y-14 lg:col-span-8">
            {themes.map((t) => (
              <div key={t.id} id={t.id} className="scroll-mt-28">
                <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-ink">
                  <span className="gradient-brand grid h-10 w-10 place-items-center rounded-xl text-white">
                    <Icon d={t.icon} size={20} />
                  </span>
                  {t.titre}
                </h2>
                <div className="space-y-3">
                  {t.items.map((n) => {
                    const x = questions[n]!;
                    return (
                      <details key={x.q} open={n === 0} className="group rounded-[1.5rem] bg-white ring-1 ring-black/5 transition open:shadow-2xl open:shadow-brand/10 open:ring-brand/25">
                        <summary className="flex cursor-pointer list-none items-center gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                          <span className="font-display text-sm font-bold text-brand/60 group-open:text-brand">{String(n + 1).padStart(2, "0")}</span>
                          <span className="flex-1 font-display text-lg font-semibold text-ink">{x.q}</span>
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-soft text-brand transition duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          </span>
                        </summary>
                        <div className="px-5 pb-6 pl-[3.25rem] leading-relaxed text-muted md:px-6 md:pl-[3.75rem]">
                          <p>{x.texte}</p>
                          {x.lien && (
                            <Link href={x.lien.href} className="group/l mt-4 inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-dark">
                              {x.lien.label}
                              <span className="transition group-hover/l:translate-x-1"><Arrow /></span>
                            </Link>
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        // Contenu statique contrôlé par nous, aucune donnée utilisateur.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
