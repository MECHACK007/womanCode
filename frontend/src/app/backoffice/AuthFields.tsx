"use client";

import { useState } from "react";

// Éléments de formulaire partagés par les pages d'accès à l'admin.

const ICONES = {
  email: "M4 6h16v12H4zm0 0 8 7 8-7",
  password: "M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11",
};

export function Champ({
  label,
  icone,
  type = "text",
  aside,
  ...props
}: {
  label: string;
  icone: keyof typeof ICONES;
  aside?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const [visible, setVisible] = useState(false);
  const estMotDePasse = type === "password";

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={props.id} className="text-sm font-medium">{label}</label>
        {aside}
      </div>
      <div className="relative mt-1.5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70">
          <path d={ICONES[icone]} />
        </svg>
        <input
          {...props}
          type={estMotDePasse && visible ? "text" : type}
          className={`w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 text-[15px] outline-none transition placeholder:text-muted/50 focus:border-brand focus:ring-4 focus:ring-brand/15 ${estMotDePasse ? "pr-12" : "pr-4"}`}
        />
        {estMotDePasse && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            aria-pressed={visible}
            className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-slate-100 hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {visible ? (
                <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A9.8 9.8 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.1 3.9M6.6 6.6A17 17 0 0 0 2.5 12S6 19 12 19a9.7 9.7 0 0 0 5.4-1.6" />
              ) : (
                <>
                  <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7" />
                  <circle cx="12" cy="12" r="2.5" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export function Alerte({ type, children }: { type: "ok" | "error"; children: React.ReactNode }) {
  return (
    <p
      role={type === "error" ? "alert" : "status"}
      className={`flex gap-2.5 rounded-xl px-4 py-3 text-sm ${type === "ok" ? "bg-brand/10 text-brand-dark" : "bg-red-50 text-red-700"}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-px shrink-0">
        {type === "ok" ? <path d="m5 12 5 5L20 7" /> : <path d="M12 8v5m0 3.5v.01M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0" />}
      </svg>
      <span>{children}</span>
    </p>
  );
}

export function BoutonEnvoi({ pending, children, enCours }: { pending: boolean; children: React.ReactNode; enCours: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="gradient-brand flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white shadow-lg shadow-brand/25 transition hover:shadow-xl hover:shadow-brand/35 disabled:cursor-wait disabled:opacity-70"
    >
      {pending && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="animate-spin">
          <path d="M21 12a9 9 0 1 1-6.2-8.6" strokeLinecap="round" />
        </svg>
      )}
      {pending ? enCours : children}
    </button>
  );
}
