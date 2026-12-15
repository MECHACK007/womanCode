import type { Metadata } from "next";
import Link from "next/link";
import GererCookies from "@/components/GererCookies";
import PageLegale, { Ligne, Puces, lienTexte } from "@/components/PageLegale";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import CopierContact from "@/components/CopierContact";

export const metadata: Metadata = pageMeta({ title: "Politique de confidentialité", description: "Quelles données personnelles WomanCode collecte, pourquoi, combien de temps, et comment exercer vos droits.", path: "/confidentialite" });

const { contact: c, legal: l } = site;

export default function ConfidentialitePage() {
  const mail = <CopierContact valeur={c.email} quoi="l'adresse e-mail" clair className={lienTexte}>{c.email}</CopierContact>;

  return (
    <PageLegale
      courante="/confidentialite"
      surtitre="Vos données"
      mots="Politique de"
      motsAccent="confidentialité."
      intro="Ce que nous collectons, pourquoi, qui y a accès, et comment vous gardez la main sur vos informations."
      miseAJour={l.miseAJour}
      sections={[
        {
          id: "principes", titre: "En bref",
          contenu: (
            <>
              <p>{site.name} respecte votre vie privée. Voici l&apos;essentiel :</p>
              <Puces items={[
                <>Nous ne collectons que ce que <strong className="text-ink">vous nous envoyez volontairement</strong> par nos formulaires.</>,
                <>Vos données servent <strong className="text-ink">uniquement à répondre à votre démarche</strong>.</>,
                <>Elles ne sont <strong className="text-ink">ni vendues, ni cédées</strong> à des tiers à des fins commerciales.</>,
                <>Nous <strong className="text-ink">ne collectons aucune donnée de carte bancaire</strong> sur ce site.</>,
                <>Vous pouvez <strong className="text-ink">les consulter, les corriger ou les faire supprimer</strong> à tout moment.</>,
              ]} />
            </>
          ),
        },
        {
          id: "responsable", titre: "Qui est responsable ?",
          contenu: (
            <>
              <p>Le responsable du traitement est l&apos;organisation {site.name}, dont les coordonnées figurent dans les <Link href="/mentions-legales" className={lienTexte}>mentions légales</Link>.</p>
              <dl className="rounded-2xl bg-soft px-5 py-2 ring-1 ring-black/5">
                <Ligne label="Contact données">{mail}</Ligne>
                <Ligne label="Adresse">{c.street}, {c.city}, {c.country}</Ligne>
              </dl>
            </>
          ),
        },
        {
          id: "donnees", titre: "Quelles données, pour quoi faire ?",
          contenu: (
            <>
              <p>Chaque formulaire du site ne demande que ce qui est utile à sa finalité :</p>
              <div className="overflow-x-auto rounded-2xl ring-1 ring-black/5">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <caption className="sr-only">Données collectées par formulaire et finalité</caption>
                  <thead className="bg-soft text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-bold">Formulaire</th>
                      <th scope="col" className="px-4 py-3 font-bold">Données</th>
                      <th scope="col" className="px-4 py-3 font-bold">Finalité</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 align-top">
                    {[
                      ["Contact, candidature, ambassadrice, partenaire, intervention", "Nom, e-mail, téléphone (facultatif), message", "Vous répondre et traiter votre demande."],
                      ["Intention de don", "Nom, e-mail, téléphone (facultatif), montant, mode de paiement souhaité, numéro Mobile Money (facultatif), message (facultatif)", "Revenir vers vous pour finaliser le don. Aucun paiement n'est pris sur le site."],
                      ["Dépôt d'un témoignage", "Nom, parcours (facultatif), note, texte, e-mail", "Publier votre témoignage après relecture et vous prévenir de sa mise en ligne."],
                    ].map(([f, d, fin]) => (
                      <tr key={f}>
                        <th scope="row" className="px-4 py-3.5 font-semibold text-ink">{f}</th>
                        <td className="px-4 py-3.5">{d}</td>
                        <td className="px-4 py-3.5">{fin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                <strong className="text-ink">Données techniques.</strong> Lors de l&apos;envoi d&apos;un formulaire de demande, votre adresse IP est enregistrée avec la demande pour
                protéger le site contre les abus (envois automatisés). Les dépôts de témoignage sont limités de la même façon.
              </p>
            </>
          ),
        },
        {
          id: "base", titre: "Sur quel fondement ?",
          contenu: (
            <Puces items={[
              <><strong className="text-ink">Votre demande :</strong> répondre à un message, à une candidature ou à une intention de don que vous avez vous-même envoyés.</>,
              <><strong className="text-ink">Votre consentement :</strong> publier votre témoignage. La case à cocher du formulaire en est la preuve, et vous pouvez le retirer à tout moment.</>,
              <><strong className="text-ink">Notre intérêt légitime :</strong> sécuriser le site et empêcher les envois abusifs.</>,
            ]} />
          ),
        },
        {
          id: "acces", titre: "Qui y a accès ?",
          contenu: (
            <>
              <p>
                Vos données sont consultables par les <strong className="text-ink">membres autorisés de l&apos;équipe {site.name}</strong>, depuis un espace d&apos;administration protégé par
                identifiant et mot de passe. Les actions effectuées dans cet espace sont journalisées.
              </p>
              <p>
                Pour fonctionner, le site s&apos;appuie sur des prestataires techniques (hébergement, envoi d&apos;e-mails) qui traitent les données pour notre compte, sans les utiliser pour leurs
                propres besoins. Votre e-mail sert uniquement à vous écrire à propos de votre démarche. Nous pouvons enfin être amenés à communiquer des données si une autorité compétente
                l&apos;exige légalement.
              </p>
              <p>Sur la page Témoignages, seuls sont affichés le nom, le parcours, la note et le texte que vous avez acceptés de publier. <strong className="text-ink">Votre e-mail n&apos;est jamais affiché.</strong></p>
            </>
          ),
        },
        {
          id: "duree", titre: "Combien de temps ?",
          contenu: (
            <>
              <p>
                Vos données sont conservées le temps nécessaire pour traiter votre demande et assurer le suivi de nos actions, puis supprimées ou anonymisées. Un témoignage
                reste en ligne tant que vous ne demandez pas son retrait. Un témoignage refusé par l&apos;équipe est supprimé.
              </p>
              <p>Vous pouvez demander la suppression de vos données avant ce terme, comme indiqué ci-dessous.</p>
            </>
          ),
        },
        {
          id: "droits", titre: "Vos droits",
          contenu: (
            <>
              <Puces items={[
                <><strong className="text-ink">Accès :</strong> savoir quelles données nous détenons sur vous.</>,
                <><strong className="text-ink">Rectification :</strong> corriger une information inexacte.</>,
                <><strong className="text-ink">Suppression :</strong> faire effacer vos données, ou retirer un témoignage publié.</>,
                <><strong className="text-ink">Opposition et retrait du consentement :</strong> refuser un traitement ou retirer votre accord à tout moment.</>,
              ]} />
              <p>
                Pour exercer ces droits, écrivez-nous à {mail} depuis l&apos;adresse utilisée lors de votre démarche, afin que nous puissions vous identifier. Nous vous répondons dans les meilleurs délais.
                Si vous estimez que vos droits ne sont pas respectés, vous pouvez aussi saisir l&apos;autorité compétente de protection des données en {c.country}.
              </p>
            </>
          ),
        },
        {
          id: "cookies", titre: "Cookies",
          contenu: (
            <>
              <p>
                Le site public <strong className="text-ink">ne dépose aucun cookie de publicité ni de mesure d&apos;audience</strong>. Pour que le bouton « Retour » vous ramène au bon endroit,
                votre navigateur garde temporairement votre position de défilement : cette information reste sur votre appareil et disparaît à la fermeture de l&apos;onglet.
              </p>
              <p>
                Les vidéos YouTube (mode à confidentialité renforcée) et Facebook que nous intégrons peuvent déposer leurs propres cookies lorsque vous les lisez ; elles dépendent
                de leurs politiques de confidentialité. <strong className="text-ink">Ces vidéos ne sont chargées qu&apos;avec votre accord</strong> :{" "}
                {site.bandeauCookies
                  ? "au premier passage, un bandeau vous propose de tout accepter, de tout refuser ou de personnaliser."
                  : "à la place de la vidéo, une carte vous propose de l'autoriser (« Autoriser et lire »)."}{" "}
                Refuser ne bloque rien d&apos;autre : un lien « Voir sur YouTube » reste disponible.
              </p>
              <p>
                Votre choix est mémorisé dans votre navigateur (et non dans un cookie) pendant 6 mois, puis redemandé.
                {site.bandeauCookies && (
                  <>
                    {" "}Vous pouvez le modifier à tout moment avec le lien <GererCookies className={lienTexte} /> en bas de chaque page.
                  </>
                )}
              </p>
              <p>Les membres de l&apos;équipe utilisent, dans l&apos;espace d&apos;administration, un cookie de session nécessaire à leur connexion.</p>
            </>
          ),
        },
        {
          id: "securite", titre: "Sécurité",
          contenu: (
            <p>
              Nous protégeons vos données par des mesures adaptées : accès réservé à l&apos;équipe par mot de passe, mots de passe de l&apos;équipe jamais stockés en clair (hachage sécurisé), validation de toutes les
              informations reçues, limitation des envois abusifs et journal des actions d&apos;administration. Aucune méthode n&apos;étant infaillible, nous vous invitons à ne pas
              nous transmettre d&apos;informations sensibles inutiles (mot de passe, code de carte, pièce d&apos;identité) par les formulaires.
            </p>
          ),
        },
        {
          id: "mineures", titre: "Jeunes filles et mineures",
          contenu: (
            <p>
              Certains de nos programmes s&apos;adressent aux jeunes filles. Si vous avez moins de 18 ans, demandez l&apos;accord d&apos;un parent ou d&apos;un tuteur avant de nous transmettre
              vos informations ou un témoignage. Un parent peut à tout moment demander l&apos;accès, la correction ou la suppression des données d&apos;une mineure, à {mail}.
            </p>
          ),
        },
        {
          id: "modifications", titre: "Modifications",
          contenu: (
            <p>
              Cette politique peut évoluer, par exemple si nous ajoutons un nouveau formulaire. La date de dernière mise à jour figure en bas de page. Pour tout savoir sur
              l&apos;utilisation du site, consultez aussi nos <Link href="/cgu" className={lienTexte}>conditions d&apos;utilisation</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
