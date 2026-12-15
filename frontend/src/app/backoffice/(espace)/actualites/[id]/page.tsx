import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import ActualiteForm, { type ActualiteEdition } from "../ActualiteForm";
import SupprimerContenu from "../../contenus/SupprimerContenu";
import { EnTete } from "../../ui";

export const metadata: Metadata = { title: "Modifier une actualité" };

export default async function ModifierActualite({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{1,10}$/.test(id)) notFound();
  const retour = `${adminBase()}/actualites`;
  const a = await adminGet<ActualiteEdition & { id: number }>(`/actualites/${id}`);
  if (!a) notFound();

  return (
    <>
      <EnTete retour={{ href: retour, label: "Actualités" }} surtitre="Modifier" titre={a.titreFr} icone={"actualites"} />
      <ActualiteForm a={a} retour={retour} />
      <SupprimerContenu modele="actualites" id={a.id} quoi="cette actualité" />
    </>
  );
}
