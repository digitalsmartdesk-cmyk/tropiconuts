"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { getProductBySlug } from "@/lib/products";

type PanelKey = "orders" | "addresses" | "wishlist" | "profile";

const NAV: { key: PanelKey; label: string; icon: ReactNode }[] = [
  {
    key: "orders",
    label: "My Orders",
    icon: (
      <>
        <path d="M6 2 4 6v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4Z" />
        <path d="M4 6h16" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
  {
    key: "addresses",
    label: "Addresses",
    icon: (
      <>
        <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
  },
  {
    key: "wishlist",
    label: "Wishlist",
    icon: <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />,
  },
  {
    key: "profile",
    label: "Profile",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
      </>
    ),
  },
];

const WISHLIST_SLUGS = ["cheese-herb-cashews", "chilli-lime-pistachios", "kids-choco-nut-mix"];

export default function AccountPanels() {
  const [panel, setPanel] = useState<PanelKey>("orders");
  const [prefs, setPrefs] = useState({ orderUpdates: true, newLaunches: true, tips: false });

  return (
    <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-5 px-[18px] py-6 pb-16 sm:px-7 sm:py-7 md:grid-cols-[230px_1fr] md:gap-7 md:px-10 md:py-9">
      <nav className="flex gap-1 overflow-x-auto rounded-xl border border-rule bg-white p-3 shadow-[0_8px_24px_-20px_rgba(30,22,16,.18)] [scrollbar-width:none] md:sticky md:top-[100px] md:flex-col md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {NAV.map((item) => (
          <button
            key={item.key}
            onClick={() => setPanel(item.key)}
            className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3.5 py-3 font-body text-[13px] font-bold transition-colors ${
              panel === item.key ? "bg-green-tint text-green-deep" : "text-ink-soft hover:bg-cream-warm hover:text-ink"
            }`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={panel === item.key ? "text-green" : "opacity-70"}>
              {item.icon}
            </svg>
            {item.label}
          </button>
        ))}
        <div className="mx-1 my-1.5 hidden h-px bg-rule md:block" />
        <Link
          href="/track"
          className="hidden shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3.5 py-3 font-body text-[13px] font-bold text-ink-soft transition-colors hover:bg-cream-warm hover:text-ink md:flex"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
            <path d="M3 7h14l3 4v6h-2" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="18" r="2" />
            <path d="M3 7v11h2" />
          </svg>
          Track an Order
        </Link>
        <Link
          href="/login"
          className="hidden shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-3.5 py-3 font-body text-[13px] font-bold text-spicy transition-colors hover:bg-spicy/[.07] md:flex"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
          Sign Out
        </Link>
      </nav>

      <div>
        {panel === "orders" && <OrdersPanel />}
        {panel === "addresses" && <AddressesPanel />}
        {panel === "wishlist" && <WishlistPanel />}
        {panel === "profile" && <ProfilePanel prefs={prefs} setPrefs={setPrefs} />}
      </div>
    </div>
  );
}

function PanelHead({ title, sub, link }: { title: string; sub: string; link?: { label: string; href: string } }) {
  return (
    <div className="mb-5.5 flex flex-col items-start gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div>
        <h2 className="font-heading text-xl font-bold uppercase tracking-[.04em] sm:text-[26px]">{title}</h2>
        <p className="mt-0.5 font-body text-[13px] font-semibold text-ink-soft">{sub}</p>
      </div>
      {link && (
        <Link href={link.href} className="whitespace-nowrap border-b-[1.5px] border-green-tint-2 pb-0.5 font-body text-[13px] font-extrabold text-green-deep">
          {link.label}
        </Link>
      )}
    </div>
  );
}

function OrdersPanel() {
  const orders = [
    {
      id: "#TN-2026-3841",
      placed: "28 Jun 2026",
      total: "₹297",
      status: "transit" as const,
      items: "Energy Booster Mix ×2, Berry Blast Mix",
      note: (
        <>
          3 packs · Arriving <strong className="font-bold">today before 8 PM</strong>
        </>
      ),
      thumbs: ["energy-booster-mix", "berry-blast-mix"],
      more: 0,
      actions: [
        { label: "Track", href: "/track", primary: true },
        { label: "Invoice", href: "#", primary: false },
      ],
    },
    {
      id: "#TN-2026-3602",
      placed: "12 Jun 2026",
      total: "₹426",
      status: "delivered" as const,
      items: "Peri Peri Almonds, Cheese & Herb Cashews +2",
      note: (
        <>
          4 packs · Delivered <strong className="font-bold">14 Jun 2026</strong>
        </>
      ),
      thumbs: ["peri-peri-almonds", "cheese-herb-cashews", "black-pepper-cashews"],
      more: 1,
      actions: [
        { label: "Reorder", href: "/shop", primary: true },
        { label: "Review", href: "#", primary: false },
      ],
    },
  ];

  return (
    <section>
      <PanelHead title="My Orders" sub="8 orders · boldly snacking since March 2025" link={{ label: "Download history →", href: "#" }} />
      <div className="flex flex-col gap-4">
        {orders.map((o) => (
          <article key={o.id} className="overflow-hidden rounded-xl border border-rule bg-white shadow-[0_8px_22px_-20px_rgba(30,22,16,.16)]">
            <div className="flex flex-col items-start gap-3 border-b border-rule bg-cream px-5.5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-6">
                <Meta k="Order" v={o.id} />
                <Meta k="Placed" v={o.placed} />
                <Meta k="Total" v={o.total} />
              </div>
              <span
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-body text-xs font-extrabold tracking-[.04em] ${
                  o.status === "delivered" ? "bg-green-tint text-green-deep" : "bg-gold/[.13] text-[#7A5000]"
                }`}
              >
                {o.status === "delivered" ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M20 7 9 18l-5-5" />
                  </svg>
                ) : (
                  <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
                )}
                {o.status === "delivered" ? "Delivered" : "Out for delivery"}
              </span>
            </div>
            <div className="flex flex-col items-start gap-3.5 px-5.5 py-4.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex">
                  {o.thumbs.map((slug, i) => {
                    const p = getProductBySlug(slug);
                    return (
                      <div key={slug} className={`relative h-12 w-12 overflow-hidden rounded-lg border-2 border-white bg-cream-warm shadow-[0_2px_6px_rgba(30,22,16,.1)] ${i > 0 ? "-ml-2" : ""}`}>
                        {p && <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />}
                      </div>
                    );
                  })}
                  {o.more > 0 && (
                    <div className="-ml-2 grid h-12 w-12 place-items-center rounded-lg border-2 border-white bg-green-tint font-body text-xs font-extrabold text-green-deep">
                      +{o.more}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-body text-[13px] font-bold text-ink">{o.items}</div>
                  <div className="mt-0.5 font-body text-xs font-semibold text-ink-soft">{o.note}</div>
                </div>
              </div>
              <div className="flex w-full gap-2 sm:w-auto">
                {o.actions.map((a) => (
                  <Link
                    key={a.label}
                    href={a.href}
                    className={`flex-1 whitespace-nowrap rounded-2xl px-3.5 py-2.5 text-center font-body text-xs font-extrabold transition-all sm:flex-none ${
                      a.primary ? "bg-green text-white hover:bg-green-deep" : "border-[1.5px] border-rule-strong text-ink hover:border-tan hover:bg-cream-warm"
                    }`}
                  >
                    {a.label}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="font-body text-[10px] font-extrabold uppercase tracking-[.16em] text-ink-soft">{k}</div>
      <div className="mt-0.5 font-body text-[13px] font-extrabold text-ink">{v}</div>
    </div>
  );
}

function AddressesPanel() {
  return (
    <section>
      <PanelHead title="Saved Addresses" sub="Manage your delivery addresses" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-green-tint-2 bg-[linear-gradient(180deg,var(--color-green-tint),#fff_40%)] p-5.5 shadow-[0_8px_22px_-20px_rgba(30,22,16,.16)]">
          <div className="mb-3 inline-flex items-center gap-1.5 font-body text-[10px] font-extrabold uppercase tracking-[.16em] text-green-deep">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M3 11 12 3l9 8" />
              <path d="M5 10v10h14V10" />
            </svg>
            Home · Default
          </div>
          <h3 className="mb-1.5 font-heading text-[17px] font-semibold">Sneha Kulkarni</h3>
          <p className="font-body text-[13px] font-medium leading-[1.65] text-ink-soft">
            Flat 304, Shree Apartments
            <br />
            Andheri West, Near Lokhandwala
            <br />
            Mumbai 400053, Maharashtra
          </p>
          <div className="mt-2.5 font-body text-[13px] font-bold text-ink">+91 98200 55432</div>
          <div className="mt-4 flex gap-3.5 border-t border-rule pt-3.5">
            <a href="#" className="font-body text-[13px] font-extrabold text-tan-deep">
              Edit
            </a>
            <a href="#" className="font-body text-[13px] font-extrabold text-tan-deep">
              Set default
            </a>
          </div>
        </div>
        <div className="rounded-xl border border-rule bg-white p-5.5 shadow-[0_8px_22px_-20px_rgba(30,22,16,.16)]">
          <div className="mb-3 inline-flex items-center gap-1.5 font-body text-[10px] font-extrabold uppercase tracking-[.16em] text-tan-deep">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Office
          </div>
          <h3 className="mb-1.5 font-heading text-[17px] font-semibold">Sneha Kulkarni</h3>
          <p className="font-body text-[13px] font-medium leading-[1.65] text-ink-soft">
            Tower 2, 8th Floor, One BKC
            <br />
            Bandra Kurla Complex
            <br />
            Mumbai 400051, Maharashtra
          </p>
          <div className="mt-2.5 font-body text-[13px] font-bold text-ink">+91 98200 55432</div>
          <div className="mt-4 flex gap-3.5 border-t border-rule pt-3.5">
            <a href="#" className="font-body text-[13px] font-extrabold text-tan-deep">
              Edit
            </a>
            <a href="#" className="font-body text-[13px] font-extrabold text-tan-deep">
              Set default
            </a>
            <a href="#" className="font-body text-[13px] font-extrabold text-ink-soft hover:text-spicy">
              Delete
            </a>
          </div>
        </div>
        <button className="flex min-h-[180px] flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-rule-strong p-5.5 text-ink-soft transition-all hover:border-green hover:bg-green-tint hover:text-green-deep">
          <span className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-current">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="font-body text-[13px] font-extrabold">Add new address</span>
        </button>
      </div>
    </section>
  );
}

function WishlistPanel() {
  return (
    <section>
      <PanelHead title="Your Wishlist" sub="3 packs saved for later" link={{ label: "Browse all →", href: "/shop" }} />
      <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 md:grid-cols-3">
        {WISHLIST_SLUGS.map((slug) => {
          const p = getProductBySlug(slug);
          if (!p) return null;
          return (
            <div key={slug} className="overflow-hidden rounded-xl border border-rule bg-white transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(30,22,16,.18)]">
              <div className="relative aspect-square bg-cream-warm">
                <button className="absolute right-2.5 top-2.5 z-10 grid h-[30px] w-[30px] place-items-center rounded-full bg-white/92 text-spicy">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                    <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
                  </svg>
                </button>
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 900px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="p-4">
                <div className="mb-1 font-body text-[10px] font-extrabold uppercase tracking-[.18em] text-green">
                  {p.category}
                </div>
                <h3 className="mb-2.5 font-heading text-base font-semibold leading-[1.15]">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[17px] font-semibold text-brown">₹{p.price}</span>
                  <Link href={`/product/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-2xl bg-green px-3 py-2 font-body text-[11px] font-extrabold text-white hover:bg-green-deep">
                    Add +
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProfilePanel({
  prefs,
  setPrefs,
}: {
  prefs: { orderUpdates: boolean; newLaunches: boolean; tips: boolean };
  setPrefs: (fn: (p: { orderUpdates: boolean; newLaunches: boolean; tips: boolean }) => { orderUpdates: boolean; newLaunches: boolean; tips: boolean }) => void;
}) {
  return (
    <section>
      <PanelHead title="Profile & Settings" sub="Update your details and preferences" />
      <div className="max-w-[640px] rounded-xl border border-rule bg-white p-6 shadow-[0_8px_22px_-20px_rgba(30,22,16,.16)] sm:p-7">
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ProfileField label="First name" defaultValue="Sneha" />
          <ProfileField label="Last name" defaultValue="Kulkarni" />
        </div>
        <div className="mb-4">
          <ProfileField label="Email address" defaultValue="sneha.k@gmail.com" type="email" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ProfileField label="Phone" defaultValue="+91 98200 55432" type="tel" />
          <ProfileField label="Date of birth" defaultValue="22 April 1994" />
        </div>
        <div className="mt-5.5 flex flex-col gap-3 border-t border-rule pt-5.5 sm:flex-row">
          <button className="inline-flex items-center gap-2 rounded-[20px] bg-green px-6 py-3.5 font-body text-[13px] font-extrabold text-white shadow-[0_8px_20px_-8px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep">
            Save changes ✓
          </button>
          <button className="px-5 py-3.5 font-body text-[13px] font-bold text-ink-soft">Cancel</button>
        </div>
      </div>

      <div className="mt-4.5 max-w-[640px] rounded-xl border border-rule bg-white p-6 sm:p-7">
        <h3 className="mb-4 font-heading text-[17px] font-bold uppercase tracking-[.04em]">Notifications</h3>
        {[
          { key: "orderUpdates" as const, t: "Order updates", d: "Dispatch, delivery and delivered alerts" },
          { key: "newLaunches" as const, t: "New flavour launches", d: "Be first to know when a new product drops" },
          { key: "tips" as const, t: "Snack tips & offers", d: "Monthly emails with tips and exclusive discounts" },
        ].map((row) => (
          <div key={row.key} className="flex items-center justify-between gap-4 border-b border-rule py-3.5 last:border-b-0">
            <div>
              <div className="font-body text-sm font-bold text-ink">{row.t}</div>
              <div className="mt-0.5 font-body text-xs font-medium text-ink-soft">{row.d}</div>
            </div>
            <button
              aria-label={`Toggle ${row.t}`}
              onClick={() => setPrefs((p) => ({ ...p, [row.key]: !p[row.key] }))}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${prefs[row.key] ? "bg-green" : "bg-rule-strong"}`}
            >
              <span className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.2)] transition-transform ${prefs[row.key] ? "translate-x-[23px]" : "translate-x-[3px]"}`} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProfileField({ label, defaultValue, type = "text" }: { label: string; defaultValue: string; type?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-body text-[11px] font-extrabold uppercase tracking-[.16em] text-tan-deep">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:shadow-[0_0_0_4px_rgba(61,139,55,.09)]"
      />
    </div>
  );
}
