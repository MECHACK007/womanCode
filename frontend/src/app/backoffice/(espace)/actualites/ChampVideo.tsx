"use client";

import { useState } from "react";
import { adresseLecteur, lireVideo } from "@/lib/video";
import { Libelle } from "../contenus/champs";
import { Icone } from "../ui";

type Mode = "lien" | "fichier";

const TAILLE_MAX = 250 * 1024 * 1024;
const TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const mo = (o: number) => `${(o / 1024 / 1024).toFixed(o > 100 * 1024 * 1024 ? 0 : 1)} Mo`;

// Vidéo d'une actualité : un lien YouTube / Facebook, ou un fichier envoyé.
// Le champ caché « video » porte la valeur du mode choisi ; changer de mode ne perd pas l'autre.
// Inactif (vidéo non cochée dans « Que contient l'actualité ? ») : la valeur envoyée est vide.
export default function ChampVideo({ initial, actif = true }: { initial: string; actif?: boolean }) {
  const depart = lireVideo(initial);
  const [mode, setMode] = useState<Mode>(depart?.type === "fichier" ? "fichier" : "lien");
  const [lien, setLien] = useState(depart && depart.type !== "fichier" ? initial : "");
  const [fichier, setFichier] = useState(depart?.type === "fichier" ? initial : "");
  const [envoi, setEnvoi] = useState<{ etat: "idle" | "encours" | "erreur"; pct?: number; nom?: string; taille?: number; message?: string }>({ etat: "idle" });

  const valeur = !actif ? "" : mode === "lien" ? lien.trim() : fichier;
  const lu = lireVideo(lien.trim());
  const lienInvalide = mode === "lien" && lien.trim() !== "" && (!lu || lu.type === "fichier");

  const televerser = (f: File) => {
    if (f.size > TAILLE_MAX) {
      setEnvoi({ etat: "erreur", message: `Vidéo trop lourde (${mo(f.size)}). 250 Mo maximum : pour une longue vidéo, publiez-la sur YouTube et collez le lien.` });
      return;
    }
    if (f.type && !TYPES.includes(f.type)) {
      setEnvoi({ etat: "erreur", message: "Format non accepté : MP4, MOV ou WebM uniquement." });
      return;
    }
    // XMLHttpRequest plutôt que fetch : lui seul donne la progression de l'envoi.
    const xhr = new XMLHttpRequest();
    // L'admin est toujours servi sous son chemin secret : 1er segment de l'URL.
    xhr.open("POST", `${window.location.pathname.split("/").slice(0, 2).join("/")}/televersement-video`);
    xhr.setRequestHeader("X-Nom-Fichier", encodeURIComponent(f.name));
    xhr.setRequestHeader("Content-Type", f.type || "application/octet-stream");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setEnvoi((s) => ({ ...s, pct: Math.round((e.loaded / e.total) * 100) }));
    };
    xhr.onload = () => {
      let json: { chemin?: string; error?: string } = {};
      try {
        json = JSON.parse(xhr.responseText) as typeof json;
      } catch {
        // Réponse non JSON (404 si la session a expiré).
      }
      if (xhr.status === 201 && json.chemin) {
        setFichier(json.chemin);
        setEnvoi({ etat: "idle" });
      } else {
        setEnvoi({ etat: "erreur", message: json.error ?? (xhr.status === 404 ? "Session expirée, reconnectez-vous." : "Envoi impossible.") });
      }
    };
    xhr.onerror = () => setEnvoi({ etat: "erreur", message: "Connexion interrompue pendant l'envoi. Réessayez." });
    setEnvoi({ etat: "encours", pct: 0, nom: f.name, taille: f.size });
    xhr.send(f);
  };

  const onglets: { v: Mode; l: string; d: string; i: "lien" | "video" }[] = [
    { v: "lien", l: "Lien YouTube ou Facebook", d: "Collez l'adresse de la vidéo", i: "lien" },
    { v: "fichier", l: "Depuis mon ordinateur", d: "MP4, MOV ou WebM", i: "video" },
  ];

  return (
    <div className="space-y-4">
      <input type="hidden" name="video" value={valeur} />

      <div role="radiogroup" aria-label="Source de la vidéo" className="grid gap-2 sm:grid-cols-2">
        {onglets.map((o) => (
          <label key={o.v} className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold text-ink transition hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.05] has-[:checked]:text-brand-dark has-[:checked]:ring-4 has-[:checked]:ring-brand/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20">
            <input type="radio" name="video-mode" value={o.v} checked={mode === o.v} onChange={() => setMode(o.v)} className="sr-only" />
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition group-has-[:checked]:bg-brand group-has-[:checked]:text-white"><Icone nom={o.i} taille={16} /></span>
            <span><span className="block">{o.l}</span><span className="block text-xs font-normal text-muted">{o.d}</span></span>
          </label>
        ))}
      </div>

      {mode === "lien" && (
        <div className="space-y-3">
          <div>
            <Libelle htmlFor="video-lien" aide="youtube.com, youtu.be, facebook.com, fb.watch">Lien de la vidéo</Libelle>
            <input
              id="video-lien" type="url" inputMode="url" maxLength={500} value={lien} placeholder="https://www.youtube.com/watch?v=…"
              onChange={(e) => setLien(e.target.value)} aria-invalid={lienInvalide}
              className={`mt-1.5 w-full rounded-xl border bg-slate-50/60 px-3.5 py-2.5 font-mono text-[13px] text-ink outline-none transition placeholder:text-muted/50 focus:bg-white focus:ring-4 ${lienInvalide ? "border-red-300 focus:border-red-400 focus:ring-red-100" : "border-slate-200 hover:border-slate-300 focus:border-brand focus:ring-brand/10"}`}
            />
            {lienInvalide && <p role="alert" className="mt-2 text-sm font-medium text-red-700">Lien non reconnu : copiez l&apos;adresse d&apos;une vidéo YouTube ou Facebook.</p>}
          </div>
          {lu && lu.type !== "fichier" && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-ink">
              <div className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white/80">
                <span className={`size-2 rounded-full ${lu.type === "youtube" ? "bg-red-500" : "bg-blue-500"}`} />
                Aperçu · {lu.type === "youtube" ? "YouTube" : "Facebook"}
              </div>
              <div className="relative aspect-video">
                <iframe src={adresseLecteur(lu)!} title="Aperçu de la vidéo" loading="lazy" allowFullScreen
                  allow="encrypted-media; picture-in-picture" className="absolute inset-0 h-full w-full border-0" />
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "fichier" && (
        <div className="space-y-3">
          {fichier && envoi.etat !== "encours" ? (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-ink">
              <video src={fichier} controls preload="metadata" className="aspect-video w-full bg-black object-contain" />
              <div className="flex items-center justify-between gap-3 bg-white px-3.5 py-2.5">
                <span className="truncate font-mono text-xs text-muted" title={fichier}>{fichier}</span>
                <button type="button" onClick={() => setFichier("")} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50">
                  <Icone nom="corbeille" taille={14} />Retirer
                </button>
              </div>
            </div>
          ) : envoi.etat === "encours" ? (
            <div className="rounded-xl border border-brand/25 bg-brand/[0.04] p-5" role="status">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-ink">
                  <span className="size-4 shrink-0 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                  <span className="truncate">{envoi.nom}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-muted">{envoi.pct ?? 0} % · {mo(envoi.taille ?? 0)}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                <div className="gradient-brand h-full rounded-full transition-[width] duration-300" style={{ width: `${envoi.pct ?? 0}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted">Ne fermez pas la page pendant l&apos;envoi.</p>
            </div>
          ) : (
            <label className="group flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 px-6 py-8 text-center transition hover:border-brand/60 hover:bg-brand/[0.03] focus-within:ring-4 focus-within:ring-brand/20">
              <span className="gradient-brand grid size-12 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition group-hover:-translate-y-0.5"><Icone nom="video" taille={22} /></span>
              <span className="mt-3 font-semibold text-ink">Choisir une vidéo</span>
              <span className="mt-1 text-xs text-muted">MP4, MOV ou WebM · 250 Mo maximum</span>
              <input
                type="file" accept={TYPES.join(",")} className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) televerser(f);
                  e.target.value = "";
                }}
              />
            </label>
          )}
          {envoi.etat === "erreur" && <p role="alert" className="text-sm font-medium text-red-700">{envoi.message}</p>}
          <p className="text-xs text-muted">Astuce : une vidéo longue se charge plus vite depuis YouTube. Les fichiers lourds ralentissent le site.</p>
        </div>
      )}

    </div>
  );
}
