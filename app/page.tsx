"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const VALUE_PROPS = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      </svg>
    ),
    title: "Build your profile",
    description:
      "Create a professional profile that showcases your experience, skills, and what makes you a standout house manager.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
        />
      </svg>
    ),
    title: "Practice interviews",
    description:
      "Prepare with the exact questions families and recruiters ask, plus insider tips on what strong answers look like.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
        />
      </svg>
    ),
    title: "Know your market",
    description:
      "See real salary data, open roles in your area, and what families are actually looking for in a house manager.",
  },
];

export default function HomePage() {
  const [showTokenInput, setShowTokenInput] = useState(false);
  const [token, setToken] = useState("");
  const router = useRouter();

  function handleTokenSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = token.trim();
    if (trimmed) {
      router.push(`/prep?t=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-hum-sand/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl text-forest tracking-tight">
              HUM
            </span>
            <span className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider">
              Career Prep
            </span>
          </div>
          <Link
            href="/get-link"
            className="text-sm font-medium text-terra-clay hover:text-terra-hover transition-colors"
          >
            Sign in
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-16 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-hum-charcoal leading-tight animate-entrance">
            Everything you need to land
            <br className="hidden sm:block" /> a house manager job.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-hum-body leading-relaxed max-w-xl mx-auto animate-entrance delay-1">
            Free career prep tools built by the team that places top house
            managers.
          </p>

          {/* Market stat */}
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 bg-hum-white rounded-full shadow-hum-sm border border-hum-sand/60 animate-entrance delay-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
            </span>
            <span className="text-sm font-medium text-hum-charcoal">
              22,000+ open roles nationally
            </span>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center gap-4 animate-entrance delay-3">
            <Link
              href="/get-link"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm rounded-full transition-colors shadow-hum-md hover:shadow-hum-lg"
            >
              Get Started Free
            </Link>
            <button
              onClick={() => setShowTokenInput(!showTokenInput)}
              className="text-sm text-hum-gray hover:text-terra-clay transition-colors"
            >
              Already have a link? Enter it here
            </button>
          </div>

          {/* Token input */}
          {showTokenInput && (
            <form
              onSubmit={handleTokenSubmit}
              className="mt-4 max-w-sm mx-auto flex gap-2 animate-fade"
            >
              <input
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste your token here"
                className="flex-1 px-4 py-2.5 text-sm bg-hum-white border border-hum-sand rounded-full focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay text-hum-charcoal placeholder:text-hum-gray/60"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-terra-clay hover:bg-terra-hover text-white text-sm font-semibold rounded-full transition-colors"
              >
                Go
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Value Prop Cards */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5">
          {VALUE_PROPS.map((prop, i) => (
            <div
              key={prop.title}
              className={`bg-hum-white rounded-2xl border border-hum-sand/60 shadow-hum-sm p-6 sm:p-7 hover:shadow-hum-md transition-shadow animate-entrance delay-${i + 4}`}
            >
              <div className="w-11 h-11 rounded-xl bg-terra-light flex items-center justify-center text-terra-clay mb-4">
                {prop.icon}
              </div>
              <h3 className="font-display text-lg text-hum-charcoal mb-2">
                {prop.title}
              </h3>
              <p className="text-sm text-hum-body leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-hum-sand/50 py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg text-forest">HUM</span>
            <span className="text-xs text-hum-gray">
              &middot; hum.house
            </span>
          </div>
          <p className="text-xs text-hum-gray">
            &copy; {new Date().getFullYear()} HUM. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
