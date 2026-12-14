import Image from "next/image";
import Link from "next/link";

// Gabarit des pages d'accès à l'admin (connexion, mot de passe oublié, réinitialisation) :
// panneau de marque à gauche sur grand écran, formulaire à droite.
export default function AuthShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-1 bg-white">
      {/* ---------- Panneau de marque ---------- */}
      <aside className="relative isolate hidden w-[46%] max-w-2xl flex-col justify-between overflow-hidden bg-ink p-12 text-white lg:flex">
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-br from-ink via-ink to-brand-dark/70" />
        {/* Grille fine estompée vers le bas, rappel discret du code */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
        />
        <div aria-hidden="true" className="absolute -bottom-40 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-brand-light/15 blur-3xl" />
        <p aria-hidden="true" className="pointer-events-none absolute -right-6 top-1/2 -z-10 -translate-y-1/2 select-none font-mono text-[16rem] font-bold leading-none text-white/[0.03]">
          {"</>"}
        </p>

        <Image src="/img/logo-white.png" alt="WomanCode" width={375} height={260} sizes="120px" className="h-16 w-auto self-start" />

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">Espace d&apos;administration</p>
          <p className="mt-5 font-display text-4xl font-bold leading-tight">
            Elle code. Elle ose.{" "}
            <span className="bg-gradient-to-r from-brand-light to-[#c5eb8a] bg-clip-text text-transparent">Elle change le monde.</span>
          </p>
          <p className="mt-5 max-w-md leading-relaxed text-white/65">
            Gérez les demandes, les contenus et la vie du site WomanCode depuis un seul endroit.
          </p>
        </div>

        <ul className="space-y-3 text-sm text-white/70">
          {["Connexion chiffrée et sessions sécurisées", "Compte verrouillé après plusieurs échecs", "Chaque action est journalisée"].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand/30 text-brand-light">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              {t}
            </li>
          ))}
        </ul>
      </aside>

      {/* ---------- Formulaire ---------- */}
      <main className="flex flex-1 flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Image src="/img/logo.png" alt="WomanCode" width={180} height={125} sizes="90px" className="h-12 w-auto lg:invisible" />
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5m6 6-6-6 6-6" />
            </svg>
            Retour au site
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-muted">{intro}</p>
          {children}
        </div>

        <p className="text-center text-xs text-muted/80">
          © {new Date().getFullYear()} WomanCode · Accès réservé à l&apos;équipe
        </p>
      </main>
    </div>
  );
}
