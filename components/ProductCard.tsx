"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

const TAG_STYLES: Record<NonNullable<Product["tag"]>, string> = {
  Bestseller: "bg-green",
  New: "bg-gold",
  Spicy: "bg-spicy",
  Chatpata: "bg-spicy",
  Kids: "bg-kids",
  Diet: "bg-diet",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-rule bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(30,22,16,0.2)]">
      <div className="relative aspect-square overflow-hidden bg-cream-warm">
        {product.tag && (
          <span
            className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 font-body text-[10px] font-extrabold uppercase tracking-[.12em] text-white ${TAG_STYLES[product.tag]}`}
          >
            {product.tag}
          </span>
        )}
        <button
          aria-label="Save"
          aria-pressed={saved}
          onClick={() => setSaved((s) => !s)}
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-tan"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
          </svg>
        </button>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4.5 pb-5">
        <div className="font-body text-[10px] font-extrabold uppercase tracking-[.2em] text-green">
          {product.rangeLabel} · {product.category}
        </div>
        <h3 className="font-heading text-[19px] font-semibold leading-[1.15] tracking-[.02em]">
          {product.name}
        </h3>
        <p className="flex-1 font-body text-xs font-medium leading-[1.5] text-ink-soft">
          {product.description}
        </p>
        <div className="mt-0.5 flex items-center gap-1 font-body text-xs text-gold">
          {"★".repeat(product.rating)}
          {"☆".repeat(5 - product.rating)}
          <span className="ml-1 text-[11px] text-ink-soft">({product.reviews})</span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-rule pt-3.5">
          <div>
            <span className="font-heading text-[22px] font-semibold text-brown">₹{product.price}</span>
            <span className="ml-1.5 text-xs text-ink-soft line-through">₹{product.mrp}</span>
          </div>
          <button
            onClick={() =>
              addItem({ slug: product.slug, name: product.name, price: product.price, image: product.image })
            }
            className="inline-flex items-center gap-1.5 rounded-2xl bg-green px-3.5 py-2.5 font-body text-xs font-extrabold text-white transition-colors hover:bg-green-deep"
          >
            Add +
          </button>
        </div>
      </div>
    </article>
  );
}
