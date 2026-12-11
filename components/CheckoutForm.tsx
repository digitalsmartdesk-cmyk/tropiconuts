"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart-context";
import { getProductBySlug } from "@/lib/products";

type Delivery = "standard" | "express";
type Payment = "upi" | "card" | "cod" | "netbanking";

export default function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [payment, setPayment] = useState<Payment>("upi");
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  const standardFee = subtotal >= 499 ? 0 : 49;
  const deliveryFee = delivery === "express" ? standardFee + 49 : standardFee;
  const total = subtotal + deliveryFee;

  const applyCoupon = () => {
    setCouponMsg(coupon.trim() ? "Coupon codes aren't wired up in this preview yet." : "Enter a code first.");
  };

  const placeOrder = (e: FormEvent) => {
    e.preventDefault();
    clear();
    router.push("/track");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[520px] rounded-2xl border border-rule bg-white px-8 py-14 text-center shadow-[0_8px_24px_-18px_rgba(30,22,16,.14)]">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-green-tint text-green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 7h12l-1.2 11a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
          </svg>
        </div>
        <h2 className="mb-2 font-heading text-xl font-bold uppercase tracking-[.02em]">Your cart is empty</h2>
        <p className="mb-6 font-body text-sm font-medium text-ink-soft">
          Add a few packs from the shop before checking out.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2.5 rounded-[20px] bg-green px-6 py-3.5 font-body text-sm font-extrabold text-white transition-colors hover:bg-green-deep"
        >
          Browse products →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={placeOrder} className="grid grid-cols-1 gap-5 pb-14 sm:pb-13 md:grid-cols-[1fr_380px] md:gap-7">
      <div>
        {/* Contact */}
        <div className="mb-4.5 rounded-[14px] border border-rule bg-white p-5 shadow-[0_8px_24px_-18px_rgba(30,22,16,.14)] sm:p-7">
          <div className="mb-5.5 flex items-center gap-3">
            <div className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-green font-heading text-[13px] font-semibold text-white">
              1
            </div>
            <h2 className="font-heading text-lg font-bold uppercase tracking-[.04em] sm:text-xl">Contact info</h2>
          </div>
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="First name" defaultValue="Sneha" />
            <Field label="Last name" defaultValue="Kulkarni" />
          </div>
          <Field label="Email" type="email" defaultValue="sneha.k@gmail.com" />
          <Field label="Phone" type="tel" defaultValue="+91 98200 55432" />
        </div>

        {/* Shipping */}
        <div className="mb-4.5 rounded-[14px] border border-rule bg-white p-5 shadow-[0_8px_24px_-18px_rgba(30,22,16,.14)] sm:p-7">
          <div className="mb-5.5 flex items-center gap-3">
            <div className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-green font-heading text-[13px] font-semibold text-white">
              2
            </div>
            <h2 className="font-heading text-lg font-bold uppercase tracking-[.04em] sm:text-xl">Shipping address</h2>
          </div>
          <Field label="Address line 1" defaultValue="Flat 304, Shree Apartments" />
          <Field label="Address line 2 (optional)" placeholder="Landmark, area..." />
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="City" defaultValue="Mumbai" />
            <Field label="PIN code" defaultValue="400054" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="State" defaultValue="Maharashtra" />
            <Field label="Country" defaultValue="India" />
          </div>
        </div>

        {/* Delivery */}
        <div className="mb-4.5 rounded-[14px] border border-rule bg-white p-5 shadow-[0_8px_24px_-18px_rgba(30,22,16,.14)] sm:p-7">
          <div className="mb-5.5 flex items-center gap-3">
            <div className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-green font-heading text-[13px] font-semibold text-white">
              3
            </div>
            <h2 className="font-heading text-lg font-bold uppercase tracking-[.04em] sm:text-xl">Delivery</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            <DeliveryOption
              checked={delivery === "standard"}
              onChange={() => setDelivery("standard")}
              label="Standard Delivery"
              sub="3–5 business days"
              price={standardFee === 0 ? "Free" : `₹${standardFee}`}
            />
            <DeliveryOption
              checked={delivery === "express"}
              onChange={() => setDelivery("express")}
              label="Express Delivery"
              sub="1–2 business days"
              price={`₹${standardFee + 49}`}
            />
          </div>
        </div>

        {/* Payment */}
        <div className="rounded-[14px] border border-rule bg-white p-5 shadow-[0_8px_24px_-18px_rgba(30,22,16,.14)] sm:p-7">
          <div className="mb-5.5 flex items-center gap-3">
            <div className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-green font-heading text-[13px] font-semibold text-white">
              4
            </div>
            <h2 className="font-heading text-lg font-bold uppercase tracking-[.04em] sm:text-xl">Payment</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            <PaymentOption checked={payment === "upi"} onChange={() => setPayment("upi")} label="UPI" sub="Google Pay, PhonePe, Paytm" />
            {payment === "upi" && (
              <div className="rounded-[10px] bg-cream-warm p-3.5">
                <Field label="UPI ID" placeholder="yourname@upi" noMargin />
              </div>
            )}
            <PaymentOption checked={payment === "card"} onChange={() => setPayment("card")} label="Credit / Debit Card" sub="Visa, Mastercard, RuPay" />
            <PaymentOption checked={payment === "cod"} onChange={() => setPayment("cod")} label="Cash on Delivery" sub="Pay when your pack arrives" />
            <PaymentOption checked={payment === "netbanking"} onChange={() => setPayment("netbanking")} label="Net Banking" sub="All major Indian banks" />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="md:sticky md:top-6">
        <div className="overflow-hidden rounded-[14px] border border-rule bg-white shadow-[0_10px_28px_-18px_rgba(30,22,16,.15)]">
          <div className="flex items-baseline justify-between border-b border-rule px-5.5 pb-3.5 pt-5">
            <h3 className="font-heading text-lg font-bold uppercase tracking-[.04em]">Order Summary</h3>
            <span className="font-body text-xs font-extrabold text-green-deep">
              {items.length} item{items.length > 1 ? "s" : ""}
            </span>
          </div>
          <div className="px-5.5">
            {items.map((item) => {
              const p = getProductBySlug(item.slug);
              return (
                <div key={item.slug} className="grid grid-cols-[52px_1fr_auto] items-center gap-3 border-b border-dashed border-rule py-3.5 last:border-b-0">
                  <div className="relative h-[52px] w-[52px] overflow-hidden rounded-lg bg-cream-warm">
                    <Image src={item.image} alt="" fill sizes="52px" className="object-cover" />
                    <span className="absolute -right-1 -top-1 grid h-[18px] w-[18px] place-items-center rounded-full bg-brown font-body text-[10px] font-extrabold text-cream">
                      {item.qty}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-heading text-sm font-semibold tracking-[.02em]">{item.name}</div>
                    <div className="mt-0.5 font-body text-[11px] font-semibold text-ink-soft">{p ? `${p.size} · ${p.category}` : "Trail Mix"}</div>
                  </div>
                  <div className="font-heading text-[15px] font-semibold text-brown">₹{item.price * item.qty}</div>
                </div>
              );
            })}
          </div>
          <div className="px-5.5 pb-2 pt-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-2.5 font-body text-[13px] font-semibold outline-none focus:border-green"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="rounded-[10px] bg-green px-4 py-2.5 font-body text-[13px] font-extrabold text-white transition-colors hover:bg-green-deep"
              >
                Apply
              </button>
            </div>
            {couponMsg && <p className="mt-2 font-body text-xs font-semibold text-ink-soft">{couponMsg}</p>}
          </div>
          <div className="bg-cream px-5.5 pb-2 pt-3.5">
            <Row k="Subtotal" v={`₹${subtotal}`} />
            <Row k="Delivery" v={deliveryFee === 0 ? "Free" : `₹${deliveryFee}`} accent={deliveryFee === 0} />
            <div className="mt-1.5 flex items-center justify-between border-t border-rule-strong pt-3">
              <span className="font-heading text-[15px] font-bold uppercase text-ink">Total</span>
              <span className="font-heading text-[22px] font-bold text-green-deep">₹{total}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-rule bg-cream px-5.5 py-4">
            {["UPI", "VISA", "RUPAY", "COD"].map((p) => (
              <span key={p} className="rounded-md border border-rule-strong px-2.5 py-1 font-body text-[10px] font-extrabold tracking-[.1em] text-ink-soft">
                {p}
              </span>
            ))}
          </div>
          <div className="border-t border-rule px-5.5 py-3.5">
            {[
              { icon: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>, text: "256-bit SSL secure checkout" },
              { icon: <><path d="m9 12 2 2 4-4" /><circle cx="12" cy="12" r="9" /></>, text: "100% authentic products" },
              { icon: <><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></>, text: "Easy 7-day returns" },
            ].map((t) => (
              <div key={t.text} className="flex items-center gap-2 py-1 font-body text-xs font-semibold text-ink-soft">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-green">
                  {t.icon}
                </svg>
                {t.text}
              </div>
            ))}
          </div>
          <div className="px-5.5 pb-5.5 pt-1">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-[20px] bg-green px-5.5 py-4 font-body text-sm font-extrabold tracking-[.04em] text-white shadow-[0_10px_24px_-8px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep"
            >
              Place Order →
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  defaultValue,
  placeholder,
  type = "text",
  noMargin,
}: {
  label: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
  noMargin?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${noMargin ? "" : "mb-4"}`}>
      <label className="font-body text-[11px] font-extrabold uppercase tracking-[.16em] text-tan-deep">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:shadow-[0_0_0_4px_rgba(61,139,55,.09)]"
      />
    </div>
  );
}

function DeliveryOption({
  checked,
  onChange,
  label,
  sub,
  price,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  sub: string;
  price: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3.5 rounded-[10px] border-[1.5px] p-3.5 transition-colors ${
        checked ? "border-green bg-green-tint" : "border-rule"
      }`}
    >
      <input type="radio" name="delivery" checked={checked} onChange={onChange} className="h-4 w-4 accent-green" />
      <div>
        <div className="font-body text-sm font-bold text-ink">{label}</div>
        <div className="font-body text-xs font-semibold text-ink-soft">{sub}</div>
      </div>
      <div className="ml-auto font-heading text-base font-semibold text-green-deep">{price}</div>
    </label>
  );
}

function PaymentOption({
  checked,
  onChange,
  label,
  sub,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  sub: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] p-3.5 transition-colors ${
        checked ? "border-brown bg-brown/[.04]" : "border-rule"
      }`}
    >
      <input type="radio" name="payment" checked={checked} onChange={onChange} className="h-4 w-4 accent-brown" />
      <div>
        <div className="font-body text-sm font-bold">{label}</div>
        <div className="font-body text-xs font-semibold text-ink-soft">{sub}</div>
      </div>
    </label>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex justify-between py-1 font-body text-[13px] font-semibold text-ink-soft">
      <span>{k}</span>
      <span className={accent ? "font-extrabold uppercase tracking-[.1em] text-green-deep" : "font-bold text-ink"}>{v}</span>
    </div>
  );
}
