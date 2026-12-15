// Affichage d'une note en étoiles (lecture seule). La note est aussi donnée en texte
// pour les lecteurs d'écran : l'information ne passe jamais par la seule couleur.

export const CHEMIN_ETOILE =
  "M12 2.6l2.85 5.95 6.53.8-4.8 4.52 1.22 6.48L12 17.2l-5.8 3.15 1.22-6.48-4.8-4.52 6.53-.8L12 2.6z";

export default function Etoiles({
  note, taille = 18, className = "", vide = "text-black/15",
}: {
  note: number;
  taille?: number;
  className?: string;
  /** Couleur des étoiles éteintes (plus claire sur fond sombre). */
  vide?: string;
}) {
  const n = Math.max(0, Math.min(5, Math.round(note)));
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} role="img" aria-label={`Note : ${note.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={taille} height={taille} viewBox="0 0 24 24" aria-hidden="true"
          className={i <= n ? "text-amber-400 drop-shadow-[0_1px_2px_rgba(245,165,36,0.35)]" : vide}>
          <path d={CHEMIN_ETOILE} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
