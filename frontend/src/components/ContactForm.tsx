"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useJeton } from "@/lib/useJeton";
import { sendContact, type ContactState, type DemandeType } from "@/app/actions";

const initial: ContactState = { status: "idle", message: "" };

const field =
  "mt-2 w-full rounded-2xl border-0 bg-soft px-4 py-3.5 text-base font-normal normal-case tracking-normal text-ink ring-1 ring-black/5 transition placeholder:text-muted/60 hover:ring-black/15 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand";
const label = "block text-xs font-bold uppercase tracking-[0.15em] text-ink/70";

type Props = {
  /** Type de demande enregistré côté admin (contact, partenaire, don…). */
  type?: DemandeType;
  placeholder?: string;
  submitLabel?: string;
  /** Sans carte autour (quand le formulaire est déjà posé dans un bloc). */
  bare?: boolean;
};

export default function ContactForm({
  type = "contact",
  placeholder = "Comment pouvons-nous vous aider ?",
  submitLabel = "Envoyer le message",
  bare = false,
}: Props) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const jeton = useJeton(state);

  return (
    <form action={action} className={bare ? "" : "rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 md:p-8"}>
      <input type="hidden" name="type" value={type} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Nom complet
          <input name="nom" required maxLength={190} autoComplete="name" className={field} placeholder="Votre nom" />
        </label>
        <label className={label}>
          E-mail
          <input name="email" type="email" required maxLength={190} autoComplete="email" className={field} placeholder="vous@exemple.com" />
        </label>
      </div>
      <label className={`mt-5 ${label}`}>
        Téléphone <span className="font-medium normal-case tracking-normal text-muted">(facultatif)</span>
        <input name="telephone" type="tel" maxLength={60} autoComplete="tel" className={field} placeholder="+242 ..." />
      </label>
      <label className={`mt-5 ${label}`}>
        Message
        <textarea name="message" required rows={5} maxLength={5000} className={field} placeholder={placeholder} />
      </label>

      <input type="hidden" name="jeton" value={jeton} />
      {/* Champ piège : invisible pour les humains, rempli par les robots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="gradient-brand group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-brand/25 transition hover:shadow-xl hover:shadow-brand/35 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Envoi en cours…" : submitLabel}
        {!pending && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition group-hover:translate-x-1">
            <path d="m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13" />
          </svg>
        )}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Vos informations ne servent qu&apos;à répondre à votre demande. En savoir plus : <Link href="/confidentialite" className="font-semibold underline underline-offset-2 hover:text-brand">politique de confidentialité</Link>.
      </p>

      <p
        role="status"
        aria-live="polite"
        className={`text-sm font-medium empty:hidden ${state.status === "ok" ? "mt-5 rounded-2xl bg-brand/10 px-4 py-3 text-brand-dark" : "mt-4 text-red-600"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
