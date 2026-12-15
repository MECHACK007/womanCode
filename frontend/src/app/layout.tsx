import type { Metadata, Viewport } from "next";
import { Poppins, Roboto } from "next/font/google";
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
    images: [{ url: "/img/partage.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.slogan}`, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = {
  themeColor: "#1f9d55",
  width: "device-width",
  initialScale: 1,
};

// Mise en page racine : uniquement le document et les polices.
// Le site public a sa propre mise en page dans (site)/layout.tsx ; l'administration aussi.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning : l'attribut data-loaded est posé par le script du Loader.
    <html lang="fr" className={`${poppins.variable} ${roboto.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
