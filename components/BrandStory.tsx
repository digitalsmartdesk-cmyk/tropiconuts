import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

export default function BrandStory() {
  return (
    <section className="bg-cream-warm py-13 sm:py-17 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-11 px-[18px] sm:px-7 md:grid-cols-2 md:gap-18 md:px-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-video md:aspect-[4/5]">
          <Image
            src={withBasePath("/assets/tropico/masala-nut-mix.jpg")}
            alt="Tropico Nuts Masala Nut Mix"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute -bottom-3.5 -right-1.5 z-[2] grid h-[88px] w-[88px] place-items-center rounded-full bg-green p-3.5 text-center shadow-[0_8px_24px_rgba(61,139,55,.4)] sm:-bottom-4.5 sm:-right-2.5 sm:h-[110px] sm:w-[110px] sm:p-4.5 md:-bottom-7 md:-right-7 md:h-[148px] md:w-[148px] md:p-7">
            <div>
              <div className="font-heading text-2xl font-bold leading-none text-white sm:text-[30px] md:text-[38px]">
                25
              </div>
              <div className="mt-1 font-body text-[9px] font-extrabold uppercase tracking-[.2em] text-white/85">
                Bold flavours
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-3.5 text-tan">
            <span className="font-body text-[11px] font-extrabold uppercase tracking-[.28em] text-green">
              Our story
            </span>
            <span className="h-0.5 w-7 rounded-sm bg-current" />
          </div>
          <h2 className="my-3 text-[28px] uppercase leading-[1.06] tracking-[.04em] sm:text-[34px] md:my-6 md:text-[44px]">
            Bold flavours. Real ingredients.
          </h2>
          <p className="mb-4 text-sm font-medium leading-[1.75] text-ink-soft first-letter:float-left first-letter:pr-2.5 first-letter:pt-1.5 first-letter:font-heading first-letter:text-[44px] first-letter:font-bold first-letter:leading-[.88] first-letter:text-green sm:text-[15px] md:first-letter:text-[52px]">
            Tropico Nuts started with one belief — that a great snack shouldn&apos;t ask you to
            choose between taste and health. We source premium whole cashews, almonds, pistachios
            and peanuts, then season them with real ingredients: actual honey, real cheese, ground
            spices, fresh herbs.
          </p>
          <p className="mb-4 text-sm font-medium leading-[1.75] text-ink-soft sm:text-[15px]">
            Every pack is roasted, never fried. Every flavour is crafted to be bold enough that you
            keep coming back, and clean enough that you feel good about it. No artificial colours,
            no preservatives, no compromise. Just a resealable pack of something genuinely worth
            snacking on.
          </p>
          <a
            href="#"
            className="mt-3 inline-flex items-center gap-2.5 rounded-[20px] bg-brown px-6 py-3.5 font-body text-sm font-extrabold text-cream transition-colors hover:bg-brown-mid"
          >
            Read our story →
          </a>
        </div>
      </div>
    </section>
  );
}
