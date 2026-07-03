import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/base-path";

export default function Footer() {
  return (
    <footer className="bg-footer pt-18 text-cream/65">
      <div className="mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <div className="grid grid-cols-1 gap-7 pb-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] md:gap-11">
          <div className="sm:col-span-2 md:col-span-1">
            <Image
              src={withBasePath("/assets/tropico/logo.png")}
              alt="Tropico Nuts"
              width={1242}
              height={243}
              className="h-13 w-auto rounded-lg bg-cream px-3 py-2"
            />
            <p className="mt-4.5 max-w-[270px] text-[13px] font-medium leading-[1.7] text-cream/65">
              Premium cashews &amp; nuts — roasted not fried, zero preservatives, bold flavours. Shipped
              pan-India.
            </p>
            <div className="mt-5.5 flex gap-2.5">
              {[
                { label: "Instagram", d: "M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-[34px] w-[34px] place-items-center rounded-full border border-cream/18 text-cream/65 transition-colors hover:border-green hover:bg-green hover:text-white"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                  </svg>
                </a>
              ))}
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-[34px] w-[34px] place-items-center rounded-full border border-cream/18 text-cream/65 transition-colors hover:border-green hover:bg-green hover:text-white"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 22v-8h3l.5-4H13V7.5c0-1.2.4-2 2-2h2V2.2C16.6 2.1 15.4 2 14 2c-3 0-5 1.8-5 5v3H6v4h3v8h4Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="grid h-[34px] w-[34px] place-items-center rounded-full border border-cream/18 text-cream/65 transition-colors hover:border-green hover:bg-green hover:text-white"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-3-.3-4.5-.8-5.2-.5-.7-1.3-1-2.2-1.1C17 5.5 12 5.5 12 5.5s-5 0-7 .2c-.9 0-1.7.4-2.2 1.1C2.3 7.5 2 9 2 12s.3 4.5.8 5.2c.5.7 1.3 1 2.2 1.1 2 .2 7 .2 7 .2s5 0 7-.2c.9 0 1.7-.4 2.2-1.1.5-.7.8-2.2.8-5.2Zm-12 3V9l5 3-5 3Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="WhatsApp"
                className="grid h-[34px] w-[34px] place-items-center rounded-full border border-cream/18 text-cream/65 transition-colors hover:border-green hover:bg-green hover:text-white"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4A10 10 0 0 0 4 16l-1 5 5-1A10 10 0 1 0 20 4Zm-8 17a8 8 0 0 1-4.3-1.2l-.3-.2-3 .7.8-3-.2-.3A8 8 0 1 1 12 21Zm4.6-5.6c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8 1-.1.1-.3.2-.5.1-1.5-.7-2.4-1.3-3.4-3-.3-.4.3-.4.7-1.3.1-.2 0-.4 0-.5 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4 0-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.4 3.8 3.4 1.4.6 1.9.6 2.6.5.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.5-.3Z" />
                </svg>
              </a>
            </div>
          </div>

          <FootCol
            heading="Shop"
            links={[
              { label: "All products", href: "/shop" },
              { label: "Healthy Snacking", href: "/shop" },
              { label: "Roasted Range", href: "/shop" },
              { label: "Gift hampers", href: "#" },
              { label: "Bulk orders", href: "#" },
            ]}
          />
          <FootCol
            heading="Company"
            links={[
              { label: "Our story", href: "#" },
              { label: "Our process", href: "#" },
              { label: "Press & media", href: "#" },
              { label: "Careers", href: "#" },
              { label: "Wholesale", href: "#" },
            ]}
          />
          <FootCol
            heading="Help"
            links={[
              { label: "Track your order", href: "/track" },
              { label: "Shipping & returns", href: "#" },
              { label: "FAQ", href: "#" },
              { label: "Contact us", href: "#" },
              { label: "Storage tips", href: "#" },
            ]}
          />
          <FootCol
            heading="Account"
            links={[
              { label: "Sign in", href: "/login" },
              { label: "My account", href: "/account" },
              { label: "Track order", href: "/track" },
              { label: "Wishlist", href: "#" },
              { label: "Checkout", href: "/checkout" },
            ]}
          />
        </div>

        <div className="flex flex-col items-center gap-2.5 border-t border-cream/10 py-5.5 text-center text-xs font-medium text-cream/40 sm:flex-row sm:justify-between sm:text-left">
          <div>
            © 2026 Tropico Nuts Pvt Ltd. All rights reserved. · <a href="#" className="hover:text-white">Privacy</a> ·{" "}
            <a href="#" className="hover:text-white">Terms</a> · FSSAI Lic. 10016011004126 · 100% Veg
          </div>
          <div className="flex items-center gap-2.5">
            {["UPI", "VISA", "RUPAY", "COD"].map((p) => (
              <span key={p} className="rounded border border-cream/14 px-2.5 py-1 text-[10px] font-bold tracking-[.1em]">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="mb-5 font-heading text-[13px] font-semibold uppercase tracking-[.2em] text-gold-soft">
        {heading}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-[13px] font-medium text-cream/65 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
