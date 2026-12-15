import { redirect } from "next/navigation";
import { adminBase, adminGet, getAdminUser } from "@/lib/admin/api";
import AdminNav from "./AdminNav";

// Toutes les pages de l'espace passent par ici : session vérifiée auprès de l'API
// à chaque affichage. Cookie présent mais session expirée → retour à la connexion.
export default async function EspaceLayout({ children }: { children: React.ReactNode }) {
  const base = adminBase();
  const user = await getAdminUser();
  if (!user) redirect(base);
  // Pastille « à valider » du menu : facultative, ne bloque jamais l'affichage.
  const attente = await adminGet<{ temoignages: number }>("/attente").catch(() => null);

  return (
    <div className="relative min-h-screen flex-1 bg-[#f6f8f7]">
      {/* Lavis vert très léger en haut de la zone de travail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_70%_0%,rgba(124,194,67,0.10),transparent_70%)] lg:left-72" />
      <AdminNav base={base} admin={user.role === "ADMIN"} nom={user.fullname} role={user.role}
        attente={{ "/temoignages": attente?.temoignages ?? 0 }} />
      <main className="relative lg:ml-72">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  );
}
