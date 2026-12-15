import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import { dateHeure } from "@/lib/admin/labels";
import { modifierUtilisateur, supprimerUtilisateur } from "../../actions";
import BoutonConfirme from "../contenus/BoutonConfirme";
import PaginationAdmin from "../contenus/Pagination";
import NouvelUtilisateur from "./NouvelUtilisateur";
import { Avatar, Badge, EnTete, Icone, Panneau } from "../ui";

export const metadata: Metadata = { title: "Utilisateurs" };

type Utilisateur = { id: number; fullname: string; email: string; role: "ADMIN" | "EDITEUR"; actif: boolean; lockedUntil: string | null; createdAt: string };

const PAR_PAGE = 10;

export default async function Utilisateurs({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const moi = await adminGet<{ id: number; role: string }>("/compte");
  if (moi?.role !== "ADMIN") notFound();
  const data = await adminGet<{ items: Utilisateur[] }>("/utilisateurs");
  if (!data) return <p className="text-muted">Liste indisponible.</p>;
  const base = adminBase();
  const pages = Math.max(1, Math.ceil(data.items.length / PAR_PAGE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number((await searchParams).page)) || 1));
  const visibles = data.items.slice((page - 1) * PAR_PAGE, page * PAR_PAGE);
  const actifs = data.items.filter((u) => u.actif).length;
  const admins = data.items.filter((u) => u.role === "ADMIN").length;
  const action = "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition";

  return (
    <>
      <EnTete icone="utilisateurs" surtitre="Administration" titre="Utilisateurs"
        description="Les comptes de l'équipe qui ont accès à l'administration." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { l: "Comptes", v: data.items.length, i: "utilisateurs" as const },
          { l: "Actifs", v: actifs, i: "coche" as const },
          { l: "Administrateurs", v: admins, i: "bouclier" as const },
        ].map((k) => (
          <div key={k.l} className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <span className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand"><Icone nom={k.i} taille={20} /></span>
            <div>
              <p className="font-display text-2xl font-bold leading-none text-ink">{k.v}</p>
              <p className="mt-1 text-sm text-muted">{k.l}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
        <Panneau corps={false} titre="L'équipe" icone="utilisateurs" description={`${data.items.length} compte${data.items.length > 1 ? "s" : ""}`}>
          <ul className="divide-y divide-slate-100">
            {visibles.map((u) => {
              const soi = u.id === moi.id;
              const verrouille = u.lockedUntil && new Date(u.lockedUntil) > new Date();
              return (
                <li key={u.id} className={`flex flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4 transition hover:bg-slate-50/60 ${u.actif ? "" : "opacity-60"}`}>
                  <div className="relative">
                    <Avatar nom={u.fullname} taille="lg" />
                    <span className={`absolute bottom-0 right-0 size-3.5 rounded-full ring-2 ring-white ${u.actif ? "bg-emerald-500" : "bg-slate-300"}`} title={u.actif ? "Actif" : "Désactivé"} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                      {u.fullname}
                      {soi && <span className="rounded-md bg-brand/10 px-1.5 py-0.5 text-[11px] font-semibold text-brand-dark">Vous</span>}
                    </p>
                    <p className="truncate text-sm text-muted">{u.email}</p>
                    <p className="mt-1.5 flex flex-wrap gap-1.5">
                      <Badge ton={u.role === "ADMIN" ? "sombre" : "gris"}>{u.role === "ADMIN" ? "Administrateur" : "Éditeur"}</Badge>
                      {!u.actif && <Badge ton="rouge">Désactivé</Badge>}
                      {verrouille && <Badge ton="ambre">Verrouillé</Badge>}
                      <span className="text-xs text-muted">· depuis le {dateHeure(u.createdAt).split(",")[0]}</span>
                    </p>
                  </div>
                  {!soi && (
                    <div className="flex flex-wrap items-center gap-1">
                      <BoutonConfirme action={modifierUtilisateur} className={`${action} text-ink hover:bg-slate-100`}
                        champs={{ id: u.id, champ: "role", valeur: u.role === "ADMIN" ? "EDITEUR" : "ADMIN" }}
                        question={u.role === "ADMIN"
                          ? { titre: `Passer ${u.fullname} en éditeur ?`, message: "Ce compte ne pourra plus gérer les utilisateurs ni lire le journal d'audit.", confirmer: "Passer éditeur", icone: "bouclier" }
                          : { titre: `Donner tous les droits à ${u.fullname} ?`, message: "Ce compte pourra gérer les utilisateurs, supprimer des demandes et lire le journal d'audit.", confirmer: "Passer admin", icone: "bouclier" }}>
                        <Icone nom="bouclier" taille={14} />{u.role === "ADMIN" ? "Passer éditeur" : "Passer admin"}
                      </BoutonConfirme>
                      <BoutonConfirme action={modifierUtilisateur} className={`${action} text-ink hover:bg-slate-100`}
                        champs={{ id: u.id, champ: "actif", valeur: u.actif ? "0" : "1" }}
                        question={u.actif ? { titre: `Désactiver ${u.fullname} ?`, message: "Ses sessions seront fermées et la connexion bloquée. Vous pourrez le réactiver plus tard.", confirmer: "Désactiver", icone: "sortie" } : undefined}>
                        <Icone nom={u.actif ? "sortie" : "coche"} taille={14} />{u.actif ? "Désactiver" : verrouille ? "Réactiver" : "Activer"}
                      </BoutonConfirme>
                      <BoutonConfirme action={supprimerUtilisateur} className={`${action} text-red-700 hover:bg-red-50`} champs={{ id: u.id }}
                        question={{ titre: `Supprimer le compte de ${u.fullname} ?`, message: "Le compte sera effacé définitivement. Pour bloquer l'accès sans rien perdre, désactivez-le plutôt.", confirmer: "Supprimer", danger: true }} titre="Supprimer">
                        <Icone nom="corbeille" taille={14} /><span className="sr-only">Supprimer</span>
                      </BoutonConfirme>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Panneau>
        <PaginationAdmin page={page} pages={pages} lien={(p) => `${base}/utilisateurs${p > 1 ? `?page=${p}` : ""}`} />
        </div>


        <Panneau titre="Ajouter un membre" icone="plus" description="Accès immédiat à l'administration">
          <NouvelUtilisateur />
        </Panneau>
      </div>
    </>
  );
}
