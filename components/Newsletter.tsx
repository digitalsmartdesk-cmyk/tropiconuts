"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      setMessage("You're in! Check your inbox for your ₹100 off code.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Try again.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-green-deep py-13 text-cream sm:py-14 md:py-20">
      <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-cream/4" />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-[18px] sm:px-7 md:grid-cols-[1.1fr_.9fr] md:gap-14 md:px-10">
        <div>
          <div className="flex items-center gap-3.5 text-gold-soft">
            <span className="font-body text-[11px] font-extrabold uppercase tracking-[.28em] text-gold-soft">
              Stay in the loop
            </span>
            <span className="h-0.5 w-7 rounded-sm bg-gold-soft" />
          </div>
          <h2 className="my-2.5 text-[26px] uppercase leading-[1.06] tracking-[.04em] text-white sm:text-[32px] md:text-[40px]">
            New flavours, snack tips &amp; ₹100 off your first order.
          </h2>
          <p className="max-w-[460px] text-sm font-medium text-cream/78">
            One email a month. New product launches, nutritionist tips on smart snacking, and the
            occasional recipe that makes these packs even better. No spam, ever.
          </p>
        </div>
        <div>
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-1 rounded-[20px] bg-white/95 p-1.5 max-[600px]:flex-col max-[600px]:gap-2 max-[600px]:rounded-[14px] max-[600px]:p-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 border-0 bg-transparent px-4.5 py-3.5 font-body text-sm font-semibold text-ink outline-none placeholder:text-ink-soft max-[600px]:w-full max-[600px]:px-4 max-[600px]:py-3"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[15px] bg-green px-5.5 py-3.5 font-body text-[13px] font-extrabold text-white transition-colors hover:bg-green-deep disabled:opacity-70 max-[600px]:w-full max-[600px]:rounded-xl"
            >
              {status === "loading" ? "Subscribing…" : "Subscribe →"}
            </button>
          </form>
          <div className="mt-3 font-body text-xs font-medium text-cream/50">
            {message || "Unsubscribe any time. We respect your inbox."}
          </div>
        </div>
      </div>
    </section>
  );
}
