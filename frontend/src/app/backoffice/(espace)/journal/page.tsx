import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminBase, adminGet } from "@/lib/admin/api";
import type { Page } from "@/lib/admin/contenus";
import { dateHeure } from "@/lib/admin/labels";
import PaginationAdmin from "../contenus/Pagination";
import type { NomIcone } from "../navigation";
import { Avatar, EnTete, Icone, Panneau, Vide } from "../ui";

export const metadata: Metadata = { title: "Journal d'audit" };

type Entree = { id: number; action: string; entity: string | null; entityId: string | null; ip: string | null; createdAt: string; user: { fullname: string } | null };

// Libellés lisibles des actions enregistrées par l'API.
const OBJETS: Record<string, string> = {
  demande: "demande", actualite: "actualité", programme: "programme", temoignage: "témoignage", ambassadrice: "ambassadrice",
  equipe: "membre du bureau", partenaire: "partenaire", galerie: "photo de la galerie", media: "image", user: "compte", newsletter: "abonné",
};
const VERBES: Record<string, string> = { create: "Création", update: "Modification", delete: "Suppression", upload: "Téléversement" };
const SPECIAUX: Record<string, string> = {
  login: "Connexion", login_failed: "Échec de connexion", password_reset_request: "Demande de réinitialisation du mot de passe",
  password_reset: "Mot de passe réinitialisé", password_change: "Mot de passe changé", newsletter_export: "Export des abonnés",
};
function libelle(action: string) {
  if (SPECIAUX[action]) return SPECIAUX[action];
  const [objet, verbe] = action.split("_");
  return `${VERBES[verbe] ?? verbe} : ${OBJETS[objet] ?? objet}`;
}

// Pastille de l'entrée : icône et teinte selon la nature de l'action.
function apparence(action: string): { icone: NomIcone; classe: string } {
  if (action === "login_failed") return { icone: "bouclier", classe: "bg-red-100 text-red-600" };
  if (action === "login") return { icone: "sortie", classe: "bg-sky-100 text-sky-600" };
  if (action.startsWith("password")) return { icone: "cle", classe: "bg-violet-100 text-violet-600" };
  if (action.endsWith("_delete")) return { icone: "corbeille", classe: "bg-red-50 text-red-500" };
  if (action.endsWith("_create")) return { icone: "plus", classe: "bg-emerald-100 text-emerald-600" };
  if (action.endsWith("_upload")) return { icone: "medias", classe: "bg-emerald-100 text-emerald-600" };
  if (action.endsWith("_update")) return { icone: "crayon", classe: "bg-amber-100 text-amber-600" };
  return { icone: "journal", classe: "bg-slate-100 text-slate-500" };
}

const jour = (d: string) => new Date(d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const heure = (d: string) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

const FILTRES = [
  { q: "", l: "Tout" }, { q: "login", l: "Connexions" }, { q: "delete", l: "Suppressions" },
  { q: "user", l: "Comptes" }, { q: "password", l: "Mots de passe" },
];

export default async function Journal({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const moi = await adminGet<{ role: string }>("/compte");
  if (moi?.role !== "ADMIN") notFound();
  const base = adminBase();
  const sp = await searchParams;
  const q = FILTRES.some((f) => f.q === sp.q) ? sp.q! : "";
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const u = new URLSearchParams();
  if (q) u.set("q", q);
  if (page > 1) u.set("page", String(page));
  const data = await adminGet<Page<Entree>>(`/journal?${u}`);
  if (!data) return <p className="text-muted">Journal indisponible.</p>;
  const lien = (p: number) => {
    const x = new URLSearchParams();
    if (q) x.set("q", q);
    if (p > 1) x.set("page", String(p));
    return `${base}/journal${x.size ? `?${x}` : ""}`;
  };

  // Regroupement par jour, comme une frise.
  const jours: { jour: string; entrees: Entree[] }[] = [];
  for (const e of data.items) {
    const j = jour(e.createdAt);
    if (jours.at(-1)?.jour !== j) jours.push({ jour: j, entrees: [] });
    jours.at(-1)!.entrees.push(e);
  }

  return (
    <>
      <EnTete icone="journal" surtitre="Administration" titre="Journal d'audit"
        description="Qui a fait quoi, et quand. Les entrées ne peuvent pas être modifiées." />

      <nav aria-label="Filtres" className="mb-6 flex flex-wrap gap-2">
        {FILTRES.map((f) => (
          <Link key={f.l} href={`${base}/journal${f.q ? `?q=${f.q}` : ""}`} aria-current={q === f.q ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${q === f.q ? "bg-ink text-white shadow-md shadow-ink/20" : "bg-white text-muted ring-1 ring-slate-200 hover:text-ink hover:ring-slate-300"}`}>
            {f.l}
          </Link>
        ))}
      </nav>

      {data.items.length === 0 ? (
        <Panneau corps={false}><Vide icone="journal" titre="Aucune entrée" texte="Rien n'a encore été enregistré pour ce filtre." /></Panneau>
      ) : (
        <div className="space-y-6">
          {jours.map((j) => (
            <Panneau key={j.jour} corps={false}>
              <h2 className="border-b border-slate-100 bg-slate-50/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {j.jour}
              </h2>
              <ol className="relative px-6 py-2">
                <span aria-hidden="true" className="absolute bottom-6 left-[2.65rem] top-6 w-px bg-slate-200" />
                {j.entrees.map((e) => {
                  const a = apparence(e.action);
                  return (
                    <li key={e.id} className="relative flex items-center gap-4 py-3">
                      <span className={`relative z-[1] grid size-9 shrink-0 place-items-center rounded-full ring-4 ring-white ${a.classe}`}>
                        <Icone nom={a.icone} taille={15} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`text-sm ${e.action === "login_failed" ? "font-semibold text-red-700" : "text-ink"}`}>
                          <span className="font-semibold">{libelle(e.action)}</span>
                          {e.entityId && <span className="text-muted"> · n° {e.entityId}</span>}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                          {e.user ? (
                            <span className="inline-flex items-center gap-1.5"><Avatar nom={e.user.fullname} taille="sm" className="!size-5 !text-[9px] !ring-0" />{e.user.fullname}</span>
                          ) : (
                            <span>Compte supprimé ou inconnu</span>
                          )}
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{e.ip ?? "—"}</span>
                        </p>
                      </div>
                      <time dateTime={e.createdAt} className="shrink-0 rounded-lg bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-muted" title={dateHeure(e.createdAt)}>
                        {heure(e.createdAt)}
                      </time>
                    </li>
                  );
                })}
              </ol>
            </Panneau>
          ))}
        </div>
      )}
      <PaginationAdmin page={page} pages={Math.ceil(data.total / data.pageSize)} lien={lien} />
    </>
  );
}
