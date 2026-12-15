import type { Metadata } from "next";
import Link from "next/link";
import PageLegale, { Ligne, Puces, lienTexte } from "@/components/PageLegale";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = pageMeta({ title: "Mentions légales", description: "Mentions légales du site WomanCode : éditeur, hébergement, propriété intellectuelle, cookies et droit applicable.", path: "/mentions-legales" });

const { contact: c, legal: l } = site;

export default function MentionsLegalesPage() {
  const mail = <CopierContact valeur={c.email} quoi="l'adresse e-mail" clair className={lienTexte}>{c.email}</CopierContact>;
  const h = l.hebergeur;

  return (
    <PageLegale
      courante="/mentions-legales"
      surtitre="Informations légales"
      mots="Mentions"
      motsAccent="légales."
      intro="Qui édite ce site, qui l'héberge et ce que vous pouvez faire de nos contenus."
      miseAJour={l.miseAJour}
      sections={[
        {
          id: "editeur", titre: "Éditeur du site",
          contenu: (
            <>
              <p>Le site <strong className="text-ink">{site.name}</strong> est édité par l&apos;organisation du même nom.</p>
              <dl className="rounded-2xl bg-soft px-5 py-2 ring-1 ring-black/5">
                <Ligne label="Nom">{site.name}</Ligne>
                <Ligne label="Forme juridique">{l.forme}</Ligne>
                <Ligne label="Immatriculation">{l.immatriculation}</Ligne>
                <Ligne label="Siège">{c.street}, {c.landmark}, {c.city}, {c.country}</Ligne>
                <Ligne label="E-mail">{mail}</Ligne>
                <Ligne label="Téléphone"><CopierContact valeur={c.phoneLabel} quoi="le numéro" clair className={lienTexte}>{c.phoneLabel}</CopierContact></Ligne>
                <Ligne label="Directeur de la publication">{l.directeurPublication}</Ligne>
                <Ligne label="Conception du site">{l.conception}</Ligne>
              </dl>
            </>
          ),
        },
        {
          id: "hebergement", titre: "Hébergement",
          contenu: h.nom ? (
            <dl className="rounded-2xl bg-soft px-5 py-2 ring-1 ring-black/5">
              <Ligne label="Hébergeur">{h.nom}</Ligne>
              <Ligne label="Adresse">{h.adresse}</Ligne>
              <Ligne label="Site web">{h.site && <a href={h.site} target="_blank" rel="noopener noreferrer" className={lienTexte}>{h.site.replace(/^https?:\/\//, "")}</a>}</Ligne>
            </dl>
          ) : (
            <p>Pour connaître l&apos;hébergeur du site, écrivez-nous à {mail}.</p>
          ),
        },
        {
          id: "propriete", titre: "Propriété intellectuelle",
          contenu: (
            <>
              <p>
                Les textes, photographies, vidéos, logos, illustrations et la mise en page de ce site sont la propriété de {site.name} ou de leurs auteurs, et sont protégés
                par le droit d&apos;auteur. Le nom et le logo {site.name} sont des signes distinctifs de l&apos;organisation.
              </p>
              <p>
                Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite. Vous pouvez citer un extrait en
                indiquant clairement la source et le lien vers la page d&apos;origine. Pour toute demande d&apos;autorisation (presse, partenaires, projets associatifs), contactez-nous : {mail}.
              </p>
              <p>Si vous vous reconnaissez sur une photographie ou une vidéo et souhaitez son retrait, écrivez-nous : nous la retirons rapidement.</p>
            </>
          ),
        },
        {
          id: "donnees", titre: "Données personnelles et cookies",
          contenu: (
            <>
              <p>
                Le traitement de vos données personnelles est détaillé dans notre <Link href="/confidentialite" className={lienTexte}>politique de confidentialité</Link>,
                qui explique aussi comment exercer vos droits.
              </p>
              <p>
                Le site public <strong className="text-ink">n&apos;utilise pas de cookies de publicité ni d&apos;outil de mesure d&apos;audience</strong>. Certaines pages intègrent des
                vidéos YouTube (mode à confidentialité renforcée) ou Facebook, qui peuvent déposer leurs propres cookies lorsque vous les lisez : elles ne se chargent qu&apos;avec votre accord{site.bandeauCookies ? ", que vous pouvez modifier à tout moment avec le lien « Gérer mes cookies » en bas de page" : ""}.
              </p>
            </>
          ),
        },
        {
          id: "liens", titre: "Liens et contenus externes",
          contenu: (
            <p>
              Le site peut contenir des liens vers d&apos;autres sites (partenaires, réseaux sociaux, médias). {site.name} n&apos;exerce aucun contrôle sur leur contenu et décline
              toute responsabilité à leur sujet. Pour signaler un lien inapproprié ou rompu : {mail}.
            </p>
          ),
        },
        {
          id: "responsabilite", titre: "Responsabilité",
          contenu: (
            <>
              <p>
                Nous veillons à l&apos;exactitude des informations publiées, mais le site peut contenir des erreurs ou des informations qui évoluent (dates, programmes, lieux).
                {" "}{site.name} ne peut être tenue responsable des dommages résultant de l&apos;utilisation du site ou de l&apos;impossibilité temporaire d&apos;y accéder.
              </p>
              <p>Les témoignages publiés expriment l&apos;opinion personnelle de leurs auteurs. Les règles d&apos;utilisation du site sont détaillées dans nos <Link href="/cgu" className={lienTexte}>conditions d&apos;utilisation</Link>.</p>
            </>
          ),
        },
        {
          id: "droit", titre: "Droit applicable",
          contenu: (
            <>
              <p>
                Les présentes mentions sont régies par le droit en vigueur en {c.country}. En cas de litige, une solution amiable sera recherchée avant toute action devant les
                juridictions compétentes.
              </p>
              <Puces items={[<>Contact : {mail}</>]} />
            </>
          ),
        },
      ]}
    />
  );
}
