import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner, PageHero } from "@/components/ui";
import { programmesPhares } from "@/lib/programmes";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Tout savoir sur WomanCode : qui peut participer, nos programmes, devenir ambassadrice ou partenaire, faire un don et nous contacter.",
  alternates: { canonical: "/faq" },
};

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

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "FAQ" }]}
        eyebrow="FAQ"
        title="Questions"
        highlight="fréquentes"
        intro="Les réponses aux questions que l'on nous pose le plus souvent. Vous ne trouvez pas la vôtre ? Écrivez-nous."
      />

      <section aria-label="Questions et réponses" className="mx-auto max-w-3xl px-4 py-16 md:py-24">
        <div className="space-y-4">
          {questions.map((x, i) => (
            <details key={x.q} open={i === 0} className="group rounded-2xl bg-soft ring-1 ring-black/5 open:bg-white open:shadow-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {x.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-brand ring-1 ring-brand/20 transition group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6 leading-relaxed text-muted">
                <p>{x.texte}</p>
                {x.lien && (
                  <Link href={x.lien.href} className="mt-3 inline-block font-semibold text-brand hover:text-brand-dark">
                    {x.lien.label} →
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Une autre question ?"
        text="Notre équipe vous répond rapidement."
        href="/contact"
        cta="Nous contacter"
      />

      <script
        type="application/ld+json"
        // Contenu statique contrôlé par nous, aucune donnée utilisateur.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
