import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Eyebrow, Icon, PageHero } from "@/components/ui";
import { getPartenaires } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Partenaires",
  description:
    "Institutions, entreprises et organisations qui soutiennent WomanCode. Devenez partenaire de l'inclusion numérique des femmes au Congo.",
  alternates: { canonical: "/partenaires" },
};

const raisons = [
  { titre: "Un impact mesurable", texte: "2 500+ femmes formées et 5 000+ sensibilisées depuis 2019, dans plus de 10 localités du Congo.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
  { titre: "Des programmes éprouvés", texte: "Comme Elenge Mwasi Connekt, mené avec le PNUD et le Ministère de la Jeunesse : 1 000+ jeunes filles formées en deux ans.", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Un réseau qui grandit", texte: "200+ ambassadrices, une présence dans six villes du Congo et de premières ambassadrices au Togo.", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" },
];

const formes = [
  "Financer une session de formation ou un programme",
  "Accueillir une étape du Nana Digital Tour",
  "Offrir du matériel informatique",
  "Proposer des stages et des emplois aux participantes",
  "Mettre à disposition des formatrices, formateurs ou mentors",
  "Co-organiser un événement ou une campagne",
];

export default async function PartenairesPage() {
  const partenaires = await getPartenaires();

  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "Partenaires" }]}
        eyebrow="Partenaires"
        title="Ils nous font"
        highlight="confiance"
        intro="Institutions, entreprises et organisations : ensemble, nous rapprochons les femmes et les jeunes filles des opportunités du numérique."
      />

      <section aria-labelledby="logos-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 id="logos-titre" className="sr-only">Nos partenaires</h2>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {partenaires.map((p) => {
            const logo = (
              <Image src={p.image!} alt={p.nom} width={160} height={80} className="h-16 w-auto object-contain" />
            );
            return (
              <li key={`${p.nom}-${p.image}`} className="reveal grid place-items-center rounded-2xl bg-white p-6 ring-1 ring-black/5 transition hover:shadow-lg">
                {p.lien ? (
                  <a href={p.lien} target="_blank" rel="noopener noreferrer" aria-label={`${p.nom} (nouvel onglet)`}>{logo}</a>
                ) : (
                  logo
                )}
                <p className="mt-3 text-center text-sm font-medium text-muted">{p.nom}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="pourquoi-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Pourquoi nous rejoindre</Eyebrow>
            <h2 id="pourquoi-titre" className="text-3xl font-bold md:text-4xl">Un partenariat à fort impact</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {raisons.map((r) => (
              <article key={r.titre} className="reveal rounded-2xl bg-white p-7 ring-1 ring-black/5">
                <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon d={r.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{r.titre}</h3>
                <p className="mt-2 text-muted">{r.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="devenir-partenaire" aria-labelledby="devenir-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div className="reveal lg:col-span-2">
            <Eyebrow>Devenir partenaire</Eyebrow>
            <h2 id="devenir-titre" className="text-3xl font-bold md:text-4xl">Construisons ensemble</h2>
            <p className="mt-4 text-lg text-muted">Plusieurs façons de soutenir nos <Link href="/programmes" className="font-semibold text-brand hover:text-brand-dark">programmes</Link> :</p>
            <ul className="mt-6 space-y-3">
              {formes.map((f) => (
                <li key={f} className="flex gap-3 text-ink/85">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal lg:col-span-3">
            <ContactForm
              type="partenaire"
              placeholder="Présentez votre organisation et le partenariat envisagé."
              submitLabel="Proposer un partenariat"
            />
          </div>
        </div>
      </section>
    </>
  );
}
