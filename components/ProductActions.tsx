"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";

export default function ProductActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  return (
    <>
      <div className="mb-4.5 grid grid-cols-[auto_1fr] items-center gap-3">
        <div className="flex items-center overflow-hidden rounded-[20px] border-[1.5px] border-rule-strong">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid h-11 w-10 place-items-center font-body text-lg font-bold text-ink transition-colors hover:bg-green-tint"
          >
            −
          </button>
          <span className="w-10 text-center font-heading text-lg font-semibold">{qty}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="grid h-11 w-10 place-items-center font-body text-lg font-bold text-ink transition-colors hover:bg-green-tint"
          >
            +
          </button>
        </div>
        <button
          onClick={() =>
            addItem({ slug: product.slug, name: product.name, price: product.price, image: product.image }, qty)
          }
          className="flex items-center justify-center gap-2.5 rounded-[20px] bg-green px-5.5 py-3.5 font-body text-sm font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep"
        >
          Add to Cart →
        </button>
      </div>
      <Link
        href="/checkout"
        onClick={() =>
          addItem({ slug: product.slug, name: product.name, price: product.price, image: product.image }, qty)
        }
        className="mb-5 flex w-full items-center justify-center gap-2.5 rounded-[20px] bg-brown px-5.5 py-3.5 font-body text-sm font-extrabold text-cream transition-colors hover:bg-brown-mid"
      >
        Buy Now
      </Link>
    </>
  );
}
