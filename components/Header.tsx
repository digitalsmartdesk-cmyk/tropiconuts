"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { withBasePath } from "@/lib/base-path";

export type NavKey = "home" | "shop" | "about" | "recipes" | "contact";

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "shop", label: "Shop", href: "/shop" },
  { key: "about", label: "About", href: "#" },
  { key: "recipes", label: "Recipes", href: "#" },
  { key: "contact", label: "Contact", href: "#" },
];

export default function Header({ active, userName }: { active?: NavKey; userName?: string }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  };

  const close = () => {
    setOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rule bg-cream/94 backdrop-blur-md backdrop-saturate-150">
        <div className="mx-auto grid h-16 max-w-[1200px] grid-cols-[1fr_auto] items-center gap-6 px-[18px] sm:h-[70px] sm:px-7 md:h-20 md:grid-cols-[1fr_auto_1fr] md:px-10">
          <Link href="/" className="block">
            <Image
              src={withBasePath("/assets/tropico/logo.png")}
              alt="Tropico Nuts — Premium Cashews & Nuts"
              width={1242}
              height={243}
              className="h-11 w-auto sm:h-14"
              priority
            />
          </Link>

          <nav className="hidden justify-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`relative py-1.5 font-body text-sm font-bold tracking-[.02em] text-ink after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-[2.5px] after:rounded-sm after:bg-green after:content-[''] hover:after:block ${
                  active === item.key ? "after:block" : "after:hidden"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-4">
            {userName ? (
              <Link
                href="/account"
                className="hidden items-center gap-2 rounded-full border border-rule bg-white py-1 pl-1 pr-3 md:flex"
              >
                <span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-green font-heading text-[13px] font-semibold text-white">
                  {userName.charAt(0)}
                </span>
                <span className="font-body text-[13px] font-extrabold text-ink">{userName}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden text-[13px] font-bold text-ink-soft hover:text-green md:block"
              >
                Sign in
              </Link>
            )}
            {!userName && (
              <button
                aria-label="Search"
                className="grid h-[38px] w-[38px] place-items-center rounded-full text-ink transition-colors hover:bg-green/10"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>
            )}
            <button aria-label="Cart" className="relative grid h-[38px] w-[38px] place-items-center rounded-full text-ink transition-colors hover:bg-green/10">
              <svg width="17" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 7h12l-1.2 11a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              {count > 0 && (
                <span className="absolute right-[3px] top-[3px] grid h-4 min-w-4 place-items-center rounded-full bg-green px-1 font-body text-[10px] font-extrabold text-white">
                  {count}
                </span>
              )}
            </button>
            <button
              aria-label="Menu"
              aria-expanded={open}
              onClick={toggle}
              className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md p-2 md:hidden ${open ? "open" : ""}`}
            >
              <span className={`block h-0.5 w-full rounded-full bg-ink transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-0.5 w-full rounded-full bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-full rounded-full bg-ink transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col gap-0 overflow-y-auto bg-cream/97 px-6 py-7 backdrop-blur-md sm:top-[70px]">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={close}
              className="flex items-center justify-between border-b border-rule py-3.5 font-heading text-[28px] font-medium tracking-[.04em] text-ink after:font-body after:text-base after:text-green after:content-['→']"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-7 flex gap-3">
            <Link
              href="/shop"
              onClick={close}
              className="flex-1 rounded-[20px] bg-green py-3.5 text-center font-body text-sm font-extrabold text-white"
            >
              Shop Now →
            </Link>
            <Link
              href="/login"
              onClick={close}
              className="flex-1 rounded-[20px] border-2 border-brown py-3.5 text-center font-body text-sm font-extrabold text-brown"
            >
              {userName ? "Sign out" : "Sign in"}
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
