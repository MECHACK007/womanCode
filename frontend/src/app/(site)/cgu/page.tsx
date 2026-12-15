import type { Metadata } from "next";
import Link from "next/link";
import PageLegale, { Puces, lienTexte } from "@/components/PageLegale";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = pageMeta({ title: "Conditions générales d'utilisation", description: "Les règles d'utilisation du site WomanCode : accès, formulaires, témoignages, intentions de don, propriété intellectuelle et responsabilité.", path: "/cgu" });

const { contact: c, legal: l } = site;

export default function CguPage() {
  const mail = <CopierContact valeur={c.email} quoi="l'adresse e-mail" clair className={lienTexte}>{c.email}</CopierContact>;
  const confid = <Link href="/confidentialite" className={lienTexte}>politique de confidentialité</Link>;

  return (
    <PageLegale
      courante="/cgu"
      surtitre="Règles du site"
      mots="Conditions"
      motsAccent="d'utilisation."
      intro="Les règles simples qui encadrent l'utilisation du site, de ses formulaires et de ses contenus."
      miseAJour={l.miseAJour}
      sections={[
        {
          id: "objet", titre: "Objet",
          contenu: (
            <>
              <p>
                Les présentes conditions générales d&apos;utilisation (CGU) définissent les règles d&apos;accès et d&apos;utilisation du site <strong className="text-ink">{site.name}</strong>,
                édité par l&apos;organisation du même nom. Le site présente l&apos;organisation, ses programmes, ses actualités et sa communauté, et permet de nous contacter, de proposer un témoignage ou d&apos;annoncer une intention de don.
              </p>
              <p>En naviguant sur le site ou en utilisant l&apos;un de ses formulaires, vous reconnaissez avoir lu ces conditions et les accepter. Si vous ne les acceptez pas, merci de ne pas utiliser les formulaires.</p>
            </>
          ),
        },
        {
          id: "acces", titre: "Accès au site",
          contenu: (
            <>
              <p>
                Le site est accessible gratuitement à toute personne disposant d&apos;un accès à internet. Les frais de connexion et de matériel restent à votre charge.
              </p>
              <p>
                Nous faisons le nécessaire pour maintenir le site disponible, mais nous ne garantissons pas un accès continu : il peut être interrompu pour maintenance, mise à jour ou
                en cas de panne. Nous pouvons modifier ou retirer des contenus sans préavis.
              </p>
            </>
          ),
        },
        {
          id: "usage", titre: "Règles d'utilisation",
          contenu: (
            <>
              <p>En utilisant le site, vous vous engagez à :</p>
              <Puces items={[
                "fournir des informations exactes et à utiliser votre propre identité et votre propre adresse e-mail ;",
                "ne pas envoyer de contenu illicite, injurieux, diffamatoire, discriminatoire, haineux ou portant atteinte à la vie privée d'autrui ;",
                "ne pas publier de contenu dont vous n'êtes pas l'auteure ou que vous n'avez pas le droit de diffuser ;",
                "ne pas perturber le fonctionnement du site : envois automatisés ou répétés, tentative d'accès à l'espace d'administration, introduction de code malveillant ;",
                "ne pas utiliser le site ou ses contenus à des fins commerciales ou de démarchage sans notre accord écrit.",
              ]} />
              <p>Tout manquement peut entraîner la suppression du contenu concerné, voire le blocage des envois depuis votre connexion.</p>
            </>
          ),
        },
        {
          id: "formulaires", titre: "Formulaires et demandes",
          contenu: (
            <>
              <p>
                Les formulaires (contact, candidature, ambassadrice, partenariat, intervention) nous transmettent votre demande. Les envoyer ne crée <strong className="text-ink">aucun engagement</strong> de notre part :
                l&apos;équipe étudie chaque demande et y répond dans la mesure de ses possibilités, sans délai garanti.
              </p>
              <p>Les informations que vous nous confiez sont traitées conformément à notre {confid}.</p>
            </>
          ),
        },
        {
          id: "temoignages", titre: "Témoignages",
          contenu: (
            <>
              <p>Le site vous permet de déposer un témoignage accompagné d&apos;une note de 1 à 5 étoiles. Dans ce cadre :</p>
              <Puces items={[
                <>vous attestez que votre témoignage <strong className="text-ink">est sincère</strong> et relate votre propre expérience ;</>,
                <>votre témoignage est <strong className="text-ink">relu par l&apos;équipe avant toute publication</strong> ; il n&apos;apparaît pas automatiquement sur le site ;</>,
                <>{site.name} peut le <strong className="text-ink">publier, le corriger légèrement</strong> (orthographe, ponctuation) <strong className="text-ink">ou le refuser</strong>, notamment s&apos;il ne respecte pas les règles ci-dessus. Un refus n&apos;a pas à être motivé ;</>,
                <>en cochant la case d&apos;accord, vous autorisez la publication de votre nom, de votre parcours, de votre note et de votre texte <strong className="text-ink">sur le site {site.name}</strong>, gratuitement ;</>,
                <>vous pouvez <strong className="text-ink">demander le retrait</strong> de votre témoignage à tout moment, à {mail}. Votre e-mail n&apos;est jamais publié.</>,
              ]} />
              <p>Une note est une appréciation personnelle ; elle n&apos;est pas un sondage représentatif et {site.name} n&apos;en garantit pas la valeur statistique.</p>
            </>
          ),
        },
        {
          id: "dons", titre: "Intentions de don",
          contenu: (
            <>
              <p>
                La page de don permet d&apos;<strong className="text-ink">annoncer votre intention</strong> (montant, mode de paiement souhaité). <strong className="text-ink">Aucun paiement n&apos;est effectué sur le site</strong> et aucune
                donnée de carte bancaire n&apos;y est collectée. L&apos;équipe vous contacte ensuite pour vous indiquer les modalités de règlement.
              </p>
              <p>Votre intention n&apos;est un engagement ni pour vous, ni pour nous : le don n&apos;est effectif qu&apos;une fois le paiement reçu et confirmé par l&apos;organisation.</p>
            </>
          ),
        },
        {
          id: "propriete", titre: "Propriété intellectuelle",
          contenu: (
            <p>
              Les contenus du site (textes, images, vidéos, logos, mise en page) sont protégés. Leur reproduction ou réutilisation nécessite notre accord écrit, comme précisé dans les{" "}
              <Link href="/mentions-legales#propriete" className={lienTexte}>mentions légales</Link>. Les contenus que vous nous transmettez restent les vôtres : vous ne nous accordez que les droits décrits ci-dessus.
            </p>
          ),
        },
        {
          id: "responsabilite", titre: "Responsabilité",
          contenu: (
            <>
              <p>
                {site.name} s&apos;efforce de publier des informations exactes et à jour, sans pouvoir garantir l&apos;absence d&apos;erreur ou d&apos;omission. Le site est fourni « en l&apos;état » et
                nous ne sommes pas responsables des dommages indirects liés à son utilisation ou à son indisponibilité.
              </p>
              <p>
                Le site contient des liens et des vidéos issus de services tiers (YouTube, Facebook, Google Maps) : leur contenu et leur fonctionnement ne dépendent pas de nous.
                Les opinions exprimées dans les témoignages engagent leurs seuls auteurs.
              </p>
            </>
          ),
        },
        {
          id: "modification", titre: "Modification des CGU",
          contenu: (
            <p>
              Nous pouvons modifier ces conditions à tout moment pour tenir compte de l&apos;évolution du site ou de la loi. La version en vigueur est celle publiée sur cette page, avec sa
              date de mise à jour. Continuer à utiliser le site après une modification vaut acceptation de la nouvelle version.
            </p>
          ),
        },
        {
          id: "droit", titre: "Droit applicable et contact",
          contenu: (
            <>
              <p>
                Les présentes CGU sont régies par le droit en vigueur en {c.country}. En cas de différend, nous privilégions une solution amiable : écrivez-nous d&apos;abord à {mail}.
                À défaut, les juridictions compétentes de {c.country} seront saisies.
              </p>
              <p>
                Voir aussi : <Link href="/mentions-legales" className={lienTexte}>mentions légales</Link> et {confid}.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
