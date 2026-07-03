"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const EyeIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default function LoginForm() {
  const [tab, setTab] = useState<"signin" | "register">("signin");
  const [showSignInPw, setShowSignInPw] = useState(false);
  const [showRegPw, setShowRegPw] = useState(false);
  const router = useRouter();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push("/account");
  };

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-8 flex gap-1 rounded-[20px] bg-green/8 p-1">
        <button
          onClick={() => setTab("signin")}
          className={`flex-1 rounded-2xl px-4.5 py-2.5 font-body text-sm font-extrabold transition-all ${
            tab === "signin" ? "bg-white text-green-deep shadow-[0_2px_10px_-4px_rgba(30,22,16,.18)]" : "text-ink-soft"
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => setTab("register")}
          className={`flex-1 rounded-2xl px-4.5 py-2.5 font-body text-sm font-extrabold transition-all ${
            tab === "register" ? "bg-white text-green-deep shadow-[0_2px_10px_-4px_rgba(30,22,16,.18)]" : "text-ink-soft"
          }`}
        >
          Create Account
        </button>
      </div>

      {tab === "signin" ? (
        <div>
          <div className="mb-6.5">
            <div className="mb-2 font-body text-[11px] font-extrabold uppercase tracking-[.24em] text-green">
              Welcome back
            </div>
            <h1 className="font-heading text-[26px] font-semibold uppercase leading-[1.05] tracking-[.04em] sm:text-[32px]">
              Good to see you.
            </h1>
            <p className="mt-1.5 font-body text-[13px] font-semibold text-ink-soft">
              New to Tropico Nuts?{" "}
              <button type="button" onClick={() => setTab("register")} className="font-extrabold text-green-deep underline underline-offset-2">
                Create a free account
              </button>
            </p>
          </div>
          <button
            type="button"
            className="mb-4.5 flex w-full items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-rule-strong bg-white px-4.5 py-3.5 font-body text-sm font-bold text-ink transition-all hover:border-green hover:shadow-[0_4px_12px_-6px_rgba(30,22,16,.2)]"
          >
            <GoogleIcon />
            Continue with Google
          </button>
          <div className="mb-4.5 flex items-center gap-3">
            <span className="h-px flex-1 bg-rule" />
            <span className="whitespace-nowrap font-body text-[11px] font-bold uppercase tracking-[.16em] text-ink-soft">
              or sign in with email
            </span>
            <span className="h-px flex-1 bg-rule" />
          </div>
          <form onSubmit={submit}>
            <div className="mb-3.5 flex flex-col gap-1.5">
              <label className="font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                Email address
              </label>
              <input
                type="email"
                defaultValue="sneha.k@gmail.com"
                placeholder="you@example.com"
                className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
              />
            </div>
            <div className="mb-3.5 flex flex-col gap-1.5">
              <label className="flex items-center justify-between font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                Password
                <a href="#" className="font-body text-[11px] font-semibold normal-case tracking-normal text-ink-soft">
                  Forgot?
                </a>
              </label>
              <div className="relative">
                <input
                  type={showSignInPw ? "text" : "password"}
                  defaultValue="password123"
                  placeholder="Your password"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm py-3.5 pl-3.5 pr-11 font-body text-sm font-semibold text-ink outline-none transition-all focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
                />
                <button
                  type="button"
                  onClick={() => setShowSignInPw((s) => !s)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 p-1 ${showSignInPw ? "text-green" : "text-ink-soft"}`}
                >
                  <EyeIcon />
                </button>
              </div>
            </div>
            <div className="mb-5 flex items-center gap-2.5">
              <input type="checkbox" id="remember" defaultChecked className="h-[17px] w-[17px] accent-green" />
              <label htmlFor="remember" className="font-body text-[13px] font-semibold text-ink-soft">
                Keep me signed in for 30 days
              </label>
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-[20px] bg-green px-5.5 py-4 font-body text-sm font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep"
            >
              Sign In →
            </button>
          </form>
          <div className="mt-6 flex justify-center gap-5.5 border-t border-rule pt-5">
            <span className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold text-ink-soft">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-green">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              256-bit SSL
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold text-ink-soft">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-green">
                <path d="m9 12 2 2 4-4" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              We never share your data
            </span>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6.5">
            <div className="mb-2 font-body text-[11px] font-extrabold uppercase tracking-[.24em] text-green">
              New to Tropico Nuts
            </div>
            <h1 className="font-heading text-[26px] font-semibold uppercase leading-[1.05] tracking-[.04em] sm:text-[32px]">
              Create account.
            </h1>
            <p className="mt-1.5 font-body text-[13px] font-semibold text-ink-soft">
              Already have an account?{" "}
              <button type="button" onClick={() => setTab("signin")} className="font-extrabold text-green-deep underline underline-offset-2">
                Sign in instead
              </button>
            </p>
          </div>
          <button
            type="button"
            className="mb-4.5 flex w-full items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-rule-strong bg-white px-4.5 py-3.5 font-body text-sm font-bold text-ink transition-all hover:border-green hover:shadow-[0_4px_12px_-6px_rgba(30,22,16,.2)]"
          >
            <GoogleIcon />
            Continue with Google
          </button>
          <div className="mb-4.5 flex items-center gap-3">
            <span className="h-px flex-1 bg-rule" />
            <span className="whitespace-nowrap font-body text-[11px] font-bold uppercase tracking-[.16em] text-ink-soft">
              or register with email
            </span>
            <span className="h-px flex-1 bg-rule" />
          </div>
          <form onSubmit={submit}>
            <div className="mb-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                  First name
                </label>
                <input
                  type="text"
                  placeholder="Sneha"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                  Last name
                </label>
                <input
                  type="text"
                  placeholder="Kulkarni"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
                />
              </div>
            </div>
            <div className="mb-3.5 flex flex-col gap-1.5">
              <label className="font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm px-3.5 py-3.5 font-body text-sm font-semibold text-ink outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
              />
            </div>
            <div className="mb-3.5 flex flex-col gap-1.5">
              <label className="font-body text-[11px] font-extrabold uppercase tracking-[.18em] text-tan-deep">
                Password
              </label>
              <div className="relative">
                <input
                  type={showRegPw ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  className="w-full rounded-[10px] border-[1.5px] border-rule bg-cream-warm py-3.5 pl-3.5 pr-11 font-body text-sm font-semibold text-ink outline-none focus:border-green focus:bg-white focus:shadow-[0_0_0_4px_rgba(61,139,55,.1)]"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPw((s) => !s)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 p-1 ${showRegPw ? "text-green" : "text-ink-soft"}`}
                >
                  <EyeIcon />
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="mt-1.5 flex w-full items-center justify-center gap-2.5 rounded-[20px] bg-green px-5.5 py-4 font-body text-sm font-extrabold text-white shadow-[0_12px_28px_-10px_rgba(61,139,55,.5)] transition-all hover:-translate-y-0.5 hover:bg-green-deep"
            >
              Create Account →
            </button>
          </form>
          <p className="mt-4.5 text-center font-body text-xs font-medium leading-[1.6] text-ink-soft">
            By creating an account you agree to Tropico Nuts&apos;{" "}
            <a href="#" className="font-bold text-green-deep">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="font-bold text-green-deep">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}
