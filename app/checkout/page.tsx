import type { Metadata } from "next";
import CheckoutHeader from "@/components/CheckoutHeader";
import CheckoutSteps from "@/components/CheckoutSteps";
import CheckoutForm from "@/components/CheckoutForm";
import MiniFooter from "@/components/MiniFooter";

export const metadata: Metadata = {
  title: "Checkout — Tropico Nuts",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-warm">
      <CheckoutHeader />
      <div className="mx-auto w-full max-w-[1100px] flex-1 px-[16px] sm:px-7 md:px-10">
        <CheckoutSteps />
        <CheckoutForm />
      </div>
      <MiniFooter />
    </div>
  );
}
