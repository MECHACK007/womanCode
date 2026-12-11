import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner, Eyebrow, Icon, Initials, PageHero } from "@/components/ui";
import { getBureau } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Le bureau",
  description: "Le bureau de WomanCode : les femmes qui pilotent l'association et ses programmes au Congo.",
  alternates: { canonical: "/bureau" },
};

const missions = [
  { titre: "Piloter", texte: "Définir les orientations de WomanCode et veiller à la réalisation de sa mission.", icon: "M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" },
  { titre: "Coordonner", texte: "Organiser les programmes, les formations et les événements sur le terrain.", icon: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" },
  { titre: "Représenter", texte: "Porter la voix de WomanCode auprès des partenaires, des institutions et des communautés.", icon: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Zm7 10a7 7 0 0 1-14 0m7 7v3" },
];

export default async function BureauPage() {
  const membres = await getBureau();

  return (
    <>
      <PageHero
        crumbs={[{ label: "La communauté", href: "/ambassadrices" }, { label: "Le bureau" }]}
        eyebrow="La communauté"
        title="Le"
        highlight="bureau"
        intro="Les femmes engagées qui pilotent WomanCode, coordonnent ses programmes et portent sa mission au quotidien."
      />

      <section aria-labelledby="membres-titre" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="reveal max-w-2xl">
          <Eyebrow>L&apos;équipe dirigeante</Eyebrow>
          <h2 id="membres-titre" className="text-3xl font-bold md:text-4xl">Les membres du bureau</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {membres.map((m) => (
            <article key={m.nom} className="reveal group overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative aspect-[4/5] overflow-hidden bg-brand/10">
                {m.image ? (
                  <Image src={m.image} alt={m.nom} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                ) : (
                  <Initials name={m.nom} />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink">{m.nom}</h3>
                {m.roleFr && <p className="mt-1 text-sm font-medium text-brand">{m.roleFr}</p>}
                {m.bioFr && <p className="mt-3 text-sm leading-relaxed text-muted">{m.bioFr}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="role-titre" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal max-w-2xl">
            <Eyebrow>Son rôle</Eyebrow>
            <h2 id="role-titre" className="text-3xl font-bold md:text-4xl">Ce que fait le bureau</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {missions.map((m) => (
              <article key={m.titre} className="reveal rounded-2xl bg-white p-7 ring-1 ring-black/5">
                <div className="gradient-brand mb-5 grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon d={m.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{m.titre}</h3>
                <p className="mt-2 text-muted">{m.texte}</p>
              </article>
            ))}
          </div>
          <p className="reveal mt-10 text-muted">
            Sur le terrain, le bureau s&apos;appuie sur le réseau des{" "}
            <Link href="/ambassadrices" className="font-semibold text-brand hover:text-brand-dark">ambassadrices WomanCode</Link>.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Envie de vous engager à nos côtés ?"
        text="Bénévole, formatrice, mentore ou partenaire : contactez le bureau."
        href="/contact"
        cta="Contacter le bureau"
      />
    </>
  );
}
