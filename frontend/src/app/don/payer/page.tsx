import type { Metadata } from "next";
import Link from "next/link";
import DonCheckout from "@/components/DonCheckout";
import { AirtelLogo, MastercardLogo, MtnLogo, VisaLogo } from "@/components/PayLogos";

export const metadata: Metadata = {
  title: "Faire un don — Paiement",
  description: "Donnez à WomanCode par MTN Mobile Money, Airtel Money, carte bancaire ou virement.",
  alternates: { canonical: "/don/payer" },
};

export default function PayerPage() {
  return (
    <>
      <section className="relative -mt-20 overflow-hidden bg-ink px-4 pb-44 pt-36 text-white md:pt-44">
        <div aria-hidden="true" className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-light/25 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Link href="/don" className="text-sm font-semibold text-white/70 hover:text-white">← Retour à la page don</Link>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
            Donnez en quelques <span className="bg-gradient-to-r from-brand-light to-white bg-clip-text text-transparent">secondes.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
            Choisissez un montant, votre mode de paiement habituel, et nous nous occupons du reste.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MtnLogo className="h-12 w-auto" />
            <AirtelLogo className="h-12 w-auto" />
            <span className="flex items-center gap-3 rounded-xl bg-white px-4 py-2"><VisaLogo className="h-6 w-auto" /><MastercardLogo className="h-8 w-auto" /></span>
          </div>
        </div>
      </section>
      <section className="relative z-10 -mt-32 px-4 pb-24 md:pb-32">
        <div className="relative mx-auto max-w-6xl">
          <DonCheckout />
        </div>
      </section>
    </>
  );
}
