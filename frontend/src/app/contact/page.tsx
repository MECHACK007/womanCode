import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Arrow, Eyebrow, Icon, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez WomanCode à ${site.contact.city} : par e-mail, par téléphone ou via notre formulaire. Participer, devenir partenaire, faire un don.`,
  alternates: { canonical: "/contact" },
};

const adresse = `${site.contact.street}, ${site.contact.city}`;
// Lien vers la carte (pas d'intégration : aucun traceur tiers chargé sur la page).
const carte = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.contact.street.split(",")[0]}, ${site.contact.city}, Congo`)}`;

const coordonnees = [
  { titre: "E-mail", valeur: site.contact.email, href: `mailto:${site.contact.email}`, icon: "M4 6h16v12H4V6Zm0 0 8 7 8-7" },
  { titre: "Téléphone", valeur: site.contact.phoneLabel, href: `tel:${site.contact.phone}`, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { titre: "Adresse", valeur: adresse, detail: site.contact.landmark, href: null, icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

const raccourcis = [
  { titre: "Rejoindre un programme", texte: "Formations, leadership, entrepreneuriat numérique.", href: "/programmes" },
  { titre: "Devenir partenaire", texte: "Institutions, entreprises, ONG : agissons ensemble.", href: "/partenaires#devenir-partenaire" },
  { titre: "Faire un don", texte: "Financer des formations et du matériel.", href: "/don#formulaire" },
  { titre: "Questions fréquentes", texte: "Peut-être la réponse s'y trouve déjà.", href: "/faq" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="Parlons"
        highlight="ensemble"
        intro="Une question, une idée de partenariat ou l'envie de nous rejoindre ? Écrivez-nous, nous vous répondons rapidement."
      />

      <section aria-labelledby="form-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Eyebrow>Nos coordonnées</Eyebrow>
            <h2 className="text-3xl font-bold md:text-4xl">Nous trouver</h2>
            <ul className="mt-8 space-y-6">
              {coordonnees.map((c) => (
                <li key={c.titre} className="flex items-start gap-4">
                  <span className="gradient-brand grid h-12 w-12 shrink-0 place-items-center rounded-full text-white">
                    <Icon d={c.icon} size={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted">{c.titre}</p>
                    {c.href ? (
                      <a href={c.href} className="break-words font-medium text-ink transition hover:text-brand">{c.valeur}</a>
                    ) : (
                      <address className="not-italic">
                        <p className="font-medium text-ink">{c.valeur}</p>
                        {c.detail && <p className="mt-1 text-sm text-muted">{c.detail}</p>}
                        <a href={carte} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark">
                          Voir sur la carte <span className="sr-only">(nouvel onglet)</span> <Arrow />
                        </a>
                      </address>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 id="form-titre" className="sr-only">Formulaire de contact</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="raccourcis-titre" className="bg-soft py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="raccourcis-titre" className="text-2xl font-bold md:text-3xl">Vous cherchez plutôt…</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {raccourcis.map((r) => (
              <Link key={r.titre} href={r.href} className="group rounded-2xl bg-white p-6 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand">{r.titre}</h3>
                <p className="mt-2 text-sm text-muted">{r.texte}</p>
                <span className="mt-4 inline-flex text-brand"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
