import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import BackButton from "@/components/BackButton";
import { Arrow, Eyebrow, Icon } from "@/components/ui";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Contact", description: `Contactez WomanCode à ${site.contact.city} : par e-mail, par téléphone ou via notre formulaire. Participer, devenir partenaire, faire un don.`, path: "/contact" });

const adresse = `${site.contact.street}, ${site.contact.city}`;
// Lien vers la carte (pas d'intégration : aucun traceur tiers chargé sur la page).
const carte = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.contact.street.split(",")[0]}, ${site.contact.city}, Congo`)}`;

const coordonnees = [
  { titre: "E-mail", valeur: site.contact.email, href: `mailto:${site.contact.email}`, icon: "M4 6h16v12H4V6Zm0 0 8 7 8-7" },
  { titre: "Téléphone", valeur: site.contact.phoneLabel, href: `tel:${site.contact.phone}`, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { titre: "Adresse", valeur: adresse, detail: site.contact.landmark, href: null, icon: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

const d = (v: string) => ({ "--d": v }) as React.CSSProperties;

const raccourcis = [
  { titre: "Rejoindre un programme", texte: "Formations, leadership, entrepreneuriat numérique.", href: "/programmes", icon: "M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" },
  { titre: "Devenir partenaire", texte: "Institutions, entreprises, ONG : agissons ensemble.", href: "/partenaires#devenir-partenaire", icon: "M16 11a4 4 0 1 0-8 0M3 20a6 6 0 0 1 9-5.2A6 6 0 0 1 21 20M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" },
  { titre: "Faire un don", texte: "Financer des formations et du matériel.", href: "/don#formulaire", icon: "M12 21s-7.5-4.6-9.6-9.4A5.3 5.3 0 0 1 12 5.6a5.3 5.3 0 0 1 9.6 6C19.5 16.4 12 21 12 21Z" },
  { titre: "Questions fréquentes", texte: "Peut-être la réponse s'y trouve déjà.", href: "/faq", icon: "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" },
];

export default function ContactPage() {
  return (
    <>
      {/* ================= HÉROS SOMBRE ================= */}
      <section className="relative isolate -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pb-52 md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-30" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-10">
          <div className="max-w-3xl">
            <BackButton href="/" light className="fade-up mb-8" style={d("0.05s")} />
            <p className="fade-up mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-light" style={d("0.12s")}>
              <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" /> Contact
            </p>
            <h1 className="fade-up text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" style={d("0.2s")}>
              Parlons <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">ensemble.</span>
            </h1>
            <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={d("0.35s")}>
              Une question, une idée de partenariat ou l&apos;envie de nous rejoindre ? Écrivez-nous, nous vous répondons rapidement.
            </p>
          </div>
          <div className="fade-up flex flex-wrap gap-3" style={d("0.5s")}>
            <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-md transition hover:bg-white hover:text-ink">
              <Icon d={coordonnees[0].icon} size={18} /> Écrire un e-mail
            </a>
            <a href={`tel:${site.contact.phone}`} className="gradient-brand inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg shadow-brand/30 transition hover:shadow-xl">
              <Icon d={coordonnees[1].icon} size={18} /> Appeler
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="form-titre" className="relative z-10 -mt-32 px-4 pb-20 md:-mt-36 md:pb-28">
        <div className="fade-up mx-auto grid max-w-6xl overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 lg:grid-cols-12" style={d("0.6s")}>
          {/* Panneau des coordonnées */}
          <div className="relative isolate overflow-hidden bg-ink p-8 text-white md:p-12 lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
            <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-40" />

            <Eyebrow light>Nos coordonnées</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Nous <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">trouver.</span>
            </h2>

            <ul className="mt-8 space-y-3">
              {coordonnees.map((c) => {
                const cls = "group flex items-start gap-3 rounded-2xl sm:gap-4 border border-white/10 bg-white/[0.04] p-4 transition";
                const icone = (
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-brand-light ring-1 ring-white/15 transition duration-300 group-hover:bg-brand-light group-hover:text-ink">
                    <Icon d={c.icon} size={22} />
                  </span>
                );
                const titre = <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/50">{c.titre}</span>;
                return (
                  <li key={c.titre}>
                    {c.href ? (
                      <a href={c.href} className={`${cls} items-center hover:border-brand-light/40 hover:bg-white/[0.08]`}>
                        {icone}
                        <span className="min-w-0 flex-1">
                          {titre}
                          <span className="mt-0.5 block break-words text-sm font-medium text-white sm:text-base">{c.valeur}</span>
                        </span>
                        <span aria-hidden="true" className="text-white/40 transition duration-300 group-hover:translate-x-1 group-hover:text-brand-light">
                          <Arrow />
                        </span>
                      </a>
                    ) : (
                      <address className={`${cls} not-italic`}>
                        {icone}
                        <span className="min-w-0 flex-1">
                          {titre}
                          <span className="mt-0.5 block font-medium text-white">{c.valeur}</span>
                          {c.detail && <span className="mt-1 block text-sm text-white/55">{c.detail}</span>}
                          <a href={carte} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-brand-light transition hover:bg-brand-light hover:text-ink">
                            Voir sur la carte <span className="sr-only">(nouvel onglet)</span> <Arrow />
                          </a>
                        </span>
                      </address>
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
            <h2 id="form-titre" className="font-display text-2xl font-bold text-ink">Envoyez-nous un message</h2>
            <p className="mt-2 text-muted">Tous les champs sont obligatoires, sauf le téléphone.</p>
            <div className="mt-8">
              <ContactForm bare />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="raccourcis-titre" className="bg-soft py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Eyebrow>Raccourcis</Eyebrow>
          <h2 id="raccourcis-titre" className="text-3xl font-bold md:text-4xl">Vous cherchez plutôt…</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {raccourcis.map((r, i) => (
              <Link key={r.titre} href={r.href} className="partner-tile group relative flex flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand/15">
                <span className="flex items-center justify-between">
                  <span className="gradient-brand grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon d={r.icon} size={22} />
                  </span>
                  <span className="font-display text-sm font-bold text-ink/25">0{i + 1}</span>
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-ink transition group-hover:text-brand">{r.titre}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.texte}</p>
                <span className="mt-6 grid h-10 w-10 place-items-center rounded-full bg-soft text-brand transition duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
