import type { Metadata } from "next";
import { adminBase } from "@/lib/admin/api";
import ProgrammeForm from "../ProgrammeForm";
import { EnTete } from "../../ui";

export const metadata: Metadata = { title: "Nouveau programme" };

export default function NouveauProgramme() {
  const retour = `${adminBase()}/programmes`;
  return (
    <>
      <EnTete retour={{ href: retour, label: "Programmes" }} surtitre="Nouveau contenu" titre={"Nouveau programme"} icone={"programmes"} />
      <ProgrammeForm
        retour={retour}
        p={{
          slug: "", nomFr: "", descriptionFr: null, contenuFr: null, listeTitreFr: null, listeFr: null, noteFr: null,
          chiffreValeur: null, chiffreLibelleFr: null, chiffreDetailFr: null, image: null, lien: null, position: 100, statut: "BROUILLON",
        }}
      />
    </>
  );
}
