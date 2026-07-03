const STEPS = [
  { label: "Cart", state: "done" as const },
  { label: "Details", state: "active" as const },
  { label: "Payment", state: "pending" as const },
  { label: "Done", state: "pending" as const },
];

export default function CheckoutSteps() {
  return (
    <div className="py-5 pb-8 sm:py-5 sm:pb-6 md:pb-8">
      <div className="flex items-center rounded-xl border border-rule bg-white p-3 sm:p-4 md:px-6 md:py-4">
        {STEPS.map((step, i) => (
          <div key={step.label} className="flex flex-1 items-center">
            <div className="flex items-center gap-3">
              <div
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 font-heading text-sm font-semibold ${
                  step.state === "done"
                    ? "border-green bg-green text-white"
                    : step.state === "active"
                      ? "border-brown bg-brown text-white"
                      : "border-rule text-ink-soft"
                }`}
              >
                {step.state === "done" ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M20 7 9 18l-5-5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <div className="hidden sm:block">
                <div className="font-body text-[10px] font-bold uppercase tracking-[.16em] text-ink-soft">
                  Step {i + 1}
                </div>
                <div
                  className={`font-heading text-sm font-semibold tracking-[.02em] ${
                    step.state === "pending" ? "text-ink-soft" : "text-ink"
                  }`}
                >
                  {step.label}
                </div>
              </div>
              <div className={`font-heading text-[13px] font-semibold sm:hidden ${step.state === "pending" ? "text-ink-soft" : "text-ink"}`}>
                {step.label}
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`mx-2 h-0.5 max-w-6 flex-1 rounded-sm sm:max-w-12 ${step.state === "done" ? "bg-green" : "bg-rule"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
