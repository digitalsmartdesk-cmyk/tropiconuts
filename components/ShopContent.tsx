"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { healthyProducts, roastedProducts, type Product } from "@/lib/products";

type RangeFilter = "all" | "healthy" | "roasted";
type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const sortProducts = (list: Product[], sort: SortKey) => {
  const copy = [...list];
  if (sort === "price-asc") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (sort === "newest") return copy.sort((a, b) => b.id - a.id);
  return copy;
};

export default function ShopContent() {
  const [range, setRange] = useState<RangeFilter>("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const healthy = useMemo(() => sortProducts(healthyProducts(), sort), [sort]);
  const roasted = useMemo(() => sortProducts(roastedProducts(), sort), [sort]);

  const showHealthy = range === "all" || range === "healthy";
  const showRoasted = range === "all" || range === "roasted";

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-rule bg-cream-warm sm:top-[70px] md:top-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-stretch gap-3 px-[18px] py-3.5 sm:px-7 md:flex-row md:items-center md:justify-between md:gap-5 md:px-10">
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { key: "all" as const, label: "All Products (24)" },
              { key: "healthy" as const, label: "Healthy Snacking (16)" },
              { key: "roasted" as const, label: "Roasted Range (8)" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setRange(tab.key)}
                className={`whitespace-nowrap rounded-[20px] border-2 px-5 py-2.5 font-body text-[13px] font-extrabold transition-all ${
                  range === tab.key
                    ? "border-green bg-green text-white"
                    : "border-transparent text-ink-soft hover:border-green hover:text-green"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-[10px] border-[1.5px] border-rule-strong bg-cream px-3.5 py-2.5 font-body text-[13px] font-bold text-ink outline-none"
          >
            <option value="featured">Sort: Bestselling</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <section className="bg-cream py-9 pb-18 sm:py-10 md:py-10">
        <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
          {showHealthy && (
            <div className="mb-11 sm:mb-13">
              <div className="mb-5 flex flex-wrap items-center gap-3 border-b-2 border-rule pb-4 sm:mb-6">
                <h2 className="font-heading text-xl font-bold uppercase tracking-[.04em] sm:text-[28px]">
                  Healthy Snacking
                </h2>
                <span className="rounded-full bg-green px-3 py-1 font-body text-[10px] font-extrabold uppercase tracking-[.16em] text-white">
                  16 Products
                </span>
                <span className="hidden font-body text-[13px] font-semibold text-ink-soft sm:ml-auto sm:block">
                  Trail mixes packed with nuts, seeds &amp; dried fruits
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4.5 md:grid-cols-4 md:gap-5.5">
                {healthy.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {showRoasted && (
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3 border-b-2 border-rule pb-4 sm:mb-6">
                <h2 className="font-heading text-xl font-bold uppercase tracking-[.04em] sm:text-[28px]">
                  Roasted Range
                </h2>
                <span className="rounded-full bg-brown px-3 py-1 font-body text-[10px] font-extrabold uppercase tracking-[.16em] text-white">
                  8 Products
                </span>
                <span className="hidden font-body text-[13px] font-semibold text-ink-soft sm:ml-auto sm:block">
                  Single nuts roasted to bold perfection
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4.5 md:grid-cols-4 md:gap-5.5">
                {roasted.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
