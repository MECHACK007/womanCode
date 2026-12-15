"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useJeton } from "@/lib/useJeton";
import { sendDonation, type ContactState, type ModePaiement } from "@/app/actions";
import { AirtelLogo, MastercardLogo, MtnLogo, VisaLogo } from "@/components/PayLogos";
import { Icon } from "@/components/ui";

const initial: ContactState = { status: "idle", message: "" };
const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;
const field =
  "mt-1.5 w-full rounded-xl border-0 bg-soft px-4 py-3 text-ink ring-1 ring-black/10 placeholder:text-muted/60 focus:ring-2 focus:ring-brand";

// Contrôles de saisie de l'aperçu de carte (rien de tout cela n'est envoyé : voir l'encart de l'étape 2).
const luhn = (n: string) => {
  let somme = 0;
  [...n].reverse().forEach((c, i) => { let d = Number(c); if (i % 2) { d *= 2; if (d > 9) d -= 9; } somme += d; });
  return somme % 10 === 0;
};
const expirationValide = (v: string) => {
  const m = v.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!m) return false;
  const fin = new Date(2000 + Number(m[2]), Number(m[1]), 1); // 1er jour du mois suivant
  return fin > new Date();
};
const marque = (n: string): "visa" | "mastercard" | null =>
  /^4/.test(n) ? "visa" : /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n) ? "mastercard" : null;

type Mode = { id: ModePaiement; titre: string; sous: string; logo: React.ReactNode; accent: string };
const MOBILE: Mode[] = [
  { id: "mtn", titre: "MTN Mobile Money", sous: "Validation sur votre téléphone", logo: <MtnLogo className="h-9 w-auto" />, accent: "#FFCB05" },
  { id: "airtel", titre: "Airtel Money", sous: "Validation sur votre téléphone", logo: <AirtelLogo className="h-9 w-auto" />, accent: "#E40000" },
];
const CARTE: Mode[] = [
  {
    id: "carte", titre: "Carte bancaire", sous: "Visa · Mastercard · lien de paiement sécurisé par e-mail",
    logo: <span className="flex flex-col items-center gap-0.5"><VisaLogo className="h-3.5 w-auto" /><MastercardLogo className="h-4 w-auto" /></span>,
    accent: "#1f9d55",
  },
];
const AUTRES: Mode[] = [
  { id: "virement", titre: "Virement bancaire", sous: "Coordonnées envoyées par e-mail", logo: <Icon d="M3 10 12 4l9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18" size={26} />, accent: "#1f9d55" },
];
const ALL = [...MOBILE, ...CARTE, ...AUTRES];
const ETAPES = ["Mode de paiement", "Informations", "Confirmation"];

export default function DonCheckout() {
  const [state, action, pending] = useActionState(sendDonation, initial);
  const jeton = useJeton(state);
  const [step, setStep] = useState(0);
  const [libre, setLibre] = useState("");
  const [banque, setBanque] = useState("");
  const [cNum, setCNum] = useState("");
  const [cExp, setCExp] = useState("");
  const [cCvc, setCCvc] = useState("");
  const [flip, setFlip] = useState(false);
  const [mode, setMode] = useState<ModePaiement>("mtn");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [numero, setNumero] = useState("");
  const [note, setNote] = useState("");
  const [erreur, setErreur] = useState("");

  const total = Math.round(Number(libre)) || 0;
  const mobile = mode === "mtn" || mode === "airtel";
  const current = ALL.find((m) => m.id === mode)!;
  const done = state.status === "ok";

  function next() {
    setErreur("");
    if (step === 0) {
      if (total < 500) return setErreur("Le montant minimum est de 500 FCFA.");
    } else if (step === 1) {
      if (!nom.trim()) return setErreur("Indiquez votre nom.");
      if (!/^\S+@\S+\.\S+$/.test(email)) return setErreur("Indiquez une adresse e-mail valide.");
      if (mode === "carte") {
        const n = cNum.replace(/\D/g, "");
        if (n && !(n.length >= 13 && luhn(n))) return setErreur("Numéro de carte invalide.");
        if (cExp && !expirationValide(cExp)) return setErreur("Date d'expiration invalide ou dépassée (MM/AA).");
        if (cCvc && cCvc.length < 3) return setErreur("Code de sécurité (CVC) incomplet.");
      }
      if (mobile && numero.replace(/\D/g, "").length < 8) return setErreur("Indiquez le numéro Mobile Money à utiliser.");
    }
    setStep((s) => Math.min(2, s + 1));
  }

  function reset() {
    window.location.reload();
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md overflow-hidden rounded-[2.5rem] bg-white p-8 text-center shadow-2xl ring-1 ring-black/5">
        <Illustration />
        <h2 className="mt-4 text-2xl font-extrabold text-ink">Merci, {nom.split(" ")[0]} !</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Votre intention de don de <strong className="text-ink">{fcfa(total)}</strong> par {current.titre} est enregistrée. {mode === "carte" ? "Notre équipe vous envoie très vite, par e-mail, un lien de paiement sécurisé pour finaliser votre don." : "Notre équipe vous contacte très vite pour finaliser le paiement."}
        </p>
        <div className="mt-7 space-y-3">
          <Link href="/impact" className="gradient-brand block rounded-full px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 hover:opacity-90">
            Voir l&apos;impact de votre don
          </Link>
          <Link href="/" className="block rounded-full bg-soft px-6 py-3.5 font-semibold text-brand-dark hover:bg-brand/10">Retour à l&apos;accueil</Link>
          <button type="button" onClick={reset} className="text-sm font-semibold text-muted hover:text-ink">Faire un autre don</button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={(e) => { if (step !== 2) { e.preventDefault(); next(); } }}
      className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5"
    >
      <input type="hidden" name="montant" value={total} />
      <input type="hidden" name="mode" value={mode} />
      <input type="hidden" name="nom" value={nom} />
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="telephone" value={tel} />
      <input type="hidden" name="numero" value={mobile ? numero : ""} />
      <input type="hidden" name="note" value={[mode === "virement" && banque ? `Banque du donateur : ${banque}` : "", note].filter(Boolean).join(" — ")} />
      <input type="hidden" name="jeton" value={jeton} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {/* ---------- Parcours ---------- */}
      <div className="rounded-[2.5rem] bg-white p-6 shadow-2xl ring-1 ring-black/5 md:p-8 lg:col-span-3">
        {/* Stepper */}
        <ol className="mb-8 flex items-center">
          {ETAPES.map((e, i) => (
            <li key={e} className="flex flex-1 items-center last:flex-none">
              <span className="flex items-center gap-2">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition ${i <= step ? "gradient-brand text-white shadow-md shadow-brand/30" : "bg-soft text-muted"}`}>
                  {i < step ? <Icon d="m5 12 5 5L20 7" size={14} /> : i + 1}
                </span>
                <span className={`hidden text-sm font-semibold sm:block ${i === step ? "text-ink" : "text-muted"}`}>{e}</span>
              </span>
              {i < ETAPES.length - 1 && <span className={`mx-3 h-0.5 flex-1 rounded transition ${i < step ? "bg-brand" : "bg-black/10"}`} />}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div className="fade-up">
            <h2 className="text-2xl font-extrabold text-ink">Combien souhaitez-vous donner ?</h2>
            <label className="mt-5 flex items-center gap-3 rounded-2xl bg-soft px-5 py-4 ring-1 ring-black/10 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand">
              <span className="sr-only">Montant du don en FCFA</span>
              <input type="number" min={500} inputMode="numeric" value={libre} onChange={(e) => setLibre(e.target.value)} placeholder="0"
                className="w-full min-w-0 border-0 bg-transparent text-3xl font-extrabold text-ink placeholder:text-muted/40 focus:outline-none" />
              <span className="font-bold text-muted">FCFA</span>
            </label>
            <p className="mt-2 text-xs text-muted">Minimum 500 FCFA</p>

            <h3 className="mt-8 text-lg font-bold text-ink">Choisissez un mode de paiement</h3>
            <Group titre="Mobile Money" modes={MOBILE} mode={mode} onPick={setMode} />
            <Group titre="Carte bancaire" modes={CARTE} mode={mode} onPick={setMode} />
            <Group titre="Autres moyens" modes={AUTRES} mode={mode} onPick={setMode} />
          </div>
        )}

        {step === 1 && (
          <div className="fade-up">
            <h2 className="text-2xl font-extrabold text-ink">Vos informations</h2>
            <p className="mt-1 text-sm text-muted">Pour vous envoyer la confirmation de votre don.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-ink">{mode === "carte" ? "Nom complet du titulaire de la carte" : "Nom complet"}
                <input value={nom} onChange={(e) => setNom(e.target.value)} maxLength={190} autoComplete="name" className={field} placeholder="Votre nom" />
              </label>
              <label className="block text-sm font-medium text-ink">E-mail
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={190} autoComplete="email" className={field} placeholder="vous@exemple.com" />
              </label>
              <label className="block text-sm font-medium text-ink">Téléphone <span className="text-muted">(facultatif)</span>
                <input type="tel" value={tel} onChange={(e) => setTel(e.target.value)} maxLength={60} autoComplete="tel" className={field} placeholder="+242 ..." />
              </label>
              {mobile && (
                <label className="block text-sm font-medium text-ink">Numéro {mode === "mtn" ? "MTN MoMo" : "Airtel Money"}
                  <input type="tel" value={numero} onChange={(e) => setNumero(e.target.value)} maxLength={30} inputMode="tel" className={field} placeholder={mode === "mtn" ? "06 …" : "05 …"} />
                </label>
              )}
            </div>
            {mode === "carte" && (
              <div className="mt-6 rounded-2xl bg-soft p-5 ring-1 ring-black/5">
                <p className="font-semibold text-ink">Votre carte bancaire <span className="font-normal text-muted">(facultatif)</span></p>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <label className="col-span-2 block text-sm font-medium text-ink">Numéro de carte
                    <input value={cNum} onChange={(e) => setCNum(e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim())} onFocus={() => setFlip(false)} inputMode="numeric" autoComplete="off" className={field + " bg-white font-mono tracking-widest"} placeholder="1234 5678 9012 3456" />
                  </label>
                  <label className="block text-sm font-medium text-ink">Expiration
                    <input value={cExp} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCExp(d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d); }} onFocus={() => setFlip(false)} inputMode="numeric" autoComplete="off" className={field + " bg-white"} placeholder="MM/AA" />
                  </label>
                  <label className="block text-sm font-medium text-ink">CVC
                    <input value={cCvc} onChange={(e) => setCCvc(e.target.value.replace(/\D/g, "").slice(0, 4))} onFocus={() => setFlip(true)} onBlur={() => setFlip(false)} inputMode="numeric" autoComplete="off" className={field + " bg-white"} placeholder="123" />
                  </label>
                </div>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted">
                  <Icon d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" size={16} />
                  <span>
                    <strong className="text-ink">Aperçu uniquement :</strong> pour l&apos;instant, ces champs animent la carte à droite. Rien n&apos;est envoyé, enregistré ni débité, vous pouvez les laisser vides.
                    Après votre demande, l&apos;équipe vous envoie par e-mail un lien de paiement sécurisé.
                  </span>
                </p>
              </div>
            )}
            {mode === "virement" && (
              <div className="mt-6 rounded-2xl bg-soft p-5 ring-1 ring-black/5">
                <label className="block text-sm font-medium text-ink">Votre banque <span className="text-muted">(facultatif)</span>
                  <input value={banque} onChange={(e) => setBanque(e.target.value)} maxLength={120} className={field + " bg-white"} placeholder="Ex. : nom de votre banque" />
                </label>
                <p className="mt-3 text-xs leading-relaxed text-muted">Nous vous envoyons par e-mail les coordonnées bancaires de WomanCode et la référence à indiquer.</p>
              </div>
            )}
            <label className="mt-5 block text-sm font-medium text-ink">Un mot pour l&apos;équipe <span className="text-muted">(facultatif)</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={1000} className={field} placeholder="Ex. : je souhaite que mon don serve à…" />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="fade-up">
            <h2 className="text-2xl font-extrabold text-ink">Confirmez votre don</h2>
            <p className="mt-1 text-sm text-muted">Vérifiez les informations avant de valider.</p>
            <dl className="mt-6 divide-y divide-black/5 rounded-2xl bg-soft px-5 text-sm">
              <Row k="Montant" v={fcfa(total)} strong />
              <Row k="Mode de paiement" v={current.titre} />
              {mobile && <Row k="Numéro" v={numero} />}
              <Row k="Nom" v={nom} />
              <Row k="E-mail" v={email} />
              {tel && <Row k="Téléphone" v={tel} />}
            </dl>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Icon d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" size={16} />
              Aucun montant n&apos;est prélevé maintenant : {mode === "carte" ? "l'équipe WomanCode vous envoie par e-mail un lien de paiement sécurisé pour finaliser votre don par carte." : "l'équipe WomanCode vous recontacte pour finaliser le paiement en toute sécurité."}
            </p>
            <p className="mt-2 pl-6 text-xs leading-relaxed text-muted">
              Vos informations ne servent qu&apos;à finaliser votre don. En savoir plus : <Link href="/confidentialite" className="font-semibold underline underline-offset-2 hover:text-brand">politique de confidentialité</Link>.
            </p>
          </div>
        )}

        <p role="alert" className="mt-4 min-h-5 text-sm font-medium text-red-600">{erreur || (state.status === "error" ? state.message : "")}</p>

        <div className="mt-4 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={() => { setErreur(""); setStep(step - 1); }} className="rounded-full bg-soft px-6 py-3.5 font-semibold text-brand-dark hover:bg-brand/10">Retour</button>
          )}
          {/* `key` : sans elle, React réutilise le même <button> et le clic sur « Continuer » devient un envoi du formulaire. */}
          {step < 2 ? (
            <button key="continuer" type="button" onClick={next} className="gradient-brand flex-1 rounded-full px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:opacity-90">
              Continuer
            </button>
          ) : (
            <button key="valider" type="submit" disabled={pending} className="gradient-brand flex-1 rounded-full px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:opacity-90 disabled:opacity-60">
              {pending ? "Envoi en cours…" : `Confirmer mon don de ${fcfa(total)}`}
            </button>
          )}
        </div>
      </div>

      {/* ---------- Aperçu ---------- */}
      <aside className="lg:col-span-2">
        <div className="space-y-5 lg:sticky lg:top-28">
            {mode === "carte" ? (
            <CarteDon nom={nom} montant={total} numero={cNum} exp={cExp} cvc={cCvc} flip={flip} onFlip={() => setFlip((f) => !f)} />
          ) : (
          <div className="relative overflow-hidden rounded-3xl p-6 text-white shadow-2xl" style={{ background: "linear-gradient(135deg,#12261b,#167a42)" }}>
              <div aria-hidden="true" className="absolute -right-8 -top-8 h-40 w-40 rounded-full opacity-30" style={{ background: current.accent }} />
              <p className="relative text-xs font-semibold uppercase tracking-widest text-white/60">Mode choisi</p>
              <div className="relative mt-3 flex items-center gap-4">
                <span className="grid h-14 w-[4.5rem] place-items-center rounded-xl bg-white text-brand-dark">{current.logo}</span>
                <span className="font-semibold">{current.titre}</span>
              </div>
            </div>
          )}
          <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5">
            <h3 className="font-bold text-ink">Récapitulatif</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Don</dt><dd className="font-semibold text-ink">{total ? fcfa(total) : "—"}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Mode</dt><dd className="font-semibold text-ink">{current.titre}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Frais</dt><dd className="font-semibold text-ink">Selon l&apos;opérateur</dd></div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-black/10 pt-4">
              <span className="font-semibold text-ink">Total</span>
              <span className="text-2xl font-extrabold text-brand-dark">{total ? fcfa(total) : "—"}</span>
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}

// Carte d'illustration, vivante : elle reprend en direct ce qui est saisi, s'incline avec la souris et se retourne au toucher
// (ou quand on passe au champ CVC). Ces valeurs restent dans le navigateur : elles ne sont jamais transmises.
function CarteDon({ nom, montant, numero, exp, cvc, flip, onFlip }: { nom: string; montant: number; numero: string; exp: string; cvc: string; flip: boolean; onFlip: () => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const chiffres = numero.replace(/\D/g, "");
  const affiche = chiffres.padEnd(16, "•").replace(/(.{4})/g, "$1 ").trim();
  const reseau = marque(chiffres);

  function bouger(e: React.MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 14, y: -((e.clientY - r.top) / r.height - 0.5) * 14 });
  }

  return (
    <div className="[perspective:1000px]" onMouseMove={bouger} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="transition-transform duration-200 ease-out" style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}>
        <button type="button" onClick={onFlip} aria-label="Retourner la carte"
          className={`relative block aspect-[1.586] w-full transition-transform duration-700 [transform-style:preserve-3d] ${flip ? "[transform:rotateY(180deg)]" : ""}`}>
          {/* Recto */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-[#1d4a33] to-brand p-6 text-left text-white shadow-2xl [backface-visibility:hidden]">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
            <div aria-hidden="true" className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-brand-light/15 blur-2xl" />
            <div className="relative flex items-start justify-between">
              <span className="h-9 w-12 rounded-md bg-gradient-to-br from-amber-200 to-amber-500" />
              <span className="text-sm font-semibold tracking-wide text-white/80">WomanCode</span>
            </div>
            <p className="relative mt-8 font-mono text-xl tracking-[0.15em] sm:text-2xl">{affiche}</p>
            <div className="relative mt-6 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-white/60">Titulaire</p>
                <p className="max-w-[9rem] truncate font-medium uppercase">{nom.trim() || "Votre nom"}</p>
              </div>
              <div className="shrink-0">
                <p className="text-[10px] uppercase tracking-widest text-white/60">Expire</p>
                <p className="font-medium">{exp || "MM/AA"}</p>
              </div>
              <div className="shrink-0">
                <p className="text-[10px] uppercase tracking-widest text-white/60">Don</p>
                <p className="font-bold text-brand-light">{montant > 0 ? fcfa(montant) : "—"}</p>
              </div>
              <span className="shrink-0 rounded-md bg-white px-2 py-1">
                {reseau === "visa" ? <VisaLogo className="h-6 w-auto" /> : <MastercardLogo className="h-6 w-auto" />}
              </span>
            </div>
          </div>
          {/* Verso */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark to-ink text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="mt-8 h-11 bg-black/70" />
            <div className="mx-6 mt-6 rounded bg-white px-3 py-2 text-right font-mono text-ink">{cvc ? cvc : "CVC"}</div>
            <p className="mx-6 mt-4 text-left text-[11px] leading-relaxed text-white/70">Aperçu uniquement : rien n&apos;est transmis ni enregistré.</p>
          </div>
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-muted">Touchez la carte pour la retourner</p>
    </div>
  );
}

function Group({ titre, modes, mode, onPick }: { titre: string; modes: Mode[]; mode: ModePaiement; onPick: (m: ModePaiement) => void }) {
  return (
    <div className="mt-5">
      <p className="mb-2 text-sm font-semibold text-muted">{titre}</p>
      <div className="space-y-2.5">
        {modes.map((m) => {
          const on = mode === m.id;
          return (
            <button key={m.id} type="button" role="radio" aria-checked={on} onClick={() => onPick(m.id)}
              className={`flex w-full items-center gap-4 rounded-2xl p-3.5 text-left ring-1 transition ${on ? "bg-brand/5 ring-2 ring-brand" : "bg-soft ring-black/5 hover:bg-white hover:ring-brand/40"}`}>
              <span className="grid h-12 w-16 shrink-0 place-items-center rounded-xl bg-white text-brand-dark ring-1 ring-black/5">{m.logo}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{m.titre}</span>
                <span className="block text-xs text-muted">{m.sous}</span>
              </span>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ring-2 transition ${on ? "ring-brand" : "ring-black/15"}`}>
                <span className={`h-3 w-3 rounded-full bg-brand transition ${on ? "scale-100" : "scale-0"}`} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Row({ k, v, strong = false }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <dt className="text-muted">{k}</dt>
      <dd className={`text-right ${strong ? "text-lg font-extrabold text-brand-dark" : "font-semibold text-ink"}`}>{v}</dd>
    </div>
  );
}

function Illustration() {
  return (
    <svg viewBox="0 0 240 200" className="mx-auto h-48 w-auto" role="img" aria-label="Don réussi">
      <circle cx="120" cy="100" r="82" fill="#e3f4ea" />
      <g className="float-slow">
        <rect x="64" y="66" width="112" height="86" rx="18" fill="#1f9d55" />
        <rect x="64" y="66" width="112" height="22" rx="11" fill="#167a42" />
        <rect x="146" y="98" width="40" height="28" rx="12" fill="#7cc243" />
        <circle cx="166" cy="112" r="5" fill="#fff" />
        <circle cx="100" cy="112" r="5" fill="#12261b" />
        <circle cx="128" cy="112" r="5" fill="#12261b" />
        <path d="M104 126q10 9 20 0" stroke="#12261b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="80" y="150" width="14" height="16" rx="6" fill="#167a42" />
        <rect x="146" y="150" width="14" height="16" rx="6" fill="#167a42" />
      </g>
      <g fill="#f5b800" stroke="#d99a00" strokeWidth="3">
        <circle cx="186" cy="52" r="15" /><circle cx="52" cy="84" r="11" />
      </g>
      <path d="M120 50c-6-9-20-3-14 7 3 5 14 12 14 12s11-7 14-12c6-10-8-16-14-7Z" fill="#e5484d" />
      <g stroke="#7cc243" strokeWidth="4" strokeLinecap="round"><path d="M40 40l8 8M200 120l9 5M30 130l9-4" /></g>
    </svg>
  );
}
