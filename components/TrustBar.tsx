const ITEMS = [
  {
    title: "Roasted Not Fried",
    sub: "Healthier crunch every time",
    path: (
      <>
        <path d="M15 3H9l-1 4h8L15 3Z" />
        <path d="M5 7h14l-2 13H7L5 7Z" />
        <path d="M12 11v5M10 13h4" />
      </>
    ),
  },
  {
    title: "No Preservatives",
    sub: "Natural goodness, nothing added",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m6 6 12 12" />
      </>
    ),
  },
  {
    title: "Premium Quality",
    sub: "100% whole nuts & seeds",
    path: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Resealable Pack",
    sub: "Fresh every time you open",
    path: (
      <>
        <path d="M5 7h14l-2 13H7L5 7Z" />
        <path d="M9 7V5a3 3 0 0 1 6 0v2" />
        <path d="M9 7h6" />
      </>
    ),
  },
];

export default function TrustBar() {
  return (
    <section className="border-y border-tan/12 bg-cream-warm">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 px-[18px] sm:grid-cols-2 sm:px-7 md:grid-cols-4 md:px-10 md:py-8">
        {ITEMS.map((item, i) => (
          <div
            key={item.title}
            className={`flex items-center gap-4 border-b border-tan/14 py-4.5 px-4.5 sm:px-0 md:border-b-0 md:border-r md:py-0 md:px-5.5 ${
              i === ITEMS.length - 1 ? "md:border-r-0" : ""
            } ${
              // tablet 2x2: right border on odd items, no bottom border on last row
              i % 2 === 0 ? "sm:border-r sm:border-tan/14 md:border-r" : ""
            } ${i >= ITEMS.length - 2 ? "sm:border-b-0" : ""}`}
          >
            <div className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl border border-green/14 bg-white text-green shadow-[0_2px_8px_rgba(30,22,16,.06)]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {item.path}
              </svg>
            </div>
            <div>
              <div className="font-heading text-base font-semibold leading-[1.15] tracking-[.02em] text-brown">
                {item.title}
              </div>
              <div className="mt-0.5 font-body text-xs font-semibold text-ink-soft">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
