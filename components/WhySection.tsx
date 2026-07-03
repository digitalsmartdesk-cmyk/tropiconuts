import SectionHead from "./SectionHead";

const REASONS = [
  {
    num: "01",
    title: "Roasted, Never Fried",
    body: "We roast every nut and seed at the right temperature to unlock natural flavour without adding oil. You get the crunch without the grease — and significantly fewer calories than anything deep-fried.",
    path: (
      <>
        <path d="M15 3H9l-1 4h8L15 3Z" />
        <path d="M5 7h14l-2 13H7L5 7Z" />
      </>
    ),
  },
  {
    num: "02",
    title: "Real Seasonings, Real Taste",
    body: "Real honey on the Honey Roasted Nut Mix. Real cheese on the Cheese & Herb Cashews. Actual Peri Peri on our spicy range. No flavour powders, no artificial colour. The bold taste comes from real ingredients — and you can tell the difference.",
    path: (
      <>
        <path d="M12 3c-3 4-3 7-3 10a3 3 0 1 0 6 0c0-3 0-6-3-10Z" />
        <path d="M7 14c-2 .5-3 2-3 4" />
        <path d="M17 14c2 .5 3 2 3 4" />
      </>
    ),
  },
  {
    num: "03",
    title: "Guilt-Free Every Time",
    body: "High in protein, rich in fibre, source of healthy fats — nuts are one of the most nutritionally complete snacks available. No preservatives, no artificial additives, resealable packs so every handful stays as fresh as the first.",
    path: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

export default function WhySection() {
  return (
    <section className="bg-cream py-13 sm:py-17 md:py-24">
      <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <SectionHead
          eyebrow="The Tropico promise"
          title="Why snackers trust us"
          body="Three things we never compromise on — in every flavour, every batch, every pack."
        />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {REASONS.map((r, i) => (
            <div
              key={r.num}
              className={`relative overflow-hidden rounded-xl border border-rule bg-white p-7 pt-9 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-green sm:p-9 ${
                i === REASONS.length - 1 ? "sm:col-span-2 md:col-span-1" : ""
              }`}
            >
              <div className="absolute right-6 top-5 font-heading text-5xl font-bold leading-none text-green/[.08]">
                {r.num}
              </div>
              <div className="mb-5.5 grid h-13 w-13 place-items-center rounded-xl bg-green-tint text-green">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {r.path}
                </svg>
              </div>
              <h3 className="mb-3 font-heading text-[22px] font-semibold leading-[1.15] tracking-[.02em]">
                {r.title}
              </h3>
              <p className="text-[13px] font-medium leading-[1.7] text-ink-soft">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
