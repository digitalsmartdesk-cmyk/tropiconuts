import Link from "next/link";
import type { Crumb } from "./PageHero";

export default function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <div className="border-b border-rule bg-cream-warm">
      <div className="mx-auto flex max-w-[1200px] items-center gap-2.5 px-[18px] py-3.5 font-body text-xs font-bold uppercase tracking-[.14em] text-ink-soft sm:px-7 md:px-10">
        {crumbs.map((c, i) => (
          <span key={c.label} className="flex items-center gap-2.5">
            {i > 0 && <span className="opacity-50">›</span>}
            {c.href ? (
              <Link href={c.href} className="hover:text-green">
                {c.label}
              </Link>
            ) : (
              <span className={i === crumbs.length - 1 ? "text-green-deep" : ""}>{c.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
