import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import { getModule } from "@/lib/admin/modules";
import SupprimerContenu from "../../contenus/SupprimerContenu";
import ModuleForm, { type Valeurs } from "../ModuleForm";
import Moderation from "../Moderation";
import type { NomIcone } from "../../navigation";
import { EnTete } from "../../ui";

type Params = { params: Promise<{ module: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: `Modifier · ${getModule((await params).module)?.titre ?? ""}` };
}

export default async function ModifierModule({ params }: Params) {
  const { module, id } = await params;
  const m = getModule(module);
  if (!m || !/^\d{1,10}$/.test(id)) notFound();
  const retour = `${adminBase()}/${m.cle}`;
  const v = await adminGet<Valeurs & { id: number; aValider?: boolean; email?: string | null; createdAt?: string }>(`/${m.cle}/${id}`);
  if (!v) notFound();

  return (
    <>
      <EnTete retour={{ href: retour, label: `${m.titre}` }} surtitre="Modifier" titre={String(v[m.champTitre] ?? "") || m.titre} icone={(m.cle as NomIcone)} />
      {m.cle === "temoignages" && v.aValider && (
        <Moderation id={v.id} nom={String(v.nom ?? "")} email={v.email ?? null}
          note={typeof v.note === "number" ? v.note : null} recu={v.createdAt ?? new Date().toISOString()} />
      )}
      <ModuleForm m={m} v={v} retour={retour} />
      <SupprimerContenu modele={m.cle} id={v.id} quoi={m.quoi} />
    </>
  );
}
