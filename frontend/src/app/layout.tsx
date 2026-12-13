import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Poppins, Roboto } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import NavTracker from "@/components/NavTracker";
import ScrollButtons from "@/components/ScrollButtons";
import { site } from "@/lib/site";
import "./globals.css";

// Polices auto-hébergées par Next.js : pas de requête vers Google, affichage immédiat.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.slogan}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} | ${site.slogan}`,
    description: site.description,
    url: site.url,
    images: [{ url: "/img/hero.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.slogan}`, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  themeColor: "#1f9d55",
  width: "device-width",
  initialScale: 1,
};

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning : l'attribut data-loaded est posé par le script du Loader.
    <html lang="fr" className={`${poppins.variable} ${roboto.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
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
        <Suspense fallback={null}>
          <NavTracker />
        </Suspense>
        <script
          type="application/ld+json"
          // Contenu 100 % statique contrôlé par nous, aucune donnée utilisateur (pas de risque XSS).
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
