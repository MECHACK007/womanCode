import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui";
import { getProfil, slugify } from "@/lib/ambassadrices-profils";

type Props = { nom: string; roleFr?: string | null; image?: string | null; className?: string };

export default function AmbassadriceCard({ nom, roleFr, image, className = "" }: Props) {
  const p = getProfil(slugify(nom));
  const presidente = /pr[ée]sidente/i.test(p?.titre ?? roleFr ?? "");
  return (
    <Link
      href={`/ambassadrices/${slugify(nom)}`}
      aria-label={`${p?.nom ?? nom} : découvrir son histoire`}
      className={`reveal group relative block aspect-[3/4] overflow-hidden rounded-[2rem] bg-ink shadow-[0_24px_60px_-24px_rgba(18,38,27,0.55)] outline-none ring-brand/60 transition-transform duration-500 hover:-translate-y-1.5 focus-visible:ring-4 ${className}`}
    >
      {image && (
        <Image src={image} alt={`Portrait de ${p?.nom ?? nom}`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <span aria-hidden="true" className="gradient-brand absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
      {presidente && (
        <span className="gradient-brand absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-widest text-white shadow-lg">
          ★ À la tête du réseau
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
        <span className="min-w-0">
          <span className="block text-sm font-bold text-brand-light">{p?.titre ?? roleFr ?? "Ambassadrice WomanCode"}</span>
          <span className="mt-2 block font-display text-2xl font-extrabold leading-tight">{p?.nom ?? nom}</span>
          {p?.metier && <span className="mt-1.5 block text-sm leading-snug text-white/75">{p.metier.split(" · ")[0]}</span>}
        </span>
        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
          <Arrow />
        </span>
      </span>
    </Link>
  );
}
