import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import { getProductBySlug, products, relatedProducts, type Product } from "@/lib/products";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return { title: product ? `${product.name} — Tropico Nuts` : "Tropico Nuts" };
}

const TAG_BENEFIT: Partial<Record<NonNullable<Product["tag"]>, string>> = {
  Bestseller: "Fan Favourite",
  New: "Freshly Launched",
  Spicy: "Bold & Spicy",
  Chatpata: "Tangy & Spiced",
  Kids: "Kid Approved",
  Diet: "Low Calorie",
};

const BENEFIT_ICONS: Record<string, ReactNode> = {
  default: (
    <>
      <path d="M12 3c-3 4-3 7-3 10a3 3 0 1 0 6 0c0-3 0-6-3-10Z" />
    </>
  ),
  energy: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  protein: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  shield: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m6 6 12 12" />
    </>
  ),
};

const getIngredients = (description: string) => description.split(". ")[0].replace(/\.$/, "");

const getPullQuote = (product: Product) => {
  const sentences = product.description.split(". ").filter(Boolean);
  if (sentences[1]) return sentences[1].replace(/\.$/, "");
  return `Roasted not fried, zero preservatives, ${product.size} of clean snacking.`;
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const images = [product.image, ...relatedProducts(slug, 2).map((p) => p.image)];
  const related = relatedProducts(slug, 4);
  const benefits = [
    product.tag ? TAG_BENEFIT[product.tag] ?? "100% Whole Nuts" : "100% Whole Nuts",
    "Roasted Not Fried",
    "Rich in Protein",
    "No Preservatives",
  ];
  const benefitIcons = [BENEFIT_ICONS.energy, BENEFIT_ICONS.default, BENEFIT_ICONS.protein, BENEFIT_ICONS.shield];
  const ingredients = getIngredients(product.description);
  const pullQuote = getPullQuote(product);

  return (
    <>
      <Header active="shop" />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.rangeLabel, href: "/shop" },
          { label: product.name },
        ]}
      />

      <section className="py-8 pb-14 sm:py-10 sm:pb-16 md:py-11 md:pb-18">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-[18px] sm:px-7 md:grid-cols-[1.05fr_.95fr] md:gap-16 md:px-10">
          <ProductGallery name={product.name} images={images} />

          <div>
            <div className="mb-3.5 inline-flex items-center gap-1.5 rounded-full bg-green-tint px-3.5 py-1.5 font-body text-[11px] font-extrabold uppercase tracking-[.16em] text-green-deep">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 3c-3 4-3 7-3 10a3 3 0 1 0 6 0c0-3 0-6-3-10Z" />
              </svg>
              {product.rangeLabel} · {product.category}
            </div>
            <h1 className="mb-3 font-heading text-[26px] font-bold uppercase leading-[1.02] tracking-[.04em] sm:text-[34px] md:text-[44px]">
              {product.name}
            </h1>
            <div className="mb-3.5 font-body text-sm font-medium text-ink-soft">
              {ingredients} · {product.size} Resealable Pack
            </div>
            <div className="mb-4.5 flex items-center gap-3">
              <span className="text-base text-gold">
                {"★".repeat(product.rating)}
                {"☆".repeat(5 - product.rating)}
              </span>
              <span className="font-body text-[13px] font-bold text-green-deep underline underline-offset-2">
                {product.reviews} reviews
              </span>
            </div>
            <div className="mb-5.5 flex flex-wrap items-baseline gap-3.5 border-y border-rule py-5">
              <span className="font-heading text-[32px] font-bold text-brown sm:text-[38px]">
                ₹{product.price}
              </span>
              <span className="text-base text-ink-soft line-through">₹{product.mrp}</span>
              <span className="rounded-full bg-green-tint px-2.5 py-1 font-body text-xs font-extrabold tracking-[.08em] text-green-deep">
                Save ₹{product.mrp - product.price}
              </span>
              <span className="font-body text-[11px] font-semibold text-ink-soft">incl. all taxes</span>
            </div>
            <p className="mb-5.5 font-body text-[15px] font-medium leading-[1.7] text-ink-soft">
              {product.description}
            </p>

            <div className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {benefits.map((label, i) => (
                <div key={label} className="flex items-center gap-2.5 font-body text-xs font-bold text-ink-soft">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-green-tint text-green">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      {benefitIcons[i]}
                    </svg>
                  </div>
                  {label}
                </div>
              ))}
            </div>

            <ProductActions product={product} />

            <div className="flex flex-wrap gap-2.5">
              <div className="flex items-center gap-1.5 rounded-full border-[1.5px] border-rule px-3.5 py-2 font-body text-xs font-bold text-ink-soft">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-green">
                  <path d="M5 7h14l-2 13H7L5 7Z" />
                  <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
                Free delivery above ₹499
              </div>
              <div className="flex items-center gap-1.5 rounded-full border-[1.5px] border-rule px-3.5 py-2 font-body text-xs font-bold text-ink-soft">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-green">
                  <path d="M3 7h14l3 4v6h-2" />
                  <circle cx="7" cy="18" r="2" />
                  <circle cx="17" cy="18" r="2" />
                </svg>
                Dispatched in 24–48h
              </div>
              <div className="flex items-center gap-1.5 rounded-full border-[1.5px] border-rule px-3.5 py-2 font-body text-xs font-bold text-ink-soft">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-green">
                  <path d="M5 7h14l-2 13H7L5 7Z" />
                </svg>
                Resealable pack
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-warm py-13 sm:py-15 md:py-18">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-9 px-[18px] sm:px-7 md:grid-cols-[1fr_1.4fr] md:gap-16 md:px-10">
          <div>
            <h2 className="mb-4.5 font-heading text-2xl font-bold uppercase tracking-[.04em] sm:text-[32px] md:text-[36px]">
              What&apos;s inside
            </h2>
            <p className="border-l-4 border-green pl-4.5 font-heading text-lg font-medium leading-[1.3] text-green-deep sm:text-[22px]">
              &ldquo;{pullQuote}.&rdquo;
            </p>
          </div>
          <div>
            <p className="mb-4 font-body text-[15px] font-medium leading-[1.75] text-ink-soft">
              The {product.name} brings together {ingredients.toLowerCase()} — chosen deliberately for
              flavour and nutrition, not filler. Everything is roasted at the right temperature, never
              fried, to unlock natural flavour while keeping things clean.
            </p>
            <p className="mb-4 font-body text-[15px] font-medium leading-[1.75] text-ink-soft">
              Each {product.size} resealable pack is built for your desk, your gym bag, or your commute
              — a perfect single snack portion, ready whenever hunger strikes.
            </p>
            <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-xl border border-rule sm:grid-cols-2">
              {[
                { k: "Net Weight", v: product.size },
                { k: "Pack Type", v: "Resealable zip-lock" },
                { k: "Ingredients", v: ingredients },
                { k: "Shelf Life", v: "6 months from manufacture" },
                { k: "Allergens", v: "Peanuts, Tree nuts" },
                { k: "FSSAI", v: "10016011004126" },
              ].map((s, i) => (
                <div
                  key={s.k}
                  className={`border-rule p-4.5 text-[13px] ${i % 2 === 0 ? "sm:border-r" : ""} ${
                    i < 4 ? "border-b" : ""
                  }`}
                >
                  <span className="mb-0.5 block font-body text-[11px] font-extrabold uppercase tracking-[.12em] text-tan-deep">
                    {s.k}
                  </span>
                  <span className="font-body font-semibold text-ink">{s.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-13 pb-16 sm:py-15 sm:pb-18 md:py-18 md:pb-22">
        <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
          <div className="mb-6 flex flex-col items-start gap-2 sm:mb-7 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-heading text-xl font-bold uppercase tracking-[.04em] sm:text-[30px]">
              You might also like
            </h2>
            <Link href="/shop" className="font-body text-sm font-extrabold text-green underline underline-offset-2">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
