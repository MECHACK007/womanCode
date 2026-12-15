import type { Metadata } from "next";
import { adminBase } from "@/lib/admin/api";
import ActualiteForm from "../ActualiteForm";
import { EnTete } from "../../ui";

export const metadata: Metadata = { title: "Nouvelle actualité" };

export default function NouvelleActualite() {
  const retour = `${adminBase()}/actualites`;
  const aujourdhui = new Date().toISOString().slice(0, 10);
  return (
    <>
      <EnTete retour={{ href: retour, label: "Actualités" }} surtitre="Nouveau contenu" titre={"Nouvelle actualité"} icone={"actualites"} />
      <ActualiteForm
        retour={retour}
        a={{ slug: "", titreFr: "", extraitFr: null, contenuFr: null, image: null, video: null, photos: [], datePub: aujourdhui, statut: "BROUILLON" }}
      />
    </>
  );
}
