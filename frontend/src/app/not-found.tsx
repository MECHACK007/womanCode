import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

// Page 404 globale. La mise en page racine n'a plus d'en-tête ni de pied de page
// (ils sont dans (site)/layout.tsx), on les remet donc ici.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenu" className="flex flex-1 items-center justify-center px-4 py-32 text-center">
        <div>
          <p className="font-display text-7xl font-extrabold text-brand">404</p>
          <h1 className="mt-4 text-2xl font-bold">Page introuvable</h1>
          <p className="mt-2 text-muted">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
          <Link href="/" className="gradient-brand mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30">
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
