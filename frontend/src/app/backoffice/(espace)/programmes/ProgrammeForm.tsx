"use client";

import { useState } from "react";
import { enregistrerContenu } from "../../actions";
import {
  BarreActions, BonASavoir, ChampImage, ChampOrdre, ChoixBlocs, ChoixStatut, Etape, MiseEnPage, Publication, SousTitre,
  Texte, TitreEtSlug, Zone, useEnvoi, type OptionBloc,
} from "../contenus/champs";

export type ProgrammeEdition = {
  id?: number;
  slug: string;
  nomFr: string;
  descriptionFr: string | null;
  contenuFr: string | null;
  listeTitreFr: string | null;
  listeFr: string | null;
  noteFr: string | null;
  chiffreValeur: string | null;
  chiffreLibelleFr: string | null;
  chiffreDetailFr: string | null;
  image: string | null;
  lien: string | null;
  position: number;
  statut: string;
};

type Bloc = "liste" | "chiffre" | "lien";

const BLOCS: OptionBloc<Bloc>[] = [
  { cle: "liste", titre: "Une liste", desc: "Domaines, villes, objectifs…", icone: "journal" },
  { cle: "chiffre", titre: "Un chiffre clé", desc: "Ex. : 1 000+ filles formées", icone: "eclair" },
  { cle: "lien", titre: "Un lien", desc: "Site ou inscription", icone: "externe" },
];

export default function ProgrammeForm({ p, retour }: { p: ProgrammeEdition; retour: string }) {
  const { state, pending, onSubmit } = useEnvoi(enregistrerContenu);
  const v = (x: string | null) => x ?? "";

  // Éléments facultatifs cochés : ceux qui sont déjà remplis.
  const [blocs, setBlocs] = useState<Record<Bloc, boolean>>({
    liste: !!(p.listeFr || p.listeTitreFr || p.noteFr),
    chiffre: !!(p.chiffreValeur || p.chiffreLibelleFr || p.chiffreDetailFr),
    lien: !!p.lien,
  });
  const basculer = (cle: Bloc) => setBlocs((b) => ({ ...b, [cle]: !b[cle] }));
  // Bloc décoché : ses champs ne sont pas envoyés, donc vidés à l'enregistrement.
  const nom = (cle: Bloc, champ: string) => (blocs[cle] ? champ : undefined);

  return (
    <form onSubmit={onSubmit}>
      <input type="hidden" name="modele" value="programmes" />
      {p.id && <input type="hidden" name="id" value={p.id} />}

      <MiseEnPage
        cote={
          <>
            <Publication>
              <ChoixStatut initial={p.statut} />
              <ChampOrdre initial={p.position} />
            </Publication>
            <BonASavoir
              conseils={[
                "L'accroche s'affiche sous le nom, sur la carte du programme.",
                "Ordre d'affichage : 1 place le programme en premier dans les listes.",
                "Pour cacher un programme sans le perdre, passez-le en « Brouillon ».",
              ]}
            />
          </>
        }
      >
        <Etape n={1} titre="Le nom" aide="Le nom du programme et une phrase pour le présenter.">
          <TitreEtSlug
            champTitre="nomFr" labelTitre="Nom du programme" titreInitial={p.nomFr} slugInitial={p.slug}
            prefixe="/programmes/" nouveau={!p.id} replie placeholder="Ex. : WomanCode Academy"
          />
          <Zone
            id="descriptionFr" name="descriptionFr" label="Accroche" rows={2} maxLength={2000} defaultValue={v(p.descriptionFr)}
            aide="Une phrase · affichée sous le nom" placeholder="Ce que le programme apporte, en une phrase."
          />
        </Etape>

        <Etape n={2} titre="La présentation" aide="Le texte principal de la page du programme.">
          <Zone
            id="contenuFr" name="contenuFr" label="Présentation" rows={9} maxLength={100_000} defaultValue={v(p.contenuFr)}
            aide="Laissez une ligne vide entre deux paragraphes" placeholder="À qui s'adresse le programme, comment il se déroule…"
          />
        </Etape>

        <Etape n={3} titre="Éléments en plus" aide="Facultatif. Cochez ce que vous voulez ajouter à la page.">
          <ChoixBlocs options={BLOCS} actifs={blocs} basculer={basculer} />

          <div hidden={!blocs.liste} className="space-y-5 border-t border-slate-100 pt-5">
            <SousTitre icone="journal">La liste</SousTitre>
            <Texte id="listeTitreFr" name={nom("liste", "listeTitreFr")} label="Titre de la liste" maxLength={190} defaultValue={v(p.listeTitreFr)} placeholder="Ex. : Domaines de formation" />
            <Zone id="listeFr" name={nom("liste", "listeFr")} label="Éléments" rows={6} maxLength={5000} defaultValue={v(p.listeFr)} aide="Un élément par ligne" placeholder={"Développement web\nDesign graphique\nMarketing digital"} />
            <Zone id="noteFr" name={nom("liste", "noteFr")} label="Note sous la liste" rows={2} maxLength={2000} defaultValue={v(p.noteFr)} aide="Facultatif · en italique" />
          </div>

          <div hidden={!blocs.chiffre} className="space-y-5 border-t border-slate-100 pt-5">
            <SousTitre icone="eclair">Le chiffre clé</SousTitre>
            <div className="grid gap-5 sm:grid-cols-3">
              <Texte id="chiffreValeur" name={nom("chiffre", "chiffreValeur")} label="Chiffre" maxLength={40} defaultValue={v(p.chiffreValeur)} placeholder="1 000+" />
              <div className="sm:col-span-2">
                <Texte id="chiffreLibelleFr" name={nom("chiffre", "chiffreLibelleFr")} label="Ce qu'il compte" maxLength={190} defaultValue={v(p.chiffreLibelleFr)} placeholder="jeunes filles formées" />
              </div>
            </div>
            <Zone id="chiffreDetailFr" name={nom("chiffre", "chiffreDetailFr")} label="Précision" rows={2} maxLength={1000} defaultValue={v(p.chiffreDetailFr)} aide="Facultatif" placeholder="Depuis 2019, à Brazzaville et Pointe-Noire." />
          </div>

          <div hidden={!blocs.lien} className="space-y-5 border-t border-slate-100 pt-5">
            <SousTitre icone="externe">Le lien</SousTitre>
            <Texte id="lien" name={nom("lien", "lien")} label="Adresse" maxLength={255} defaultValue={v(p.lien)} placeholder="https://…" aide="Ex. : formulaire d'inscription" />
          </div>
        </Etape>

        <Etape n={4} titre="L'image" aide="Affichée sur la carte et en haut de la page du programme.">
          <ChampImage initial={v(p.image)} simple />
        </Etape>
      </MiseEnPage>

      <BarreActions pending={pending} message={state.status === "error" ? state.message : undefined} retour={retour} />
    </form>
  );
}
