import Link from "next/link";
import { pages, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">{site.tagline}</p>
        </div>
        <nav aria-label="Pied de page">
          <p className="font-display font-semibold">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {pages.map((p) => (
              <li key={p.path}>
                <Link href={p.path} className="hover:text-brand-light">{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>{site.contact.city}, {site.contact.country}</li>
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-brand-light">{site.contact.email}</a></li>
            <li><a href={`tel:${site.contact.phone}`} className="hover:text-brand-light">{site.contact.phoneLabel}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
