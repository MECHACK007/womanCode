"use client";

import { useState } from "react";
import { enregistrerContenu } from "../../actions";
import { listePhotos, lireVideo } from "@/lib/video";
import {
  BarreActions, BonASavoir, ChampImage, ChoixBlocs, ChoixStatut, Etape, MiseEnPage, Publication, SousTitre, Texte,
  TitreEtSlug, Zone, useEnvoi, type OptionBloc,
} from "../contenus/champs";
import ChampPhotos from "./ChampPhotos";
import ChampVideo from "./ChampVideo";

export type ActualiteEdition = {
  id?: number;
  slug: string;
  titreFr: string;
  extraitFr: string | null;
  contenuFr: string | null;
  image: string | null;
  video: string | null;
  photos: unknown;
  datePub: string | null;
  statut: string;
};

type Bloc = "texte" | "video" | "photos";

const BLOCS: OptionBloc<Bloc>[] = [
  { cle: "texte", titre: "Un texte", desc: "Un article à lire", icone: "crayon" },
  { cle: "video", titre: "Une vidéo", desc: "YouTube, Facebook ou fichier", icone: "video" },
  { cle: "photos", titre: "Des photos", desc: "Une galerie d'images", icone: "photos" },
];

export default function ActualiteForm({ a, retour }: { a: ActualiteEdition; retour: string }) {
  const { state, pending, onSubmit } = useEnvoi(enregistrerContenu);
  const photosInitiales = listePhotos(a.photos);

  // Contenus cochés : déduits de ce qui existe déjà ; une nouvelle actualité commence par un texte.
  const [blocs, setBlocs] = useState<Record<Bloc, boolean>>(() => {
    const b = { texte: !!a.contenuFr, video: !!lireVideo(a.video), photos: photosInitiales.length > 0 };
    return b.texte || b.video || b.photos ? b : { texte: true, video: false, photos: false };
  });
  const basculer = (cle: Bloc) => setBlocs((b) => ({ ...b, [cle]: !b[cle] }));
  const aucun = !blocs.texte && !blocs.video && !blocs.photos;

  return (
    <form onSubmit={onSubmit}>
      <input type="hidden" name="modele" value="actualites" />
      {a.id && <input type="hidden" name="id" value={a.id} />}

      <MiseEnPage
        cote={
          <>
            <Publication>
              <ChoixStatut initial={a.statut} />
              <Texte id="datePub" name="datePub" type="date" label="Date" defaultValue={a.datePub?.slice(0, 10) ?? ""} />
            </Publication>
            <BonASavoir
              conseils={[
                "« Brouillon » : vous pouvez enregistrer et finir plus tard, rien n'est visible.",
                "Vidéo longue : publiez-la sur YouTube et collez le lien, le site reste rapide.",
                "Photos : glissez-les pour choisir l'ordre d'affichage.",
              ]}
            />
          </>
        }
      >
          {/* ---------- 1. Titre ---------- */}
          <Etape n={1} titre="Le titre" aide="C'est ce que les visiteurs voient en premier.">
            <TitreEtSlug
              champTitre="titreFr" labelTitre="Titre de l'actualité" titreInitial={a.titreFr} slugInitial={a.slug}
              prefixe="/actualites/" nouveau={!a.id} replie placeholder="Ex. : 50 jeunes filles formées au code à Brazzaville"
            />
            <Zone
              id="extraitFr" name="extraitFr" label="Résumé" rows={2} maxLength={2000} defaultValue={a.extraitFr ?? ""}
              aide="Facultatif · affiché sous le titre" placeholder="En une ou deux phrases, de quoi parle cette actualité ?"
            />
          </Etape>

          {/* ---------- 2. Contenu ---------- */}
          <Etape n={2} titre="Que contient votre actualité ?" aide="Cochez un ou plusieurs éléments, puis remplissez-les.">
            <ChoixBlocs options={BLOCS} actifs={blocs} basculer={basculer} />

            {aucun && (
              <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
                Rien n&apos;est coché : l&apos;actualité n&apos;affichera que son titre et son résumé.
              </p>
            )}

            {/* Les blocs restent montés quand on les décoche : rien n'est perdu si on les recoche. */}
            <div hidden={!blocs.texte} className="border-t border-slate-100 pt-5">
              <SousTitre icone="crayon">Le texte</SousTitre>
              <Zone
                id="contenuFr" name={blocs.texte ? "contenuFr" : undefined} label="Texte de l'article" rows={10} maxLength={100_000}
                defaultValue={a.contenuFr ?? ""} aide="Laissez une ligne vide entre deux paragraphes"
                placeholder="Racontez ce qui s'est passé…"
              />
            </div>
            <div hidden={!blocs.video} className="border-t border-slate-100 pt-5">
              <SousTitre icone="video">La vidéo</SousTitre>
              <ChampVideo initial={a.video ?? ""} actif={blocs.video} />
            </div>
            <div hidden={!blocs.photos} className="border-t border-slate-100 pt-5">
              <SousTitre icone="photos">Les photos</SousTitre>
              <ChampPhotos initial={photosInitiales} actif={blocs.photos} />
            </div>
          </Etape>

          {/* ---------- 3. Couverture ---------- */}
          <Etape n={3} titre="L'image de couverture" aide="Facultatif. Sans image, on prend la 1re photo ou l'image de la vidéo YouTube.">
            <ChampImage initial={a.image ?? ""} simple />
          </Etape>
      </MiseEnPage>

      <BarreActions pending={pending} message={state.status === "error" ? state.message : undefined} retour={retour} />
    </form>
  );
}
