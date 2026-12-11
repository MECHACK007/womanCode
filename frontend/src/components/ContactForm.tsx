"use client";

import { useActionState } from "react";
import { sendContact, type ContactState, type DemandeType } from "@/app/actions";

const initial: ContactState = { status: "idle", message: "" };

const field =
  "mt-1.5 w-full rounded-xl border-0 bg-soft px-4 py-3 text-ink ring-1 ring-black/10 placeholder:text-muted/60 focus:ring-2 focus:ring-brand";

type Props = {
  /** Type de demande enregistré côté admin (contact, partenaire, don…). */
  type?: DemandeType;
  placeholder?: string;
  submitLabel?: string;
};

export default function ContactForm({
  type = "contact",
  placeholder = "Comment pouvons-nous vous aider ?",
  submitLabel = "Envoyer le message",
}: Props) {
  const [state, action, pending] = useActionState(sendContact, initial);

  return (
    <form action={action} className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 md:p-8">
      <input type="hidden" name="type" value={type} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Nom complet
          <input name="nom" required maxLength={190} autoComplete="name" className={field} placeholder="Votre nom" />
        </label>
        <label className="block text-sm font-medium text-ink">
          E-mail
          <input name="email" type="email" required maxLength={190} autoComplete="email" className={field} placeholder="vous@exemple.com" />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-ink">
        Téléphone <span className="text-muted">(facultatif)</span>
        <input name="telephone" type="tel" maxLength={60} autoComplete="tel" className={field} placeholder="+242 ..." />
      </label>
      <label className="mt-5 block text-sm font-medium text-ink">
        Message
        <textarea name="message" required rows={5} maxLength={5000} className={field} placeholder={placeholder} />
      </label>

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
        className="gradient-brand mt-6 inline-flex items-center justify-center rounded-full px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Envoi en cours…" : submitLabel}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={`mt-4 text-sm font-medium ${state.status === "ok" ? "text-brand-dark" : "text-red-600"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
