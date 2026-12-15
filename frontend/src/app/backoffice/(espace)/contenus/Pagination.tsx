import Link from "next/link";
import { Icone } from "../ui";

export default function PaginationAdmin({ page, pages, lien }: { page: number; pages: number; lien: (p: number) => string }) {
  if (pages <= 1) return null;
  // Pages affichées : la première, la dernière et deux voisines de la page courante.
  const nums = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const fleche = "grid size-9 place-items-center rounded-lg border border-slate-200 bg-white text-ink shadow-sm transition hover:border-brand/40 hover:text-brand";
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between gap-4">
      <p className="text-sm text-muted">Page <span className="font-semibold text-ink">{page}</span> sur {pages}</p>
      <div className="flex items-center gap-1.5">
        {page > 1 ? <Link href={lien(page - 1)} className={fleche} aria-label="Page précédente"><Icone nom="retour" taille={15} /></Link> : <span className={`${fleche} pointer-events-none opacity-40`}><Icone nom="retour" taille={15} /></span>}
        {nums.map((n, i) => (
          <span key={n} className="flex items-center gap-1.5">
            {i > 0 && n - nums[i - 1] > 1 && <span className="px-1 text-muted">…</span>}
            <Link href={lien(n)} aria-current={n === page ? "page" : undefined}
              className={`grid h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-semibold transition ${n === page ? "gradient-brand text-white shadow-md shadow-brand/25" : "text-muted hover:bg-white hover:text-ink"}`}>
              {n}
            </Link>
          </span>
        ))}
        {page < pages ? <Link href={lien(page + 1)} className={fleche} aria-label="Page suivante"><Icone nom="fleche" taille={15} /></Link> : <span className={`${fleche} pointer-events-none opacity-40`}><Icone nom="fleche" taille={15} /></span>}
      </div>
    </nav>
  );
}
