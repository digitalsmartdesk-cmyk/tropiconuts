import Link from "next/link";

export type Crumb = { label: string; href?: string };

export default function PageHero({
  crumbs,
  title,
  subtitle,
  meta,
}: {
  crumbs: Crumb[];
  title: string;
  subtitle: string;
  meta?: { value: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-brown py-9 text-cream sm:py-11 md:py-14">
      <div
        className="pointer-events-none absolute inset-0 opacity-[.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(250,245,236,.1) 0 2px, transparent 2px 28px)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-[18px] sm:px-7 md:px-10">
        <div className="mb-4 flex items-center gap-2.5 font-body text-[11px] font-bold uppercase tracking-[.18em] text-cream/60 sm:mb-4.5">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2.5">
              {i > 0 && <span className="opacity-50">›</span>}
              {c.href ? (
                <Link href={c.href} className="hover:text-gold-soft">
                  {c.label}
                </Link>
              ) : (
                <span className={i === crumbs.length - 1 ? "text-gold-soft" : ""}>{c.label}</span>
              )}
            </span>
          ))}
        </div>
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-heading text-[28px] font-bold uppercase leading-none tracking-[.04em] text-cream sm:text-[38px] md:text-[52px]">
              {title}
            </h1>
            <p className="mt-2.5 max-w-[480px] font-body text-sm font-medium text-cream/72 sm:mt-3 sm:text-base">
              {subtitle}
            </p>
          </div>
          {meta && (
            <div className="flex gap-5 sm:gap-9">
              {meta.map((m) => (
                <div key={m.label} className="text-center">
                  <strong className="block font-heading text-2xl font-semibold text-gold-soft sm:text-[28px]">
                    {m.value}
                  </strong>
                  <span className="font-body text-[10px] font-bold uppercase tracking-[.2em] text-cream/60">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
