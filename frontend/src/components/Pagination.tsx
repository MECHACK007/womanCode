import Link from "next/link";
import { Arrow } from "@/components/ui";

// Numéros de pages avec « … » quand il y en a beaucoup.
function visibles(courante: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, total - 1, total, courante - 1, courante, courante + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

// Pagination par liens (?page=N) : fonctionne sans JavaScript, bonne pour le référencement.
export default function Pagination({ courante, total, base, anchor = "" }: { courante: number; total: number; base: string; anchor?: string }) {
  if (total <= 1) return null;
  const href = (p: number) => `${base}${p === 1 ? "" : `?page=${p}`}${anchor}`;
  return (
    <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {courante > 1 ? (
        <Link href={href(courante - 1)} className="inline-flex items-center gap-2 rounded-full bg-soft px-5 py-3 font-semibold text-brand-dark transition hover:bg-brand/10">
          <Arrow left /> Précédent
        </Link>
      ) : (
        <span aria-disabled="true" className="inline-flex items-center gap-2 rounded-full bg-soft px-5 py-3 font-semibold text-muted/50"><Arrow left /> Précédent</span>
      )}
      <ul className="flex items-center gap-1.5">
        {visibles(courante, total).map((n, k) => (
          <li key={`${n}-${k}`}>
            {n === "…" ? (
              <span className="px-2 text-muted" aria-hidden="true">…</span>
            ) : (
              <Link
                href={href(n)}
                aria-label={`Page ${n}`}
                aria-current={n === courante ? "page" : undefined}
                className={`grid h-11 w-11 place-items-center rounded-full font-semibold transition ${n === courante ? "gradient-brand text-white shadow-lg shadow-brand/30" : "bg-soft text-ink hover:bg-brand/10"}`}
              >
                {n}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {courante < total ? (
        <Link href={href(courante + 1)} className="gradient-brand inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-white shadow-lg shadow-brand/30 transition hover:opacity-90">
          Suivant <Arrow />
        </Link>
      ) : (
        <span aria-disabled="true" className="inline-flex items-center gap-2 rounded-full bg-soft px-5 py-3 font-semibold text-muted/50">Suivant <Arrow /></span>
      )}
    </nav>
  );
}
