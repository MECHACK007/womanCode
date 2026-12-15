"use client";

import type { Champ, Module } from "@/lib/admin/modules";
import { enregistrerContenu } from "../../actions";
import {
  BarreActions, BonASavoir, ChampEtoiles, ChampImage, ChampOrdre, ChoixStatut, Etape, MiseEnPage, Publication, Texte, Zone, useEnvoi,
} from "../contenus/champs";

export type Valeurs = Record<string, string | number | boolean | null> & { id?: number };

// Formulaire générique d'un contenu simple, construit à partir de sa description (modules.ts),
// présenté en étapes comme celui des actualités : informations, texte long, image.
export default function ModuleForm({ m, v, retour }: { m: Module; v: Valeurs; retour: string }) {
  const { state, pending, onSubmit } = useEnvoi(enregistrerContenu);
  const val = (k: string) => (v[k] == null ? "" : String(v[k]));

  const infos = m.champs.filter((c) => c.type === "texte" || c.type === "lien" || c.type === "etoiles");
  const textes = m.champs.filter((c) => c.type === "zone");
  const images = m.champs.filter((c) => c.type === "image");

  const champ = (c: Champ) =>
    c.type === "etoiles" ? (
      <ChampEtoiles key={c.name} name={c.name} label={c.label} initial={val(c.name)} aide={c.aide} />
    ) : c.type === "zone" ? (
      <Zone key={c.name} id={c.name} name={c.name} label={c.label} rows={c.lignes ?? 5} maxLength={c.max}
        required={c.requis} defaultValue={val(c.name)} aide={c.aide} placeholder={c.placeholder} />
    ) : (
      <Texte key={c.name} id={c.name} name={c.name} label={c.label} maxLength={c.max} required={c.requis}
        defaultValue={val(c.name)} aide={c.aide} placeholder={c.placeholder} type={c.type === "lien" ? "url" : "text"}
        className={c.requis ? "py-3 text-lg font-semibold" : ""} />
    );

  // Étapes dans l'ordre voulu ; numérotées à l'affichage.
  type UneEtape = { cle: string; titre: string; aide?: string; contenu: React.ReactNode };
  const etapes = ([
    infos.length > 0 && { cle: "infos", ...m.etapes.infos, contenu: infos.map(champ) },
    textes.length > 0 && m.etapes.texte && { cle: "texte", ...m.etapes.texte, contenu: textes.map(champ) },
    images.length > 0 && {
      cle: "image", ...m.etapes.image,
      contenu: images.map((c) => <ChampImage key={c.name} name={c.name} label={c.label} requis={c.requis} initial={val(c.name)} simple />),
    },
  ] as (UneEtape | false | undefined)[]).filter((e): e is UneEtape => !!e);
  if (m.imageDabord) etapes.sort((a, b) => Number(b.cle === "image") - Number(a.cle === "image"));

  return (
    <form onSubmit={onSubmit}>
      <input type="hidden" name="modele" value={m.cle} />
      {v.id && <input type="hidden" name="id" value={v.id} />}

      <MiseEnPage
        cote={
          <>
            <Publication>
              <ChoixStatut initial={val("statut") || "PUBLIE"} />
              <ChampOrdre initial={val("position") || "100"} />
            </Publication>
            <BonASavoir conseils={m.conseils} />
          </>
        }
      >
        {etapes.map((e, i) => (
          <Etape key={e.cle} n={i + 1} titre={e.titre} aide={e.aide}>{e.contenu}</Etape>
        ))}
      </MiseEnPage>

      <BarreActions pending={pending} message={state.status === "error" ? state.message : undefined} retour={retour} />
    </form>
  );
}
