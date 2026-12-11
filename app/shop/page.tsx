import type { Metadata } from "next";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import ShopContent from "@/components/ShopContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shop All Products — Tropico Nuts",
};

export default function ShopPage() {
  return (
    <>
      <Header active="shop" />
      <main>
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
          title="All Products"
          subtitle="25 bold flavours — roasted not fried, zero preservatives, resealable packs."
          meta={[
            { value: "25", label: "Products" },
            { value: "2", label: "Ranges" },
            { value: "0", label: "Preservatives" },
          ]}
        />
        <ShopContent />
      </main>
      <Footer />
    </>
  );
}
