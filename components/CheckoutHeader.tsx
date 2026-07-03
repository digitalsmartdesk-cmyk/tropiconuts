import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/base-path";

export default function CheckoutHeader() {
  return (
    <header className="border-b border-rule bg-cream/96">
      <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-[16px] sm:h-18 sm:px-7 md:px-10">
        <Link href="/">
          <Image
            src={withBasePath("/assets/tropico/logo.png")}
            alt="Tropico Nuts"
            width={1242}
            height={243}
            className="h-10 w-auto sm:h-[50px]"
            priority
          />
        </Link>
        <div className="hidden items-center gap-2 font-body text-[13px] font-bold text-ink-soft sm:flex">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-green">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          Secure Checkout · SSL Encrypted
        </div>
      </div>
    </header>
  );
}
