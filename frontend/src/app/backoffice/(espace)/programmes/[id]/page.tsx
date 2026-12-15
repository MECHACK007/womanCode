import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import ProgrammeForm, { type ProgrammeEdition } from "../ProgrammeForm";
import SupprimerContenu from "../../contenus/SupprimerContenu";
import { EnTete } from "../../ui";

export const metadata: Metadata = { title: "Modifier un programme" };

export default async function ModifierProgramme({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{1,10}$/.test(id)) notFound();
  const retour = `${adminBase()}/programmes`;
  const p = await adminGet<ProgrammeEdition & { id: number }>(`/programmes/${id}`);
  if (!p) notFound();

  return (
    <>
      <EnTete retour={{ href: retour, label: "Programmes" }} surtitre="Modifier" titre={p.nomFr} icone={"programmes"} />
      <ProgrammeForm p={p} retour={retour} />
      <SupprimerContenu modele="programmes" id={p.id} quoi="ce programme" />
    </>
  );
}
