"use client";

import { startTransition, useActionState, useState } from "react";
import type { FormState } from "../../actions";
import type { NomIcone } from "../navigation";
import { Icone } from "../ui";

// Champs partagés par les formulaires de contenus (actualités, programmes).

// Envoi sans remise à zéro : avec `<form action>`, React 19 vide le formulaire après
// chaque envoi, et une erreur ferait perdre tout le texte saisi. Ici on garde la saisie.
export function useEnvoi(fn: (prev: FormState, data: FormData) => Promise<FormState>) {
  const [state, action, pending] = useActionState(fn, { status: "idle", message: "" });
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
  return { state, pending, onSubmit };
}

const base =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-[15px] text-ink shadow-[inset_0_1px_1px_rgba(16,40,27,0.03)] outline-none transition placeholder:text-muted/50 hover:border-slate-300 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export function Libelle({ htmlFor, children, aide }: { htmlFor: string; children: React.ReactNode; aide?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">{children}</label>
      {aide && <span className="text-right text-xs text-muted">{aide}</span>}
    </div>
  );
}

export function Texte({ label, aide, ...props }: { label: string; aide?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Libelle htmlFor={props.id!} aide={aide}>{label}</Libelle>
      <input {...props} className={`${base} ${props.className ?? ""}`} />
    </div>
  );
}

export function Zone({ label, aide, ...props }: { label: string; aide?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <Libelle htmlFor={props.id!} aide={aide}>{label}</Libelle>
      <textarea {...props} className={`${base} leading-relaxed`} />
    </div>
  );
}

export function Carte({ titre, children, aide, icone }: { titre: string; children: React.ReactNode; aide?: string; icone?: NomIcone }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(16,40,27,0.04),0_8px_24px_-12px_rgba(16,40,27,0.08)]">
      <div className="flex items-start gap-3 border-b border-slate-100 px-6 py-4">
        {icone && (
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
            <Icone nom={icone} taille={16} />
          </span>
        )}
        <div>
          <h2 className="font-display text-[15px] font-semibold text-ink">{titre}</h2>
          {aide && <p className="mt-0.5 text-sm text-muted">{aide}</p>}
        </div>
      </div>
      <div className="space-y-5 p-6">{children}</div>
    </section>
  );
}

// Adresse de la page : construite depuis le titre (sans accents) tant qu'on ne la modifie pas à la main.
export const versSlug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 150);

export function TitreEtSlug({
  champTitre,
  labelTitre,
  titreInitial,
  slugInitial,
  prefixe,
  nouveau,
  replie = false,
  placeholder,
}: {
  champTitre: string;
  labelTitre: string;
  titreInitial: string;
  slugInitial: string;
  prefixe: string;
  nouveau: boolean;
  /** Adresse repliée sur une ligne (« Modifier » pour l'ouvrir) : plus simple pour les non-techniciens. */
  replie?: boolean;
  placeholder?: string;
}) {
  const [titre, setTitre] = useState(titreInitial);
  const [slug, setSlug] = useState(slugInitial);
  const [auto, setAuto] = useState(nouveau);
  const [ouvert, setOuvert] = useState(!replie);

  return (
    <>
      <Texte
        id={champTitre} name={champTitre} label={labelTitre} required maxLength={255} value={titre} placeholder={placeholder}
        className={replie ? "py-3 text-lg font-semibold" : ""}
        onChange={(e) => {
          setTitre(e.target.value);
          if (auto) setSlug(versSlug(e.target.value));
        }}
      />
      {!ouvert ? (
        <p className="-mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <input type="hidden" name="slug" value={slug} />
          <span>Adresse sur le site :</span>
          <span className="font-mono text-ink/70">{prefixe}{slug || "…"}</span>
          <button type="button" onClick={() => setOuvert(true)} className="font-semibold text-brand underline-offset-4 hover:underline">Modifier</button>
        </p>
      ) : (
      <div>
        <Libelle htmlFor="slug" aide={nouveau ? "Générée depuis le titre" : "Changer l'adresse casse les anciens liens"}>
          Adresse de la page
        </Libelle>
        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 text-[15px] transition hover:border-slate-300 focus-within:border-brand focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/10">
          <span className="shrink-0 border-r border-slate-200 bg-slate-100/80 px-3 py-2.5 font-mono text-[13px] text-muted">{prefixe}</span>
          <input
            id="slug" name="slug" required maxLength={160} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug}
            title="Lettres minuscules, chiffres et tirets"
            onChange={(e) => {
              setAuto(false);
              setSlug(e.target.value.toLowerCase());
            }}
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 font-mono text-[13px] outline-none"
          />
        </div>
      </div>
      )}
    </>
  );
}

export function ChampImage({ initial, label = "Image", requis = false, name = "image", simple = false }: { initial: string; label?: string; requis?: boolean; name?: string; simple?: boolean }) {
  const [src, setSrc] = useState(initial);
  const [erreur, setErreur] = useState(false);
  const [envoi, setEnvoi] = useState<{ etat: "idle" | "encours" | "erreur"; message?: string }>({ etat: "idle" });
  const valide = /^\/[A-Za-z0-9/_.-]+$/.test(src) || /^https:\/\/\S+$/.test(src);

  const televerser = async (fichier: File) => {
    setEnvoi({ etat: "encours" });
    // L'admin est toujours servi sous son chemin secret : 1er segment de l'URL.
    const base = window.location.pathname.split("/").slice(0, 2).join("/");
    const data = new FormData();
    data.append("fichier", fichier);
    try {
      const res = await fetch(`${base}/televersement`, { method: "POST", body: data });
      const json = (await res.json()) as { chemin?: string; error?: string };
      if (!res.ok || !json.chemin) throw new Error(json.error ?? "Envoi impossible.");
      setSrc(json.chemin);
      setErreur(false);
      setEnvoi({ etat: "idle" });
    } catch (e) {
      setEnvoi({ etat: "erreur", message: e instanceof Error ? e.message : "Envoi impossible." });
    }
  };

  const choisir = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) void televerser(f);
    e.target.value = "";
  };

  // Version simple : une seule zone cliquable ; le chemin n'est visible que sur demande.
  if (simple) {
    const apercu = src && valide && !erreur;
    return (
      <div className="relative space-y-3">
        {/* Image obligatoire : le vrai champ est replié plus bas ; ce contrôle invisible porte le message d'erreur. */}
        {requis && (
          <input
            tabIndex={-1} aria-label={`${label} obligatoire`} required value={src} onChange={() => undefined}
            ref={(el) => el?.setCustomValidity(src ? "" : "Choisissez une image.")}
            className="pointer-events-none absolute left-1/2 top-1/3 size-px opacity-0"
          />
        )}
        <label className={`group relative grid cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-dashed text-center transition focus-within:ring-4 focus-within:ring-brand/20 ${apercu ? "aspect-[16/9] border-transparent bg-slate-100" : "border-slate-300 bg-slate-50/50 px-6 py-8 hover:border-brand/60 hover:bg-brand/[0.03]"}`}>
          {apercu ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="Image de couverture" className="absolute inset-0 h-full w-full object-cover" onError={() => setErreur(true)} />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg">Changer l&apos;image</span>
              </span>
            </>
          ) : (
            <span className="flex flex-col items-center">
              <span className="gradient-brand grid size-12 place-items-center rounded-2xl text-white shadow-lg shadow-brand/25 transition group-hover:-translate-y-0.5"><Icone nom="galerie" taille={22} /></span>
              <span className="mt-3 font-semibold text-ink">{src && (erreur || !valide) ? "Image introuvable : en choisir une autre" : `Choisir ${label === "Image" ? "une image" : label.toLowerCase().startsWith("logo") ? "le logo" : label.toLowerCase().startsWith("photo") ? "une photo" : "une image"}`}</span>
              <span className="mt-1 text-xs text-muted">JPG, PNG, WebP ou GIF · 5 Mo maximum</span>
            </span>
          )}
          {envoi.etat === "encours" && (
            <span className="absolute inset-0 grid place-items-center bg-white/85 font-medium text-ink backdrop-blur-sm">
              <span className="flex items-center gap-2"><span className="size-4 animate-spin rounded-full border-2 border-brand border-t-transparent" />Envoi en cours…</span>
            </span>
          )}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={envoi.etat === "encours"} onChange={choisir} />
        </label>
        {src && (
          <button type="button" onClick={() => { setSrc(""); setErreur(false); }} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50">
            <Icone nom="corbeille" taille={13} />Retirer l&apos;image
          </button>
        )}
        {envoi.etat === "erreur" && <p role="alert" className="text-sm font-medium text-red-700">{envoi.message}</p>}
        <details className="group/d text-xs text-muted">
          <summary className="cursor-pointer select-none font-medium hover:text-ink">Utiliser une image déjà en ligne (chemin)</summary>
          <input
            id={name} name={name} maxLength={255} value={src} placeholder="/uploads/… ou /assets/img/…" aria-label="Chemin de l'image"
            onChange={(e) => { setSrc(e.target.value.trim()); setErreur(false); }}
            className={`${base} font-mono text-[13px]`}
          />
        </details>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Texte
        id={name} name={name} label={label} maxLength={255} value={src} placeholder="/uploads/… ou /assets/img/…" required={requis}
        aide="Téléversez, ou collez un chemin"
        onChange={(e) => {
          setSrc(e.target.value.trim());
          setErreur(false);
        }}
      />
      <div className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#fff_0%_50%)] bg-[length:20px_20px] text-sm text-muted">
        {src && valide && !erreur ? (
          // Aperçu dans l'admin uniquement : <img> simple, l'image peut venir de n'importe quel chemin.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="Aperçu" className="absolute inset-0 h-full w-full object-contain" onError={() => setErreur(true)} />
        ) : (
          <span className="flex flex-col items-center gap-2 rounded-xl bg-white/90 px-4 py-3">
            <Icone nom="galerie" taille={22} className="text-slate-400" />
            {src && (erreur || !valide) ? "Image introuvable" : "Aucune image"}
          </span>
        )}
        {envoi.etat === "encours" && (
          <span className="absolute inset-0 grid place-items-center bg-white/85 font-medium text-ink backdrop-blur-sm">
            <span className="flex items-center gap-2"><span className="size-4 animate-spin rounded-full border-2 border-brand border-t-transparent" />Envoi en cours…</span>
          </span>
        )}
      </div>
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand/[0.06] px-4 py-2.5 text-sm font-semibold text-brand-dark transition hover:border-brand hover:bg-brand/10 focus-within:ring-4 focus-within:ring-brand/15">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 16V4m0 0-4 4m4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
        Téléverser une image
        <input
          type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={envoi.etat === "encours"}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void televerser(f);
            e.target.value = "";
          }}
        />
      </label>
      <p className="text-center text-xs text-muted">JPG, PNG, WebP ou GIF · 5 Mo maximum</p>
      {envoi.etat === "erreur" && <p role="alert" className="text-sm font-medium text-red-700">{envoi.message}</p>}
    </div>
  );
}

export function ChoixStatut({ initial }: { initial: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Visibilité</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          { v: "PUBLIE", l: "Publié", d: "Visible sur le site", p: "bg-emerald-500" },
          { v: "BROUILLON", l: "Brouillon", d: "Caché du public", p: "bg-slate-400" },
        ].map((o) => (
          <label key={o.v} className="relative cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.04] has-[:checked]:ring-4 has-[:checked]:ring-brand/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20">
            <input type="radio" name="statut" value={o.v} defaultChecked={initial === o.v} className="sr-only" />
            <span className="flex items-center gap-2 text-sm font-semibold text-ink"><span className={`size-2 rounded-full ${o.p}`} />{o.l}</span>
            <span className="mt-0.5 block text-xs text-muted">{o.d}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BarreActions({ pending, message, retour }: { pending: boolean; message?: string; retour: string }) {
  return (
    <div className="sticky bottom-4 z-10 mt-8 flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 shadow-[0_12px_40px_-12px_rgba(16,40,27,0.25)] backdrop-blur-xl sm:px-5">
      {message ? (
        <p role="alert" className="mr-auto flex items-center gap-2 text-sm font-medium text-red-700">
          <span className="grid size-5 place-items-center rounded-full bg-red-100 text-xs font-bold">!</span>{message}
        </p>
      ) : (
        <p className="mr-auto hidden text-sm text-muted sm:block">Pensez à enregistrer vos modifications.</p>
      )}
      <a href={retour} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-slate-100 hover:text-ink">Annuler</a>
      <button
        type="submit" disabled={pending}
        className="gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-px hover:shadow-xl hover:shadow-brand/30 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <><span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Enregistrement…</>
        ) : (
          <><Icone nom="coche" taille={16} trait={2.5} />Enregistrer</>
        )}
      </button>
    </div>
  );
}

// ---------- Mise en page « en étapes » (actualités, programmes, témoignages…) ----------

const carteEtape =
  "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,40,27,0.05),0_10px_30px_-14px_rgba(16,40,27,0.15)]";

/** Une étape numérotée du formulaire. */
export function Etape({ n, titre, aide, children }: { n: number; titre: string; aide?: string; children: React.ReactNode }) {
  return (
    <section className={carteEtape}>
      <header className="flex items-center gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
        <span className="gradient-brand grid size-9 shrink-0 place-items-center rounded-full font-display text-base font-bold text-white shadow-md shadow-brand/25">{n}</span>
        <div>
          <h2 className="font-display text-lg font-semibold text-ink">{titre}</h2>
          {aide && <p className="text-sm text-muted">{aide}</p>}
        </div>
      </header>
      <div className="space-y-5 p-6">{children}</div>
    </section>
  );
}

/** Sous-titre d'un bloc à l'intérieur d'une étape. */
export function SousTitre({ icone, children }: { icone: NomIcone; children: React.ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/70">
      <Icone nom={icone} taille={15} className="text-brand" />{children}
    </h3>
  );
}

export type OptionBloc<T extends string> = { cle: T; titre: string; desc: string; icone: NomIcone };

/** Grandes cases à cocher : on choisit les blocs à remplir (texte, vidéo, liste…). */
export function ChoixBlocs<T extends string>({
  options, actifs, basculer,
}: {
  options: OptionBloc<T>[];
  actifs: Record<T, boolean>;
  basculer: (cle: T) => void;
}) {
  return (
    <div className={`grid gap-2 sm:gap-3 ${options.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
      {options.map((b) => (
        <label
          key={b.cle}
          className="group relative flex cursor-pointer flex-col items-center rounded-2xl border-2 border-slate-200 bg-white px-2 py-4 text-center transition hover:border-slate-300 has-[:checked]:border-brand has-[:checked]:bg-brand/[0.05] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/20 sm:px-4 sm:py-5"
        >
          <input type="checkbox" checked={actifs[b.cle]} onChange={() => basculer(b.cle)} className="sr-only" />
          <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full border-2 border-slate-300 text-white transition group-has-[:checked]:border-brand group-has-[:checked]:bg-brand sm:right-3 sm:top-3">
            <Icone nom="coche" taille={11} trait={3.5} className="opacity-0 group-has-[:checked]:opacity-100" />
          </span>
          <span className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-500 transition group-has-[:checked]:bg-brand group-has-[:checked]:text-white group-has-[:checked]:shadow-lg group-has-[:checked]:shadow-brand/25 sm:size-12 sm:rounded-2xl">
            <Icone nom={b.icone} taille={22} />
          </span>
          <span className="mt-2.5 text-sm font-semibold text-ink sm:mt-3 sm:text-base">{b.titre}</span>
          <span className="mt-0.5 hidden text-xs text-muted sm:block">{b.desc}</span>
        </label>
      ))}
    </div>
  );
}

/** Mise en page : étapes à gauche, publication et conseils à droite (collés en haut au défilement). */
export function MiseEnPage({ children, cote }: { children: React.ReactNode; cote: React.ReactNode }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="space-y-6">{children}</div>
      <aside className="space-y-6 lg:sticky lg:top-24">{cote}</aside>
    </div>
  );
}

/** Panneau « Publication » de la colonne de droite. */
export function Publication({ children }: { children: React.ReactNode }) {
  return (
    <section className={carteEtape}>
      <header className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4">
        <span className="grid size-9 place-items-center rounded-full bg-ink text-white"><Icone nom="oeil" taille={17} /></span>
        <h2 className="font-display text-lg font-semibold text-ink">Publication</h2>
      </header>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  );
}

/** Champ « Ordre d'affichage », expliqué simplement. */
export function ChampOrdre({ initial }: { initial: string | number }) {
  return (
    <Texte id="position" name="position" type="number" min={0} max={10000} label="Ordre d'affichage"
      defaultValue={initial} aide="1 = en premier" />
  );
}

/** Encadré sombre de conseils, sous la publication. */
export function BonASavoir({ conseils }: { conseils: React.ReactNode[] }) {
  return (
    <section className="rounded-2xl bg-ink p-5 text-sm text-white/80">
      <p className="flex items-center gap-2 font-display font-semibold text-white"><Icone nom="eclair" taille={16} className="text-brand-light" />Bon à savoir</p>
      <ul className="mt-3 space-y-2.5">
        {conseils.map((c, i) => <li key={i} className="flex gap-2"><span className="text-brand-light">•</span><span>{c}</span></li>)}
      </ul>
    </section>
  );
}

// Note en étoiles (1 à 5) ou aucune. Boutons radio : utilisables au clavier.
const MOTS_NOTE = ["Aucune note", "Décevant", "Peut mieux faire", "Bien", "Très bien", "Exceptionnel"];
const ETOILE = "M12 2.6l2.85 5.95 6.53.8-4.8 4.52 1.22 6.48L12 17.2l-5.8 3.15 1.22-6.48-4.8-4.52 6.53-.8L12 2.6z";

export function ChampEtoiles({ name, label, initial, aide }: { name: string; label: string; initial: string; aide?: string }) {
  const [note, setNote] = useState(Number(initial) || 0);
  const [survol, setSurvol] = useState(0);
  const vue = survol || note;
  return (
    <fieldset>
      <legend className="flex w-full items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-ink">{label}</span>
        {aide && <span className="text-right text-xs text-muted">{aide}</span>}
      </legend>
      <div className="mt-1.5 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2">
        <div className="flex" onMouseLeave={() => setSurvol(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <label key={i} onMouseEnter={() => setSurvol(i)} className="cursor-pointer p-0.5">
              <input type="radio" name={name} value={i} checked={note === i} onChange={() => setNote(i)}
                className="peer sr-only" aria-label={`${i} étoile${i > 1 ? "s" : ""}`} />
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"
                className={`rounded transition peer-focus-visible:outline-2 peer-focus-visible:outline-brand ${i <= vue ? "scale-110 text-amber-400" : "text-slate-200 hover:text-amber-200"}`}>
                <path d={ETOILE} fill="currentColor" />
              </svg>
            </label>
          ))}
        </div>
        <span className={`text-sm font-semibold ${vue ? "text-amber-600" : "text-muted"}`}>{MOTS_NOTE[vue]}</span>
        <label className={`ml-auto cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${note ? "text-muted hover:bg-white hover:text-ink" : "invisible"}`}>
          <input type="radio" name={name} value="" checked={note === 0} onChange={() => setNote(0)} className="sr-only" />
          Retirer la note
        </label>
      </div>
    </fieldset>
  );
}
