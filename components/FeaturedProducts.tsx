import Link from "next/link";
import SectionHead from "./SectionHead";
import ProductCard from "./ProductCard";
import { featuredProducts } from "@/lib/products";

export default function FeaturedProducts() {
  const products = featuredProducts();

  return (
    <section className="bg-cream py-13 sm:py-17 md:py-24">
      <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <SectionHead
          eyebrow="Bestsellers"
          title="Our most-loved packs"
          body="Four favourites to get you started — from the trail mix that powers your day to the roasted cashew you won't stop reaching for."
        />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4.5 md:grid-cols-4 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-9 text-center sm:mt-11">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 rounded-[20px] border-2 border-green px-7 py-3.5 font-body text-sm font-extrabold text-green transition-all hover:bg-green hover:text-white"
          >
            View all 24 products →
          </Link>
        </div>
      </div>
    </section>
  );
}
