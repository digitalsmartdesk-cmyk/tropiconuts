import type { Metadata } from "next";
import Header from "@/components/Header";
import LoginForm from "@/components/LoginForm";
import MiniFooter from "@/components/MiniFooter";

export const metadata: Metadata = {
  title: "Sign In — Tropico Nuts",
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="grid grid-cols-1 md:grid-cols-2 md:min-h-[calc(100vh-80px)]">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-brown px-14 py-16 text-cream md:flex">
          <div
            className="pointer-events-none absolute inset-0 opacity-[.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(250,245,236,.1) 0 2px, transparent 2px 28px)",
            }}
          />
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-2.5 font-body text-[11px] font-extrabold uppercase tracking-[.26em] text-gold-soft">
              <span className="h-0.5 w-6 rounded-sm bg-gold-soft" />
              Tropico Nuts account
            </div>
            <h2 className="font-heading text-[38px] font-bold uppercase leading-none tracking-[.04em] lg:text-[50px]">
              Snack smarter. <span className="text-green-soft">Snack bolder.</span>
            </h2>
            <p className="mt-4 max-w-[360px] font-body text-[15px] font-medium leading-[1.7] text-cream/72">
              Sign in to track orders, reorder your favourite packs in one tap, save delivery
              addresses, and get early access to new flavour launches.
            </p>
            <div className="mt-12 flex gap-8">
              {[
                { n: "25", l: "Bold flavours" },
                { n: "4.8★", l: "Avg rating" },
                { n: "0", l: "Preservatives" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-heading text-3xl font-semibold leading-none text-gold-soft">{s.n}</div>
                  <div className="mt-1 font-body text-[10px] font-bold uppercase tracking-[.16em] text-cream/60">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="relative z-10 border-l-[3px] border-green pl-4 font-body text-[15px] font-semibold italic leading-[1.6] text-cream/72">
            &ldquo;Roasted not fried. Bold flavours. Guilt-free snacking — finally.&rdquo;
          </p>
        </div>

        <div className="flex items-center justify-center px-6 py-11 sm:px-8 md:px-11">
          <LoginForm />
        </div>
      </main>
      <MiniFooter />
    </>
  );
}
