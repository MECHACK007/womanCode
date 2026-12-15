import type { Metadata } from "next";
import { adminGet } from "@/lib/admin/api";
import { Avatar, Badge, EnTete, Icone, Panneau } from "../ui";
import MotDePasseForm from "./MotDePasseForm";

export const metadata: Metadata = { title: "Mon compte" };

export default async function Compte() {
  const u = await adminGet<{ fullname: string; email: string; role: "ADMIN" | "EDITEUR" }>("/compte");
  if (!u) return null;
  const admin = u.role === "ADMIN";
  return (
    <>
      <EnTete icone="compte" surtitre="Administration" titre="Mon compte" description="Vos informations et la sécurité de votre accès." />

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          {/* Carte de profil */}
          <section className="relative overflow-hidden rounded-3xl bg-ink text-white shadow-xl shadow-ink/15">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(80%_120%_at_30%_0%,rgba(124,194,67,0.45),transparent_70%),linear-gradient(120deg,#1f9d55,#12261b)]" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:14px_14px]" />
            <div className="relative px-6 pb-6 pt-16">
              <Avatar nom={u.fullname} taille="xl" className="ring-4 ring-ink" />
              <h2 className="mt-4 text-xl font-bold">{u.fullname}</h2>
              <p className="text-sm text-white/60">{u.email}</p>
              <div className="mt-4"><Badge ton={admin ? "vert" : "gris"}>{admin ? "Administrateur" : "Éditeur"}</Badge></div>
            </div>
          </section>

          <Panneau titre="Vos droits" icone="bouclier">
            <ul className="space-y-2.5 text-sm">
              {[
                ["Gérer les contenus du site", true],
                ["Traiter les demandes", true],
                ["Supprimer des demandes", admin],
                ["Gérer les comptes de l'équipe", admin],
                ["Consulter le journal d'audit", admin],
              ].map(([l, ok]) => (
                <li key={String(l)} className={`flex items-center gap-2.5 ${ok ? "text-ink" : "text-muted line-through decoration-slate-300"}`}>
                  <span className={`grid size-5 place-items-center rounded-full ${ok ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"}`}>
                    <Icone nom={ok ? "coche" : "plus"} taille={12} trait={3} className={ok ? "" : "rotate-45"} />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </Panneau>
        </div>

        <Panneau className="lg:col-span-3" titre="Changer de mot de passe" icone="cle" description="Vos autres appareils seront déconnectés.">
          <MotDePasseForm />
        </Panneau>
      </div>
    </>
  );
}
