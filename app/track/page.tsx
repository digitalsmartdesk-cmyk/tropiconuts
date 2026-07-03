import type { Metadata } from "next";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import OrderTrackingContent from "@/components/OrderTrackingContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Track Your Order — Tropico Nuts",
};

export default function OrderTrackingPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: "Track Order" }]}
          title="Track your order."
          subtitle="Enter your order number and email to see exactly where your pack is right now."
        />
        <OrderTrackingContent />
      </main>
      <Footer />
    </>
  );
}
