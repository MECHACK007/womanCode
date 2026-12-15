"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, useTransition } from "react";
import { deposerTemoignage, type TemoignageState } from "@/app/actions";
import Etoiles, { CHEMIN_ETOILE } from "@/components/Etoiles";
import { useJeton } from "@/lib/useJeton";

// Formulaire de dépôt d'un témoignage (page /temoignages/deposer) avec aperçu en direct.
// Le témoignage part en « à valider » : l'équipe le relit avant toute publication.

const MIN = 30;
const MAX = 1200;
const MOTS_NOTE = ["", "Décevant", "Peut mieux faire", "Bien", "Très bien", "Exceptionnel !"];
const INITIAL: TemoignageState = { status: "idle", message: "" };

const initiales = (nom: string) =>
  nom.split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m.charAt(0).toUpperCase()).join("") || "?";

function Guillemets({ taille = 22 }: { taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.6 5C5.9 6.3 3.5 9.4 3.5 13.3V19h6.3v-6.3H6.6c.1-2.4 1.6-4.3 4-5.2L9.6 5Zm10.9 0c-3.7 1.3-6.1 4.4-6.1 8.3V19h6.3v-6.3h-3.2c.1-2.4 1.6-4.3 4-5.2L20.5 5Z" />
    </svg>
  );
}

// Choix de la note : un groupe de boutons radio, utilisable au clavier (flèches) et à la souris.
function ChoixEtoiles({ note, onNote, erreur }: { note: number; onNote: (n: number) => void; erreur: boolean }) {
  const [survol, setSurvol] = useState(0);
  const affichee = survol || note;
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink">
        Votre note <span className="text-brand" aria-hidden="true">*</span>
      </legend>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex" onMouseLeave={() => setSurvol(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <label key={i} onMouseEnter={() => setSurvol(i)} className="group cursor-pointer p-0.5">
              <input
                type="radio" name="note" value={i} checked={note === i} onChange={() => onNote(i)}
                className="peer sr-only" aria-label={`${i} étoile${i > 1 ? "s" : ""} : ${MOTS_NOTE[i]}`} required
              />
              <svg
                key={note === i ? `pop-${note}` : i}
                width="42" height="42" viewBox="0 0 24 24" aria-hidden="true"
                className={`rounded-md transition duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${
                  i <= affichee ? "scale-110 text-amber-400 drop-shadow-[0_2px_6px_rgba(245,165,36,0.45)]" : "text-black/10 group-hover:text-amber-200"
                } ${note === i ? "motion-safe:animate-[wc-pop_.4s_ease-out]" : ""}`}
              >
                <path d={CHEMIN_ETOILE} fill="currentColor" />
              </svg>
            </label>
          ))}
        </div>
        <p aria-live="polite" className={`min-w-32 text-sm font-semibold transition ${affichee ? "text-amber-600" : erreur ? "text-red-600" : "text-muted"}`}>
          {affichee ? MOTS_NOTE[affichee] : erreur ? "Choisissez une note" : "Cliquez sur une étoile"}
        </p>
      </div>
    </fieldset>
  );
}

const champClasse =
  "w-full rounded-2xl border-0 bg-soft px-4 py-3.5 text-ink ring-1 ring-black/10 transition placeholder:text-ink/35 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-400";

// Petites étoiles qui jaillissent à la réussite (désactivées si l'animation est réduite).
function Etincelles() {
  const n = 14;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
      {Array.from({ length: n }, (_, i) => {
        const angle = (i / n) * Math.PI * 2;
        const dist = 90 + (i % 3) * 28;
        return (
          <svg key={i} width={i % 2 ? 14 : 10} height={i % 2 ? 14 : 10} viewBox="0 0 24 24"
            className={`absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 opacity-0 ${i % 3 === 0 ? "text-brand-light" : "text-amber-400"}`}
            style={{
              "--x": `${Math.cos(angle) * dist}px`, "--y": `${Math.sin(angle) * dist}px`,
              animation: `wc-etincelle 1.1s ${0.25 + (i % 4) * 0.05}s cubic-bezier(.2,.8,.3,1) forwards`,
            } as React.CSSProperties}>
            <path d={CHEMIN_ETOILE} fill="currentColor" />
          </svg>
        );
      })}
    </span>
  );
}

type Erreur = { champ?: TemoignageState["champ"]; message: string };

function Formulaire({ onAutre }: { onAutre: () => void }) {
  const [state, action] = useActionState(deposerTemoignage, INITIAL);
  const jeton = useJeton(state);
  const [pending, startTransition] = useTransition();
  const [note, setNote] = useState(0);
  const [nom, setNom] = useState("");
  const [role, setRole] = useState("");
  const [texte, setTexte] = useState("");
  const ids = { nom: useId(), role: useId(), email: useId(), texte: useId(), accord: useId() };
  const restant = MIN - texte.trim().length;
  const merci = useRef<HTMLHeadingElement>(null);

  // Erreurs : vérifiées ici d'abord (réponse immédiate), puis par le serveur.
  // Elles disparaissent dès que la personne corrige quelque chose.
  const [locale, setLocale] = useState<Erreur | null>(null);
  const [masquee, setMasquee] = useState(false);
  const err: Erreur | null = locale ?? (state.status === "error" && !masquee ? state : null);
  const erreur = err?.champ;

  // Après l'envoi : on remonte en haut de la page et on place le focus sur le remerciement.
  useEffect(() => {
    if (state.status === "ok") {
      scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      merci.current?.focus({ preventScroll: true });
    }
  }, [state.status]);

  const verifier = (fd: FormData): Erreur | null => {
    if (!fd.get("note")) return { champ: "note", message: "Choisissez une note, de 1 à 5 étoiles." };
    if (String(fd.get("nom") ?? "").trim().length < 2) return { champ: "nom", message: "Indiquez votre nom." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fd.get("email") ?? "").trim())) return { champ: "email", message: "Indiquez une adresse e-mail valide." };
    if (String(fd.get("temoignage") ?? "").trim().length < MIN) return { champ: "temoignage", message: `Votre témoignage doit faire au moins ${MIN} caractères.` };
    if (fd.get("consentement") !== "on") return { champ: "consentement", message: "Cochez la case d'accord pour que nous puissions le publier." };
    return null;
  };

  // On garde la main sur l'envoi : React ne vide pas le formulaire en cas d'erreur.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const probleme = verifier(fd);
    if (probleme) {
      setLocale(probleme);
      form.querySelector<HTMLElement>(`[name="${probleme.champ}"]`)?.focus();
      return;
    }
    setLocale(null);
    setMasquee(false);
    startTransition(() => action(fd));
  };
  const onChange = () => {
    if (err) {
      setLocale(null);
      setMasquee(true);
    }
  };

  // ---------- Remerciement ----------
  if (state.status === "ok") {
    const prenom = nom.trim().split(/\s+/)[0];
    return (
      <div className="mx-auto max-w-2xl rounded-[2.25rem] bg-white px-6 py-16 text-center shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 sm:px-12">
        <div className="relative mx-auto grid size-28 place-items-center">
          <Etincelles />
          <span className="gradient-brand grid size-28 place-items-center rounded-full text-white shadow-xl shadow-brand/30 motion-safe:animate-[wc-pop_.5s_ease-out]">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.2 4.2L19 7" strokeDasharray="24" className="motion-safe:animate-[wc-trace_.5s_.2s_ease-out_both]" />
            </svg>
          </span>
        </div>
        <h2 ref={merci} tabIndex={-1} className="mt-8 font-display text-4xl font-bold text-ink outline-none">
          Merci{prenom ? `, ${prenom}` : ""} !
        </h2>
        <p role="status" className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted">
          Votre témoignage est bien arrivé. L&apos;équipe WomanCode le relit avant de le mettre en ligne :
          vous recevrez un e-mail dès qu&apos;il sera publié.
        </p>
        <div className="mt-6 inline-flex"><Etoiles note={note} taille={30} /></div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/temoignages" className="gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40">
            Lire les témoignages
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink ring-1 ring-black/10 transition hover:text-brand hover:ring-brand">
            Retour à l&apos;accueil
          </Link>
        </div>
        <button type="button" onClick={onAutre} className="mt-6 text-sm font-semibold text-muted underline-offset-4 transition hover:text-brand hover:underline">
          Écrire un autre témoignage
        </button>
      </div>
    );
  }

  // ---------- Formulaire + aperçu ----------
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
      <form onSubmit={onSubmit} onChange={onChange} noValidate
        className="space-y-7 rounded-[2.25rem] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(18,38,27,0.45)] ring-1 ring-black/5 sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Votre témoignage</h2>
          <p className="mt-1 text-sm text-muted">Les champs marqués <span className="text-brand">*</span> sont obligatoires.</p>
        </div>

        <ChoixEtoiles note={note} onNote={setNote} erreur={erreur === "note"} />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.nom} className="mb-1.5 block text-sm font-semibold text-ink">
              Votre nom <span className="text-brand" aria-hidden="true">*</span>
            </label>
            <input id={ids.nom} name="nom" value={nom} onChange={(e) => setNom(e.target.value)} required minLength={2} maxLength={120}
              autoComplete="name" placeholder="Prénom Nom" className={champClasse} aria-invalid={erreur === "nom" || undefined} />
          </div>
          <div>
            <label htmlFor={ids.role} className="mb-1.5 block text-sm font-semibold text-ink">
              Votre parcours <span className="font-normal text-muted">(facultatif)</span>
            </label>
            <input id={ids.role} name="roleFr" value={role} onChange={(e) => setRole(e.target.value)} maxLength={150}
              placeholder="Participante, formation web 2025" className={champClasse} />
          </div>
        </div>

        <div>
          <label htmlFor={ids.email} className="mb-1.5 block text-sm font-semibold text-ink">
            Votre e-mail <span className="text-brand" aria-hidden="true">*</span>
          </label>
          <input id={ids.email} name="email" type="email" required maxLength={190} autoComplete="email" placeholder="vous@exemple.com"
            className={champClasse} aria-invalid={erreur === "email" || undefined} aria-describedby={`${ids.email}-aide`} />
          <p id={`${ids.email}-aide`} className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Jamais affiché sur le site : il sert seulement à vous prévenir de la publication.
          </p>
        </div>

        <div>
          <label htmlFor={ids.texte} className="mb-1.5 block text-sm font-semibold text-ink">
            Votre témoignage <span className="text-brand" aria-hidden="true">*</span>
          </label>
          <textarea id={ids.texte} name="temoignage" value={texte} onChange={(e) => setTexte(e.target.value)} required
            minLength={MIN} maxLength={MAX} rows={7}
            placeholder="Ce que WomanCode vous a apporté, ce que vous avez appris, ce que vous êtes devenue…"
            className={`${champClasse} resize-y leading-relaxed`} aria-invalid={erreur === "temoignage" || undefined}
            aria-describedby={`${ids.texte}-compte`} />
          <div className="mt-1.5 flex items-center justify-between gap-3 text-xs">
            <span className={restant > 0 ? "text-muted" : "font-semibold text-brand"}>
              {restant > 0 ? `Encore ${restant} caractère${restant > 1 ? "s" : ""} au minimum` : "✓ Parfait"}
            </span>
            <span id={`${ids.texte}-compte`} className={`tabular-nums ${texte.length > MAX - 100 ? "font-semibold text-amber-600" : "text-muted"}`}>
              {texte.length} / {MAX}
            </span>
          </div>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-black/5" aria-hidden="true">
            <div className={`h-full rounded-full transition-all duration-300 ${restant > 0 ? "bg-amber-300" : "gradient-brand"}`}
              style={{ width: `${Math.min(100, (texte.trim().length / MIN) * 100)}%` }} />
          </div>
        </div>

        <label htmlFor={ids.accord} className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed ring-1 transition ${erreur === "consentement" ? "bg-red-50 ring-red-300" : "bg-soft ring-black/5 hover:ring-brand/40"}`}>
          <input id={ids.accord} type="checkbox" name="consentement" required className="mt-0.5 size-4.5 shrink-0 accent-brand" />
          <span className="text-ink/80">
            J&apos;accepte que mon témoignage, mon nom, mon parcours et ma note soient publiés sur le site de WomanCode, après relecture par l&apos;équipe.
          </span>
        </label>
        <p className="-mt-3 text-xs leading-relaxed text-muted">
          Vous pouvez demander son retrait à tout moment. En savoir plus : <Link href="/confidentialite" className="font-semibold underline underline-offset-2 hover:text-brand">politique de confidentialité</Link> et{" "}
          <Link href="/cgu#temoignages" className="font-semibold underline underline-offset-2 hover:text-brand">conditions d&apos;utilisation</Link>.
        </p>

        <input type="hidden" name="jeton" value={jeton} />
        {/* Champ piège anti-robot : invisible pour les personnes. */}
        <div className="hidden" aria-hidden="true">
          <label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {err && (
          <p role="alert" className="flex items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="mt-px shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.5" />
            </svg>
            {err.message}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button type="submit" disabled={pending}
            className="gradient-brand inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/30 transition hover:shadow-xl hover:shadow-brand/40 disabled:cursor-wait disabled:opacity-75">
            {pending ? (
              <svg width="18" height="18" viewBox="0 0 24 24" className="animate-spin" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            )}
            {pending ? "Envoi…" : "Envoyer mon témoignage"}
          </button>
          <Link href="/temoignages" className="rounded-full px-5 py-4 font-semibold text-muted transition hover:text-ink">Annuler</Link>
        </div>
      </form>

      {/* ---------- Aperçu en direct ---------- */}
      <aside aria-label="Aperçu de votre témoignage"
        className="relative overflow-hidden rounded-[2.25rem] bg-ink p-7 text-white shadow-[0_40px_100px_-40px_rgba(18,38,27,0.6)] sm:p-9 lg:sticky lg:top-28">
        <div aria-hidden="true" className="absolute -right-20 -top-20 size-64 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-16 size-64 rounded-full bg-brand-light/20 blur-3xl" />
        <p className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-light">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-light opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-brand-light" />
          </span>
          Aperçu en direct
        </p>
        <p className="relative mt-2 text-sm text-white/60">Voici comment il apparaîtra sur le site, une fois validé.</p>

        <figure className="relative mt-7 flex flex-col rounded-[1.75rem] bg-white p-6 text-ink shadow-2xl shadow-black/30">
          <div className="flex items-center justify-between gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand/10 text-brand"><Guillemets taille={18} /></span>
            <Etoiles note={note} taille={17} />
          </div>
          <blockquote className={`mt-5 min-h-24 whitespace-pre-line break-words leading-relaxed ${texte.trim() ? "text-ink/85" : "italic text-ink/35"}`}>
            {texte.trim() ? (texte.length > 420 ? `${texte.slice(0, 420).trimEnd()}…` : texte) : "Votre témoignage s'affichera ici, au fil de votre écriture…"}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-black/5 pt-5">
            <span className="gradient-brand grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white">
              {initiales(nom)}
            </span>
            <span className="min-w-0">
              <span className={`block truncate font-semibold ${nom.trim() ? "text-ink" : "text-ink/35"}`}>{nom.trim() || "Votre nom"}</span>
              <span className={`block truncate text-sm ${role.trim() ? "text-muted" : "text-ink/30"}`}>{role.trim() || "Votre parcours"}</span>
            </span>
          </figcaption>
        </figure>

        <ul className="relative mt-7 space-y-2.5 text-sm text-white/75">
          {["Relu par l'équipe avant publication", "Votre e-mail reste privé", "Vous êtes prévenue dès sa mise en ligne"].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-brand-light" aria-hidden="true">
                <path d="M5 12.5l4.2 4.2L19 7" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

// Un nouvel essai repart d'un formulaire neuf (clé différente).
export default function FormulaireTemoignage() {
  const [essai, setEssai] = useState(0);
  return <Formulaire key={essai} onAutre={() => { setEssai((n) => n + 1); scrollTo({ top: 0 }); }} />;
}
