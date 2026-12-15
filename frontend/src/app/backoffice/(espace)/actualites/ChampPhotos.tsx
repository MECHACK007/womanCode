"use client";

import { useState } from "react";
import { Icone } from "../ui";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX = 60;

// Photos à l'appui d'une actualité : envoi de plusieurs images d'un coup,
// ordre réglable (glisser-déposer ou flèches), suppression. Un champ caché par photo.
export default function ChampPhotos({ initial, actif = true }: { initial: string[]; actif?: boolean }) {
  const [photos, setPhotos] = useState(initial);
  const [envoi, setEnvoi] = useState<{ total: number; faits: number }>({ total: 0, faits: 0 });
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [survol, setSurvol] = useState(false);
  const [tire, setTire] = useState<number | null>(null);
  const encours = envoi.total > 0;

  const deplacer = (de: number, vers: number) =>
    setPhotos((p) => {
      if (vers < 0 || vers >= p.length || de === vers) return p;
      const copie = [...p];
      const [x] = copie.splice(de, 1);
      copie.splice(vers, 0, x!);
      return copie;
    });

  const ajouter = async (fichiers: File[]) => {
    const place = MAX - photos.length;
    const pris = fichiers.slice(0, Math.max(0, place));
    const errs: string[] = fichiers.length > pris.length ? [`${MAX} photos au maximum : ${fichiers.length - pris.length} ignorée(s).`] : [];
    if (!pris.length) return setErreurs(errs);
    // L'admin est toujours servi sous son chemin secret : 1er segment de l'URL.
    const base = window.location.pathname.split("/").slice(0, 2).join("/");
    setEnvoi({ total: pris.length, faits: 0 });
    for (const f of pris) {
      if (!TYPES.includes(f.type)) {
        errs.push(`${f.name} : format non accepté (JPG, PNG, WebP ou GIF).`);
      } else {
        const data = new FormData();
        data.append("fichier", f);
        const res = await fetch(`${base}/televersement`, { method: "POST", body: data }).catch(() => null);
        const json = (await res?.json().catch(() => null)) as { chemin?: string; error?: string } | null;
        if (res?.ok && json?.chemin) {
          const chemin = json.chemin;
          setPhotos((p) => [...p, chemin]);
        } else errs.push(`${f.name} : ${json?.error ?? "envoi impossible"}`);
      }
      setEnvoi((e) => ({ ...e, faits: e.faits + 1 }));
    }
    setEnvoi({ total: 0, faits: 0 });
    setErreurs(errs);
  };

  const bouton = "grid size-8 place-items-center rounded-lg bg-white/95 text-ink shadow-md backdrop-blur transition hover:bg-white disabled:opacity-40";

  return (
    <div className="space-y-4">
      {/* Photos non cochées dans « Que contient l'actualité ? » : rien n'est envoyé (liste vidée). */}
      {actif && photos.map((p) => <input key={p} type="hidden" name="photos" value={p} />)}

      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {photos.map((p, i) => (
            <li
              key={p}
              draggable
              onDragStart={(e) => {
                setTire(i);
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => {
                if (tire === null) return;
                e.preventDefault();
                if (tire !== i) {
                  deplacer(tire, i);
                  setTire(i);
                }
              }}
              onDragEnd={() => setTire(null)}
              className={`group relative aspect-[4/3] cursor-grab overflow-hidden rounded-xl border bg-slate-100 shadow-sm transition active:cursor-grabbing ${tire === i ? "scale-95 border-brand opacity-60 ring-4 ring-brand/20" : "border-slate-200"}`}
            >
              {/* Aperçu dans l'admin uniquement. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt={`Photo ${i + 1}`} draggable={false} className="h-full w-full object-cover" />
              <span className="absolute left-2 top-2 grid size-6 place-items-center rounded-full bg-ink/75 font-mono text-[11px] font-bold text-white backdrop-blur">{i + 1}</span>
              <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                <span className="flex gap-1">
                  <button type="button" className={bouton} disabled={i === 0} onClick={() => deplacer(i, i - 1)} aria-label={`Déplacer la photo ${i + 1} vers la gauche`}>
                    <Icone nom="retour" taille={14} />
                  </button>
                  <button type="button" className={bouton} disabled={i === photos.length - 1} onClick={() => deplacer(i, i + 1)} aria-label={`Déplacer la photo ${i + 1} vers la droite`}>
                    <Icone nom="fleche" taille={14} />
                  </button>
                </span>
                <button type="button" className={`${bouton} text-red-700 hover:bg-red-50`} onClick={() => setPhotos((x) => x.filter((_, j) => j !== i))} aria-label={`Retirer la photo ${i + 1}`}>
                  <Icone nom="corbeille" taille={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <label
        onDragOver={(e) => {
          if (tire !== null) return;
          e.preventDefault();
          setSurvol(true);
        }}
        onDragLeave={() => setSurvol(false)}
        onDrop={(e) => {
          if (tire !== null) return;
          e.preventDefault();
          setSurvol(false);
          const f = Array.from(e.dataTransfer.files);
          if (f.length && !encours) void ajouter(f);
        }}
        className={`group flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition focus-within:ring-4 focus-within:ring-brand/20 ${survol ? "border-brand bg-brand/[0.06]" : "border-slate-300 bg-slate-50/50 hover:border-brand/60 hover:bg-brand/[0.03]"}`}
      >
        <span className="gradient-brand grid size-12 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition group-hover:-translate-y-0.5">
          {encours ? <span className="size-5 animate-spin rounded-full border-[3px] border-white border-t-transparent" /> : <Icone nom="photos" taille={22} />}
        </span>
        <span className="mt-3 font-semibold text-ink">
          {encours ? `Envoi… ${envoi.faits} / ${envoi.total}` : survol ? "Lâchez pour ajouter" : photos.length ? "Ajouter d'autres photos" : "Ajouter des photos"}
        </span>
        <span className="mt-1 text-xs text-muted">Glissez-les ici ou parcourez · plusieurs à la fois · 5 Mo max. chacune</span>
        {encours && (
          <span className="mt-4 h-1.5 w-56 max-w-full overflow-hidden rounded-full bg-white">
            <span className="gradient-brand block h-full rounded-full transition-all duration-300" style={{ width: `${(envoi.faits / envoi.total) * 100}%` }} />
          </span>
        )}
        <input
          type="file" multiple accept={TYPES.join(",")} className="sr-only" disabled={encours}
          onChange={(e) => {
            const f = Array.from(e.target.files ?? []);
            if (f.length) void ajouter(f);
            e.target.value = "";
          }}
        />
      </label>

      {photos.length > 1 && <p className="text-xs text-muted">Glissez les photos pour changer l&apos;ordre d&apos;affichage.</p>}
      {erreurs.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{erreurs.map((m) => <li key={m}>{m}</li>)}</ul>
      )}
    </div>
  );
}
