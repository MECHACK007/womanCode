import type { Metadata } from "next";

// Espace d'administration : jamais indexé, jamais suivi par les moteurs.
export const metadata: Metadata = {
  title: { default: "Administration", template: "%s · Administration WomanCode" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function BackofficeLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-1 flex-col bg-slate-50">{children}</div>;
}
