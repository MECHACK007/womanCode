import { Suspense } from "react";
import BandeauCookies from "@/components/BandeauCookies";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import NavTracker from "@/components/NavTracker";
import ScrollButtons from "@/components/ScrollButtons";
import { site } from "@/lib/site";

// Données structurées Schema.org : aide Google à comprendre l'organisation.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  url: site.url,
  logo: `${site.url}/img/logo.png`,
  description: site.description,
  email: site.contact.email,
  telephone: site.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.street,
    addressLocality: site.contact.city,
    addressCountry: "CG",
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Loader />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollButtons />
      {site.bandeauCookies && <BandeauCookies />}
      <Suspense fallback={null}>
        <NavTracker />
      </Suspense>
      <script
        type="application/ld+json"
        // Contenu 100 % statique contrôlé par nous, aucune donnée utilisateur (pas de risque XSS).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
