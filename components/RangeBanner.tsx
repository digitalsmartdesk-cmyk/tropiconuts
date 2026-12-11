import Link from "next/link";
import SectionHead from "./SectionHead";

const RANGES = [
  {
    key: "healthy",
    eyebrow: "Range 01",
    title: ["Healthy", "Snacking"],
    body: "Trail mixes, nut blends & flavoured nuts — high in protein, rich in fibre, packed with natural energy.",
    count: "17 products · Roasted fresh",
    gradient: "bg-[linear-gradient(135deg,var(--color-green-deep),var(--color-green))]",
  },
  {
    key: "roasted",
    eyebrow: "Range 02",
    title: ["Roasted", "Range"],
    body: "Bold flavours — peri peri, chatpata, honey cinnamon & more. Roasted to perfection, never fried.",
    count: "8 products · Roasted fresh",
    gradient: "bg-[linear-gradient(135deg,var(--color-brown),var(--color-brown-mid))]",
  },
];

export default function RangeBanner() {
  return (
    <section className="bg-cream pb-0 pt-14 sm:pt-13 md:pt-24">
      <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <SectionHead
          eyebrow="Our collections"
          title="Two ways to snack smarter"
          body="Whether you're building a healthier snack habit or craving something bold and roasted — we have you covered."
        />
        <div className="mb-9 grid grid-cols-1 gap-3.5 sm:mb-12 md:grid-cols-2 md:gap-5">
          {RANGES.map((r) => (
            <div key={r.key} className={`relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-xl p-6 md:p-8 ${r.gradient}`}>
              <svg
                className="pointer-events-none absolute -bottom-5 -right-5 w-[140px] opacity-[.12]"
                viewBox="0 0 140 140"
                fill="none"
                aria-hidden="true"
              >
                <path d="M20 120 C40 60, 100 20, 130 10 C120 60, 80 100, 20 120Z" stroke="white" strokeWidth="2" fill="none" />
              </svg>
              <div>
                <div className="mb-2.5 font-body text-[10px] font-extrabold uppercase tracking-[.24em] text-white/70">
                  {r.eyebrow}
                </div>
                <h3 className="font-heading text-[22px] font-bold uppercase leading-[1.1] tracking-[.04em] text-white sm:text-[28px]">
                  {r.title[0]}
                  <br />
                  {r.title[1]}
                </h3>
                <p className="mt-1.5 font-body text-[13px] font-semibold text-white/78">{r.body}</p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-heading text-[13px] font-medium uppercase tracking-[.1em] text-white/70">
                  {r.count}
                </span>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] border-white/30 bg-white/18 px-4.5 py-2.5 font-body text-[13px] font-extrabold text-white transition-colors hover:bg-white/28"
                >
                  Explore →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
