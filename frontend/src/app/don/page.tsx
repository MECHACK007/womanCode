import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { Check, Eyebrow, Icon, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Faire un don",
  description:
    "Soutenez WomanCode : chaque contribution finance des formations et du matériel pour les femmes et les jeunes filles au Congo.",
  alternates: { canonical: "/don" },
};

const usages = [
  "Des sessions de formation aux métiers du numérique",
  "Du matériel informatique pour les participantes",
  "Les étapes du Nana Digital Tour dans de nouvelles villes",
  "L'accompagnement des futures ambassadrices",
];

const facons = [
  { titre: "Don financier", texte: "Contribuez au financement des formations et des programmes.", icon: "M12 2v20m5-17H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
  { titre: "Don de matériel", texte: "Ordinateurs, tablettes, vidéoprojecteurs : offrez-leur une seconde vie utile.", icon: "M4 5h16v10H4V5Zm-2 14h20M9 19l1-4h4l1 4" },
  { titre: "Don de compétences", texte: "Devenez formatrice, formateur ou mentor bénévole sur votre domaine d'expertise.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" },
];

export default function DonPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "Faire un don" }]}
        eyebrow="Faire un don"
        title="Votre soutien peut"
        highlight="ouvrir une porte"
        intro="Chaque contribution finance des formations et du matériel pour les femmes et les jeunes filles. Ensemble, faisons du numérique un droit pour toutes."
      />

      {/* ---------- À QUOI SERT VOTRE DON ---------- */}
      <section aria-labelledby="usage-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand/10 shadow-xl shadow-brand/15">
            <Image src="/assets/img/community/pratique.jpg" alt="Atelier pratique sur ordinateur avec des participantes WomanCode" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="reveal">
            <Eyebrow>À quoi sert votre don</Eyebrow>
            <h2 id="usage-titre" className="text-3xl font-bold md:text-4xl">Un impact direct sur le terrain</h2>
            <p className="mt-4 text-lg text-muted">
              Depuis 2019, plus de 2 500 femmes et jeunes filles ont été formées. Votre soutien permet de financer :
            </p>
            <ul className="mt-6 space-y-3">
              {usages.map((u) => (
                <li key={u} className="flex items-center gap-3 text-ink/85">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <Check />
                  </span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- FAÇONS DE DONNER ---------- */}
      <section aria-labelledby="facons-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Comment donner</Eyebrow>
            <h2 id="facons-titre" className="text-3xl font-bold md:text-4xl">Trois façons de soutenir WomanCode</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {facons.map((f) => (
              <article key={f.titre} className="reveal rounded-2xl bg-white p-7 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon d={f.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{f.titre}</h3>
                <p className="mt-2 text-muted">{f.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FORMULAIRE ---------- */}
      <section id="formulaire" aria-labelledby="form-titre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div className="reveal lg:col-span-2">
            <Eyebrow>Je soutiens WomanCode</Eyebrow>
            <h2 id="form-titre" className="text-3xl font-bold md:text-4xl">Faites-nous part de votre don</h2>
            <p className="mt-4 text-lg text-muted">
              Indiquez le type de don et, si vous le souhaitez, le montant envisagé. Notre équipe vous recontacte
              rapidement avec les modalités pour le finaliser.
            </p>
            <p className="mt-6 text-muted">
              Vous pouvez aussi nous joindre directement :{" "}
              <a href={`mailto:${site.contact.email}`} className="font-semibold text-brand hover:text-brand-dark">{site.contact.email}</a>
              {" · "}
              <a href={`tel:${site.contact.phone}`} className="font-semibold text-brand hover:text-brand-dark">{site.contact.phoneLabel}</a>
            </p>
          </div>
          <div className="reveal lg:col-span-3">
            <ContactForm
              type="don"
              placeholder="Ex. : je souhaite faire un don financier de… / offrir 3 ordinateurs portables / animer un atelier."
              submitLabel="Envoyer ma proposition de don"
            />
          </div>
        </div>
      </section>
    </>
  );
}
