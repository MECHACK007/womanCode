import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase } from "@/lib/admin/api";
import { getModule } from "@/lib/admin/modules";
import ModuleForm from "../ModuleForm";
import type { NomIcone } from "../../navigation";
import { EnTete } from "../../ui";

type Params = { params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: getModule((await params).module)?.nouveau ?? "Introuvable" };
}

export default async function NouveauModule({ params }: Params) {
  const m = getModule((await params).module);
  if (!m) notFound();
  const retour = `${adminBase()}/${m.cle}`;
  return (
    <>
      <EnTete retour={{ href: retour, label: `${m.titre}` }} surtitre="Nouveau contenu" titre={m.nouveau} icone={(m.cle as NomIcone)} />
      <ModuleForm m={m} v={{ statut: "PUBLIE", position: 100 }} retour={retour} />
    </>
  );
}
