import Image from "next/image";
import { redirect } from "next/navigation";
import { adminBase, getAdminUser } from "@/lib/admin/api";
import { deconnexion } from "../actions";
import AdminNav from "./AdminNav";

// Toutes les pages de l'espace passent par ici : session vérifiée auprès de l'API
// à chaque affichage. Cookie présent mais session expirée → retour à la connexion.
export default async function EspaceLayout({ children }: { children: React.ReactNode }) {
  const base = adminBase();
  const user = await getAdminUser();
  if (!user) redirect(base);

  return (
    <div className="flex min-h-screen flex-1 flex-col lg:flex-row">
      <aside className="flex shrink-0 flex-col bg-ink text-white lg:sticky lg:top-0 lg:h-screen lg:w-64">
        <div className="flex items-center justify-between gap-3 px-5 py-5 lg:block">
          <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} sizes="96px" className="h-10 w-auto" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-light lg:mt-3">Administration</p>
        </div>
        <AdminNav base={base} />
        <div className="mt-auto hidden border-t border-white/10 px-5 py-4 lg:block">
          <p className="truncate text-sm font-medium">{user.fullname}</p>
          <p className="text-xs text-white/50">{user.role === "ADMIN" ? "Administrateur" : "Éditeur"}</p>
          <form action={deconnexion} className="mt-3">
            <button type="submit" className="text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline">
              Se déconnecter
            </button>
          </form>
        </div>
      </aside>

      <div className="flex-1">
        {/* Barre compacte sur mobile : utilisateur + déconnexion */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 text-sm lg:hidden">
          <span className="truncate font-medium">{user.fullname}</span>
          <form action={deconnexion}>
            <button type="submit" className="text-muted hover:text-ink">Se déconnecter</button>
          </form>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
