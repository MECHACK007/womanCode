"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icone } from "../ui";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const VIDEOS = ["video/mp4", "video/webm", "video/quicktime"];

// Zone de dépôt : glisser-déposer ou parcourir, plusieurs images d'un coup.
export default function MediaUpload() {
  const router = useRouter();
  const [etat, setEtat] = useState<{ total: number; faits: number; erreurs: string[]; ok: number }>({ total: 0, faits: 0, erreurs: [], ok: 0 });
  const [survol, setSurvol] = useState(false);
  const encours = etat.total > 0 && etat.faits < etat.total;

  const envoyer = async (fichiers: File[]) => {
    const base = window.location.pathname.split("/").slice(0, 2).join("/");
    setEtat({ total: fichiers.length, faits: 0, erreurs: [], ok: 0 });
    const erreurs: string[] = [];
    let ok = 0;
    for (const f of fichiers) {
      const video = VIDEOS.includes(f.type);
      if (!TYPES.includes(f.type) && !video) {
        erreurs.push(`${f.name} : format non accepté`);
      } else {
        // Vidéos : envoyées brutes, en flux, sur une route dédiée (voir televersement-video).
        const data = new FormData();
        data.append("fichier", f);
        const res = await (video
          ? fetch(`${base}/televersement-video`, { method: "POST", body: f, headers: { "X-Nom-Fichier": encodeURIComponent(f.name) } })
          : fetch(`${base}/televersement`, { method: "POST", body: data })
        ).catch(() => null);
        if (res?.ok) ok++;
        else {
          const json = (await res?.json().catch(() => null)) as { error?: string } | null;
          erreurs.push(`${f.name} : ${json?.error ?? "envoi impossible"}`);
        }
      }
      setEtat((e) => ({ ...e, faits: e.faits + 1 }));
    }
    setEtat({ total: 0, faits: 0, erreurs, ok });
    router.refresh();
  };

  return (
    <div>
      <label
        onDragOver={(e) => { e.preventDefault(); setSurvol(true); }}
        onDragLeave={() => setSurvol(false)}
        onDrop={(e) => {
          e.preventDefault();
          setSurvol(false);
          const f = Array.from(e.dataTransfer.files);
          if (f.length && !encours) void envoyer(f);
        }}
        className={`group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-3xl border-2 border-dashed px-6 py-10 text-center transition focus-within:ring-4 focus-within:ring-brand/20 ${
          survol ? "scale-[1.01] border-brand bg-brand/[0.06]" : "border-slate-300 bg-white hover:border-brand/60 hover:bg-brand/[0.02]"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(31,157,85,0.12)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" />
        <span className={`relative grid size-16 place-items-center rounded-2xl text-white shadow-xl shadow-brand/30 transition duration-300 gradient-brand ${survol ? "-translate-y-1 rotate-3" : "group-hover:-translate-y-1"}`}>
          {encours ? <span className="size-6 animate-spin rounded-full border-[3px] border-white border-t-transparent" /> : <Icone nom="medias" taille={28} />}
        </span>
        <p className="relative mt-4 font-display text-lg font-semibold text-ink">
          {encours ? `Envoi en cours… ${etat.faits} / ${etat.total}` : survol ? "Lâchez pour téléverser" : "Glissez vos images ou vidéos ici"}
        </p>
        <p className="relative mt-1 text-sm text-muted">
          {encours ? "Ne fermez pas la page." : <>ou <span className="font-semibold text-brand underline-offset-4 group-hover:underline">parcourez votre ordinateur</span> · Images 5 Mo max. · Vidéos MP4, MOV, WebM 250 Mo max.</>}
        </p>
        {encours && (
          <span className="relative mt-5 h-1.5 w-64 max-w-full overflow-hidden rounded-full bg-slate-100">
            <span className="gradient-brand absolute inset-y-0 left-0 rounded-full transition-all duration-300" style={{ width: `${(etat.faits / etat.total) * 100}%` }} />
          </span>
        )}
        <input
          type="file" multiple accept={[...TYPES, ...VIDEOS].join(",")} className="sr-only" disabled={encours}
          onChange={(e) => {
            const f = Array.from(e.target.files ?? []);
            if (f.length) void envoyer(f);
            e.target.value = "";
          }}
        />
      </label>
      {!encours && etat.ok > 0 && etat.erreurs.length === 0 && (
        <p role="status" className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-700">
          <Icone nom="coche" taille={16} trait={2.5} />{etat.ok} fichier{etat.ok > 1 ? "s" : ""} ajouté{etat.ok > 1 ? "s" : ""}.
        </p>
      )}
      {etat.erreurs.length > 0 && (
        <ul role="alert" className="mt-3 space-y-1 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{etat.erreurs.map((m) => <li key={m}>{m}</li>)}</ul>
      )}
    </div>
  );
}
