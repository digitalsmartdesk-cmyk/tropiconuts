import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/base-path";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-brown text-cream">
      <svg
        className="pointer-events-none absolute inset-0 opacity-[.06]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="nuts" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
            <ellipse cx="50" cy="100" rx="18" ry="28" fill="none" stroke="#FAF5EC" strokeWidth="1" />
            <ellipse cx="50" cy="100" rx="6" ry="9" fill="none" stroke="#FAF5EC" strokeWidth=".8" />
            <circle cx="150" cy="50" r="16" fill="none" stroke="#FAF5EC" strokeWidth="1" />
            <path d="M135 50 Q150 38 165 50 Q150 62 135 50Z" fill="none" stroke="#FAF5EC" strokeWidth=".8" />
            <circle cx="40" cy="180" r="2" fill="#FAF5EC" />
            <circle cx="180" cy="20" r="2" fill="#FAF5EC" />
          </pattern>
        </defs>
        <rect width="1200" height="800" fill="url(#nuts)" />
      </svg>

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-0 px-[18px] py-10 sm:px-7 md:grid-cols-[1.1fr_.9fr] md:gap-14 md:px-10 md:py-18">
        <div>
          <div className="mb-5.5 inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-cream/12 px-4 py-1.5 font-body text-[11px] font-extrabold uppercase tracking-[.2em] text-gold-soft">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-green">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Roasted Not Fried · No Preservatives · Resealable Packs
          </div>
          <h1 className="font-heading text-[40px] font-bold uppercase leading-[.98] tracking-[.02em] text-cream sm:text-[54px] md:text-[78px]">
            Premium
            <br />
            <span className="block text-green-soft">Cashews</span>
            <br />
            &amp; Nuts
          </h1>
          <p className="my-4 max-w-[500px] font-body text-[15px] font-medium leading-[1.65] text-cream/78 sm:my-6 sm:text-[16px] md:my-6 md:text-[17px]">
            25 bold flavours — from trail mixes packed with nutrition to roasted nuts seasoned to
            perfection. Guilt-free snacking that actually tastes incredible.
          </p>
          <div className="flex flex-wrap items-center gap-3.5 max-[600px]:flex-col max-[600px]:items-stretch">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2.5 rounded-[20px] bg-green px-7 py-3.5 font-body text-sm font-extrabold text-white shadow-[0_8px_24px_-8px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep hover:shadow-[0_14px_32px_-8px_rgba(61,139,55,.6)]"
            >
              Shop All 25 Products
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2.5 rounded-[20px] border-2 border-cream/45 px-7 py-3.5 font-body text-sm font-extrabold text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              Our Story
            </a>
          </div>
          <div className="mt-9 flex gap-9 border-t border-cream/15 pt-7 max-[600px]:mt-7 max-[600px]:flex-col max-[600px]:gap-3.5">
            {[
              { num: "25", label: "Bold flavours" },
              { num: "0", label: "Preservatives" },
              { num: "100%", label: "Whole nuts" },
            ].map((s) => (
              <div key={s.label} className="max-[600px]:flex max-[600px]:items-center max-[600px]:gap-3.5">
                <div className="font-heading text-[28px] font-semibold leading-none text-gold-soft md:text-[34px] max-[600px]:min-w-[54px]">
                  {s.num}
                </div>
                <div className="mt-1.5 font-body text-[11px] font-semibold uppercase tracking-[.14em] text-cream/60 max-[600px]:mt-0">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-9 h-[260px] sm:h-[360px] md:mt-0 md:h-[540px]">
          <div className="absolute right-3.5 top-2 z-[2] grid h-[90px] w-[90px] rotate-[-10deg] place-items-center rounded-full bg-green p-3 text-center font-body text-[10px] font-extrabold leading-[1.3] text-white shadow-[0_8px_24px_rgba(0,0,0,.3)] sm:right-3.5 sm:top-6 md:h-[108px] md:w-[108px] md:text-[11px]">
            <div>
              <strong className="block font-heading text-[18px] font-bold tracking-[.04em] text-cream md:text-[22px]">
                4.8★
              </strong>
              Rated by 3,000+
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="pointer-events-none absolute inset-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(61,139,55,.3),transparent_65%)] blur-[28px]" />
            <Image
              src={withBasePath("/assets/tropico/energy-booster-mix.jpg")}
              alt="Tropico Nuts Energy Booster Mix"
              width={614}
              height={768}
              className="relative max-h-[260px] w-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,.5)] sm:max-h-[360px] md:max-h-[540px]"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-body text-[10px] uppercase tracking-[.32em] text-cream/40 md:flex">
        Scroll
        <span className="h-6 w-px bg-cream/35" />
      </div>
    </section>
  );
}
