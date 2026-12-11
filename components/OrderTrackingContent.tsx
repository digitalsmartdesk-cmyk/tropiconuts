"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { getProductBySlug } from "@/lib/products";

const TIMELINE = [
  { state: "done" as const, label: "Step 1", name: "Order placed", meta: "28 Jun 2026 · 2:14 PM" },
  { state: "done" as const, label: "Step 2", name: "Order confirmed", meta: "28 Jun 2026 · 2:30 PM · Payment received" },
  { state: "done" as const, label: "Step 3", name: "Packed & dispatched", meta: "29 Jun 2026 · 9:00 AM · Mumbai facility" },
  {
    state: "active" as const,
    label: "Step 4 · Now",
    name: "Out for delivery",
    meta: "2 Jul 2026 · Since 9:22 AM",
    detail:
      "Your delivery partner Rajan is on the way. You'll receive a call 30 minutes before arrival. If you're away, the parcel will be left with your building concierge.",
  },
  { state: "pending" as const, label: "Step 5", name: "Delivered", meta: "Expected: Today before 8 PM" },
];

const ITEMS = [
  { slug: "energy-booster-mix", qty: 2 },
  { slug: "berry-blast-mix", qty: 1 },
];

export default function OrderTrackingContent() {
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const subtotal = ITEMS.reduce((sum, i) => sum + (getProductBySlug(i.slug)?.price ?? 0) * i.qty, 0);

  return (
    <>
      <section className="py-9 sm:py-11 md:py-13">
        <div className="mx-auto max-w-[1100px] px-[18px] sm:px-7 md:px-10">
          <div className="mx-auto max-w-[720px] rounded-[14px] border border-rule bg-white px-6 py-8 shadow-[0_16px_40px_-24px_rgba(30,22,16,.2)] sm:px-9 sm:py-10">
            <div className="mb-2 font-body text-[11px] font-extrabold uppercase tracking-[.26em] text-green">
              Order lookup
            </div>
            <h2 className="mb-2 font-heading text-2xl font-bold uppercase tracking-[.04em] sm:text-[30px]">
              Find your order
            </h2>
            <p className="mb-7 font-body text-[13px] font-semibold text-ink-soft">
              Your order number is in the confirmation email sent when you placed your order.
            </p>
            <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 md:grid-cols-[1fr_1fr_auto]">
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[11px] font-extrabold uppercase tracking-[.16em] text-tan-deep">
                  Order number
                </label>
                <input
                  type="text"
                  defaultValue="TN-2026-3841"
                  placeholder="e.g. TN-2026-3841"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:shadow-[0_0_0_4px_rgba(61,139,55,.09)]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[11px] font-extrabold uppercase tracking-[.16em] text-tan-deep">
                  Email address
                </label>
                <input
                  type="email"
                  defaultValue="sneha.k@gmail.com"
                  placeholder="you@example.com"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:shadow-[0_0_0_4px_rgba(61,139,55,.09)]"
                />
              </div>
              <button
                onClick={scrollToResults}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-[20px] bg-green px-5.5 py-3.5 font-body text-[13px] font-extrabold text-white shadow-[0_8px_20px_-8px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep md:col-span-1"
              >
                Track Order
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            <div className="mt-3 flex items-center gap-1.5 font-body text-xs font-semibold text-ink-soft">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-gold">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5l3 2" />
              </svg>
              Order TN-2026-3841 is preloaded as an example below.
            </div>
          </div>
        </div>
      </section>

      <section ref={resultsRef} className="pb-16 sm:pb-20 md:pb-22">
        <div className="mx-auto max-w-[1100px] px-[18px] sm:px-7 md:px-10">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-[14px] border border-green-tint-2 bg-green-tint p-6 sm:p-7">
            <div>
              <div className="mb-1.5 font-body text-[10px] font-extrabold uppercase tracking-[.2em] text-green-deep">
                Order #TN-2026-3841 · Placed 28 Jun 2026
              </div>
              <h2 className="font-heading text-xl font-bold uppercase leading-[1.1] tracking-[.04em] sm:text-[26px]">
                Your packs are out for delivery today.
              </h2>
              <p className="mt-1.5 font-body text-[13px] font-semibold text-ink-soft">
                Delhivery · Tracking <strong className="font-bold text-brown">DL49820734IN</strong> · Dispatched from
                Mumbai hub on 29 Jun 2026
              </p>
            </div>
            <div className="shrink-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-green-tint px-4 py-2.5 font-body text-xs font-extrabold tracking-[.06em] text-green-deep">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green" />
                Out for delivery
              </div>
              <div className="mt-1.5 text-right font-body text-xs font-semibold text-ink-soft sm:text-right">
                Expected by <strong className="font-extrabold text-brown">Today, 2 Jul · Before 8 PM</strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="rounded-[14px] border border-rule bg-white p-6 shadow-[0_10px_28px_-20px_rgba(30,22,16,.15)] sm:p-7">
                <div className="mb-6 flex items-baseline justify-between border-b border-rule pb-4">
                  <h3 className="font-heading text-lg font-bold uppercase tracking-[.04em] sm:text-xl">
                    Delivery timeline
                  </h3>
                  <a href="#" className="inline-flex items-center gap-1.5 whitespace-nowrap border-b-[1.5px] border-green-tint-2 pb-0.5 font-body text-xs font-extrabold text-green-deep">
                    Open in Delhivery
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
                <div className="relative flex flex-col">
                  <div
                    className="absolute bottom-5 left-4 top-5 w-0.5"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(180deg, var(--color-rule-strong) 0 5px, transparent 5px 11px)",
                    }}
                  />
                  {TIMELINE.map((step) => (
                    <div key={step.name} className="grid grid-cols-[34px_1fr] items-start gap-4 pb-6.5 last:pb-0">
                      <div
                        className={`relative z-[1] grid h-[34px] w-[34px] place-items-center rounded-full border-2 ${
                          step.state === "done"
                            ? "border-green bg-green text-white"
                            : step.state === "active"
                              ? "border-green bg-white text-green shadow-[0_0_0_5px_rgba(61,139,55,.12)]"
                              : "border-rule bg-white text-ink-soft"
                        }`}
                      >
                        {step.state === "done" ? (
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                            <path d="M20 7 9 18l-5-5" />
                          </svg>
                        ) : step.state === "active" ? (
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M3 7h14l3 4v6h-2" />
                            <circle cx="7" cy="18" r="2" />
                            <circle cx="17" cy="18" r="2" />
                            <path d="M3 7v11h2" />
                          </svg>
                        ) : (
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M12 3v3" />
                            <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className={`font-body text-[10px] font-extrabold uppercase tracking-[.18em] ${step.state === "pending" ? "text-ink-soft" : "text-green-deep"}`}>
                          {step.label}
                        </div>
                        <div className={`font-heading text-base font-semibold tracking-[.02em] sm:text-[17px] ${step.state === "pending" ? "text-ink-soft" : "text-ink"}`}>
                          {step.name}
                        </div>
                        <div className={`mt-1 font-body text-xs font-semibold ${step.state === "active" ? "font-bold text-brown" : "text-ink-soft"}`}>
                          {step.meta}
                        </div>
                        {step.detail && (
                          <div className="mt-2.5 rounded-lg border border-green-tint-2 bg-green-tint p-3 font-body text-xs font-semibold leading-[1.55] text-green-deep">
                            {step.detail}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 overflow-hidden rounded-[14px] border border-rule bg-cream-warm">
                <div
                  className="relative flex h-40 items-center justify-center overflow-hidden"
                  style={{ backgroundImage: "linear-gradient(160deg, var(--color-green-tint-2), var(--color-green-tint))" }}
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(61,139,55,.06) 0 1px, transparent 1px 26px), repeating-linear-gradient(90deg, rgba(61,139,55,.06) 0 1px, transparent 1px 26px)",
                    }}
                  />
                  <div className="relative grid h-11 w-11 rotate-[-45deg] place-items-center rounded-[50%_50%_50%_0] bg-green shadow-[0_8px_18px_-6px_rgba(61,139,55,.6)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="rotate-45 text-white">
                      <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2 p-4.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="font-body text-[13px] font-medium leading-[1.55] text-ink-soft">
                    <strong className="mb-0.5 block font-extrabold text-ink">Delivering to</strong>
                    Flat 304, Shree Apartments, Andheri West, Mumbai 400053
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="font-heading text-[22px] font-bold leading-none text-green-deep">2.8</div>
                    <small className="font-body text-[10px] font-bold uppercase tracking-[.16em] text-ink-soft">km away</small>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/shop" className="inline-flex items-center gap-2 rounded-[18px] bg-green px-5 py-3.5 font-body text-[13px] font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-green-deep">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M21 12a9 9 0 1 1-3-6.7" />
                    <path d="M21 4v5h-5" />
                  </svg>
                  Reorder these packs
                </Link>
                <button className="inline-flex items-center gap-2 rounded-[18px] border-[1.5px] border-rule-strong bg-white px-4.5 py-3 font-body text-[13px] font-extrabold text-ink transition-all hover:border-tan hover:bg-cream-warm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download invoice
                </button>
                <a href="#" className="inline-flex items-center gap-2 rounded-[18px] border-[1.5px] border-rule-strong bg-white px-4.5 py-3 font-body text-[13px] font-extrabold text-ink transition-all hover:border-tan hover:bg-cream-warm">
                  Contact support
                </a>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-green-tint-2 bg-green-tint p-4.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-green text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <p className="font-body text-[13px] font-semibold leading-[1.55] text-green-deep">
                  <strong className="font-extrabold">Your packs are fresh:</strong> roasted not fried, zero
                  preservatives. Store in a cool dry place after opening. The resealable zip-lock keeps them
                  fresh for days after opening.
                </p>
              </div>
            </div>

            <aside>
              <div className="overflow-hidden rounded-[14px] border border-rule bg-white shadow-[0_10px_28px_-20px_rgba(30,22,16,.15)]">
                <div className="flex items-baseline justify-between border-b border-rule px-5.5 pb-3.5 pt-5">
                  <h3 className="font-heading text-lg font-bold uppercase tracking-[.04em]">Your order</h3>
                  <span className="rounded-full bg-green-tint px-2.5 py-1 font-body text-xs font-extrabold text-green-deep">
                    {ITEMS.length} packs
                  </span>
                </div>
                <div className="px-5.5">
                  {ITEMS.map((item) => {
                    const p = getProductBySlug(item.slug);
                    if (!p) return null;
                    return (
                      <div key={item.slug} className="grid grid-cols-[50px_1fr_auto] items-center gap-3 border-b border-dashed border-rule py-3.5 last:border-b-0">
                        <div className="relative h-[50px] w-[50px] overflow-hidden rounded-lg bg-cream-warm">
                          <Image src={p.image} alt="" fill sizes="50px" className="object-cover" />
                          <span className="absolute -right-1 -top-1 grid h-[17px] w-[17px] place-items-center rounded-full bg-brown font-body text-[10px] font-extrabold text-cream">
                            {item.qty}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-heading text-sm font-semibold tracking-[.02em]">{p.name}</div>
                          <div className="mt-0.5 font-body text-[11px] font-semibold text-ink-soft">{p.size} · {p.category}</div>
                        </div>
                        <div className="font-heading text-sm font-semibold text-brown">₹{p.price * item.qty}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="bg-cream px-5.5 pb-2 pt-3.5">
                  <div className="flex justify-between py-1 font-body text-[13px] font-semibold text-ink-soft">
                    <span>Subtotal</span>
                    <span className="font-bold text-ink">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between py-1 font-body text-[13px] font-semibold text-ink-soft">
                    <span>Delivery</span>
                    <span className="font-extrabold uppercase tracking-[.1em] text-green-deep">Free</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between border-t border-rule-strong pt-3">
                    <span className="font-heading text-sm font-bold uppercase text-ink">Total paid</span>
                    <span className="font-heading text-xl font-bold text-green-deep">₹{subtotal}</span>
                  </div>
                </div>
                <div className="border-t border-rule px-5.5 py-4">
                  <div className="mb-2 flex items-center gap-1.5 font-body text-[10px] font-extrabold uppercase tracking-[.2em] text-ink-soft">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-green">
                      <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    Delivery address
                  </div>
                  <p className="font-body text-[13px] font-medium leading-[1.65] text-ink-soft">
                    <strong className="mb-0.5 block font-extrabold text-ink">Sneha Kulkarni</strong>
                    Flat 304, Shree Apartments
                    <br />
                    Andheri West, Near Lokhandwala
                    <br />
                    Mumbai 400053, Maharashtra
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
