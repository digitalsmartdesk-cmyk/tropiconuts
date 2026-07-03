import type { Metadata } from "next";
import Header from "@/components/Header";
import AccountPanels from "@/components/AccountPanels";
import MiniFooter from "@/components/MiniFooter";

export const metadata: Metadata = {
  title: "My Account — Tropico Nuts",
};

export default function AccountPage() {
  return (
    <>
      <Header userName="Sneha" />
      <section className="relative overflow-hidden bg-brown py-8 text-cream sm:py-9 md:py-11">
        <div
          className="pointer-events-none absolute inset-0 opacity-[.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(250,245,236,.1) 0 2px, transparent 2px 28px)",
          }}
        />
        <div className="relative mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-[18px] sm:px-7 md:px-10">
          <div className="flex items-center gap-4.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green font-heading text-xl font-semibold text-white sm:h-15 sm:w-15 sm:text-2xl">
              S
            </div>
            <div>
              <div className="mb-1 font-body text-[10px] font-extrabold uppercase tracking-[.24em] text-gold-soft">
                My Account
              </div>
              <h1 className="font-heading text-[22px] font-bold uppercase leading-none tracking-[.04em] sm:text-[34px]">
                Welcome back, <span className="text-green-soft">Sneha.</span>
              </h1>
            </div>
          </div>
          <div className="flex gap-2.5 sm:gap-3">
            {[
              { n: "8", l: "Orders" },
              { n: "3", l: "Wishlist" },
              { n: "₹50", l: "Rewards" },
            ].map((s) => (
              <div key={s.l} className="min-w-[80px] rounded-[10px] border border-cream/14 bg-white/6 px-4 py-3 text-center sm:min-w-[96px] sm:px-5">
                <div className="font-heading text-xl font-semibold leading-none text-gold-soft sm:text-2xl">{s.n}</div>
                <div className="mt-1 font-body text-[10px] font-bold uppercase tracking-[.14em] text-cream/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <AccountPanels />
      <MiniFooter />
    </>
  );
}
