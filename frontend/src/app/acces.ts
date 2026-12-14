"use server";

import { redirect } from "next/navigation";
import { getAdminBase } from "@/lib/admin/config";

// Appelée par le déclencheur caché du pied de page (un clic sur « © »).
// La redirection se fait côté serveur : le chemin secret n'apparaît jamais
// dans le JavaScript du site public.
export async function ouvrirAdmin() {
  const base = getAdminBase();
  if (base) redirect(base);
}
