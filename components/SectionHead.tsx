export default function SectionHead({
  eyebrow,
  title,
  body,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-9 max-w-[640px] text-center sm:mb-14">
      <div className={`flex items-center justify-center gap-3.5 ${dark ? "text-gold-soft" : "text-tan"}`}>
        <span className="h-0.5 w-7 rounded-sm bg-current" />
        <span
          className={`font-body text-[11px] font-extrabold uppercase tracking-[.28em] ${
            dark ? "text-gold-soft" : "text-green"
          }`}
        >
          {eyebrow}
        </span>
        <span className="h-0.5 w-7 rounded-sm bg-current" />
      </div>
      <h2
        className={`my-3 text-[26px] uppercase leading-[1.08] tracking-[.04em] sm:text-[34px] md:text-[46px] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <p className={`mx-auto max-w-[540px] text-sm font-medium sm:text-base ${dark ? "text-cream/70" : "text-ink-soft"}`}>
        {body}
      </p>
    </div>
  );
}
