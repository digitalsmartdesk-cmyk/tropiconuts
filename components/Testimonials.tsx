import SectionHead from "./SectionHead";

const QUOTES = [
  {
    text: "The Berry Blast Mix is my desk snack of the year. I get antioxidants, crunch, a little sweetness from the cranberries — everything my 3pm slump needs. The resealable pack is perfect for portion control.",
    name: "Sneha Kulkarni",
    city: "Mumbai",
    initials: "SK",
  },
  {
    text: "The Peri Peri Nut Mix is genuinely spicy — not ‘spicy for a health food’ but actually bold. I’ve stopped buying chips. My kids have started stealing these from my bag, which is a problem and also a compliment.",
    name: "Arvind Rao",
    city: "Hyderabad",
    initials: "AR",
  },
  {
    text: "Cheese & Herb Cashews — I ordered one pack to try. I’ve now ordered six. The cheese is real, the herb flavour is balanced, and every cashew is whole and perfectly roasted. This is a dangerous product to have in the house.",
    name: "Pooja Mehta",
    city: "Bengaluru",
    initials: "PM",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-brown py-13 text-cream sm:py-17 md:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(61,139,55,.04) 0 2px, transparent 2px 32px)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <SectionHead
          eyebrow="Customer love"
          title="What snackers are saying"
          body="Over 3,000 five-star reviews and counting. Here are three of our favourites."
          dark
        />
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {QUOTES.map((q, i) => (
            <div
              key={q.name}
              className={`relative rounded-xl border border-cream/12 bg-white/6 p-7 sm:p-8 ${
                i === QUOTES.length - 1 ? "sm:col-span-2 md:col-span-1" : ""
              }`}
            >
              <span className="absolute left-5 top-1 font-heading text-[80px] font-bold leading-none text-gold-soft opacity-35">
                &ldquo;
              </span>
              <div className="relative mb-4 tracking-[2px] text-gold-soft text-[13px]">★★★★★</div>
              <blockquote className="relative mb-6 font-body text-base font-semibold italic leading-[1.6] text-cream">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 border-t border-cream/12 pt-4.5">
                <div className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-green font-heading text-base font-semibold text-white">
                  {q.initials}
                </div>
                <div>
                  <div className="font-body text-[13px] font-extrabold text-cream">{q.name}</div>
                  <div className="mt-0.5 font-body text-[11px] font-semibold tracking-[.06em] text-cream/60">
                    {q.city}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
