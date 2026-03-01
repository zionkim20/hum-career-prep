"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";

/* ─── Sub-checklist items ─── */

interface PresenceItem {
  id: string;
  title: string;
  explanation: string;
  actionLabel?: string;
  actionUrl?: string;
}

const PRESENCE_ITEMS: PresenceItem[] = [
  {
    id: "google_yourself",
    title: "Google yourself",
    explanation:
      "Open an incognito/private browser window and search your full name. Look at the first two pages of results. This is exactly what families see when they search for you — and they will search for you. Note anything surprising, outdated, or unprofessional.",
    actionLabel: "Search Google",
    actionUrl: "https://www.google.com/",
  },
  {
    id: "facebook_privacy",
    title: "Review Facebook & Instagram privacy settings",
    explanation:
      "Set your Facebook profile to \"Friends Only\" and review what's visible to the public. Check Instagram's privacy settings too. Families don't need to see your personal posts — but they will check, and public photos from five years ago can create the wrong impression.",
    actionLabel: "Facebook Privacy Settings",
    actionUrl: "https://www.facebook.com/settings?tab=privacy",
  },
  {
    id: "public_profiles",
    title: "Check what's visible on public profiles",
    explanation:
      "Visit your profiles on any platform while logged out (or in incognito mode). This includes LinkedIn, Twitter/X, TikTok, and any other social accounts. What a stranger sees is what your next employer sees. Make sure the public view represents you professionally.",
  },
  {
    id: "archive_content",
    title: "Remove or archive unprofessional content",
    explanation:
      "Go through your public posts, tagged photos, and comments. Archive or delete anything that doesn't align with the professional image you want to project. This includes political rants, party photos, complaints about past employers, or anything you wouldn't want a family to see during their decision-making process.",
  },
  {
    id: "consider_linkedin",
    title: "Consider creating a LinkedIn profile",
    explanation:
      "If you don't have a LinkedIn profile, consider creating a basic one. It doesn't need to be elaborate — just your name, a professional photo, a headline like \"Experienced House Manager,\" and a brief summary. When families Google you, a professional LinkedIn profile showing up is a strong positive signal.",
    actionLabel: "Create LinkedIn Profile",
    actionUrl: "https://www.linkedin.com/in/",
  },
  {
    id: "google_phone",
    title: "Google your phone number",
    explanation:
      "Search your phone number in quotes on Google. You may be surprised what's linked to it — old Craigslist ads, business listings, or data broker sites. Families who have your number (from your application) may search it. Clean up anything you can, and consider opting out of data broker sites.",
    actionLabel: "Search Google",
    actionUrl: "https://www.google.com/",
  },
  {
    id: "review_email",
    title: "Review your email address",
    explanation:
      "Does your email address look professional? firstname.lastname@gmail.com reads very differently than partygirl2003@hotmail.com. If your current email doesn't present well, create a simple professional one. This is often the very first thing a family sees in your application.",
  },
];

/* ─── Page component ─── */

export default function OnlinePresencePage() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(
    {}
  );
  const [saving, setSaving] = useState(false);
  const [stepCompleted, setStepCompleted] = useState(false);

  // Load saved items on mount — merge localStorage + server state
  useEffect(() => {
    // Check localStorage first (fast, offline-capable)
    const saved = localStorage.getItem("hum_online_presence_items");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCheckedItems(parsed);
        const count = Object.values(parsed).filter(Boolean).length;
        if (count >= 5) setStepCompleted(true);
      } catch {
        // Invalid data, ignore
      }
    }

    // Also check server-persisted completion status
    async function checkServerCompletion() {
      try {
        const res = await fetch("/api/market-update", { method: "GET" });
        if (res.ok) {
          const data = await res.json();
          if (data.checklist_progress?.step_6 === "completed") {
            setStepCompleted(true);
          }
        }
      } catch {
        // Not authenticated or Supabase not configured — ignore
      }
    }
    checkServerCompletion();
  }, []);

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleItem = useCallback(
    async (itemId: string) => {
      const updated = { ...checkedItems, [itemId]: !checkedItems[itemId] };
      setCheckedItems(updated);

      // Persist to localStorage immediately
      localStorage.setItem(
        "hum_online_presence_items",
        JSON.stringify(updated)
      );

      const newCount = Object.values(updated).filter(Boolean).length;
      const isNowComplete = newCount >= 5;

      if (isNowComplete && !stepCompleted) {
        setStepCompleted(true);
      } else if (!isNowComplete && stepCompleted) {
        setStepCompleted(false);
      }

      // Persist to server
      setSaving(true);
      try {
        // Save item-level data
        await fetch("/api/checklist/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ step: 6, items: updated }),
        });

        // If newly complete, persist step completion
        if (isNowComplete && !stepCompleted) {
          await fetch("/api/checklist/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ step: 6 }),
          });
        }
      } catch {
        // Silently fail — localStorage is the primary store
      } finally {
        setSaving(false);
      }
    },
    [checkedItems, stepCompleted]
  );

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center">
              <span className="text-white text-xs font-semibold tracking-wide">
                H
              </span>
            </div>
            <span className="font-display text-hum-charcoal text-lg">HUM</span>
          </div>
          <Link
            href="/prep"
            className="text-sm text-hum-gray hover:text-terra-clay transition-colors flex items-center gap-1.5"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
            Back to Checklist
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-8 pb-20">
        {/* Page header */}
        <div className="animate-entrance delay-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-warning/10 border-2 border-warning/30 flex items-center justify-center">
              <span className="text-warning font-bold text-sm">6</span>
            </div>
            <span className="text-xs font-semibold text-warning uppercase tracking-wide">
              Step 6 of 8
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-forest leading-tight mt-3">
            Clean Up Your Online Presence
          </h1>
          <p className="text-hum-body mt-3 text-[15px] leading-relaxed max-w-2xl">
            Your online presence is your silent reference letter. Before a family
            even picks up the phone, they&apos;ve already formed a first
            impression based on what they find online.
          </p>
        </div>

        {/* Stat callout */}
        <div className="mt-6 animate-entrance delay-2">
          <div className="bg-gradient-to-br from-forest via-forest to-[#243f3e] rounded-2xl p-6 sm:p-7 relative overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-[0.07]"
              style={{
                background:
                  "radial-gradient(circle, #A67C64, transparent 70%)",
              }}
            />
            <div className="relative flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <svg
                  className="w-8 h-8 text-terra-clay"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl text-hum-white">
                  87%
                </p>
                <p className="text-hum-white/80 text-sm mt-1 leading-relaxed">
                  of families Google candidates before the first interview.
                  That&apos;s not a guess — it&apos;s a pattern HUM sees
                  consistently across thousands of placements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-8 animate-entrance delay-3">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-hum-charcoal">
              {checkedCount} of {PRESENCE_ITEMS.length} items reviewed
            </p>
            {saving && (
              <p className="text-xs text-hum-gray animate-pulse">Saving...</p>
            )}
            {stepCompleted && !saving && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Step Complete
              </span>
            )}
          </div>
          <div className="w-full h-2 bg-hum-sand/40 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${(checkedCount / PRESENCE_ITEMS.length) * 100}%`,
                background:
                  checkedCount >= 5
                    ? "#5A8A6A"
                    : checkedCount > 0
                      ? "#A67C64"
                      : "transparent",
              }}
            />
          </div>
          <p className="text-xs text-hum-gray mt-1.5">
            Complete 5 or more items to finish this step
          </p>
        </div>

        {/* Checklist items */}
        <div className="mt-8 space-y-4">
          {PRESENCE_ITEMS.map((item, idx) => {
            const isChecked = !!checkedItems[item.id];
            return (
              <div
                key={item.id}
                className={`animate-entrance delay-${Math.min(idx + 4, 12)}`}
              >
                <div
                  className={`bg-hum-white rounded-2xl border transition-all duration-300 ${
                    isChecked
                      ? "border-success/30 shadow-hum-sm"
                      : "border-hum-sand/60 shadow-hum-md hover:shadow-hum-lg"
                  }`}
                >
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleItem(item.id)}
                        className={`flex-shrink-0 mt-0.5 w-6 h-6 rounded-lg border-2 transition-all duration-200 flex items-center justify-center ${
                          isChecked
                            ? "bg-success border-success"
                            : "border-hum-sand hover:border-terra-clay"
                        }`}
                        aria-label={`Mark "${item.title}" as ${isChecked ? "incomplete" : "complete"}`}
                      >
                        {isChecked && (
                          <svg
                            className="w-3.5 h-3.5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={3}
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 12.75l6 6 9-13.5"
                            />
                          </svg>
                        )}
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-semibold text-base transition-colors duration-200 ${
                            isChecked ? "text-success" : "text-hum-charcoal"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed transition-opacity duration-200 ${
                            isChecked
                              ? "text-hum-gray/70"
                              : "text-hum-body"
                          }`}
                        >
                          {item.explanation}
                        </p>

                        {/* Action link */}
                        {item.actionUrl && (
                          <a
                            href={item.actionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 mt-3 text-sm font-medium transition-colors ${
                              isChecked
                                ? "text-success/70 hover:text-success"
                                : "text-terra-clay hover:text-terra-hover"
                            }`}
                          >
                            {item.actionLabel}
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                              />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Completion section */}
        <div className="mt-12 text-center">
          <div
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-500 ${
              stepCompleted
                ? "bg-success/10 text-success border border-success/20"
                : "bg-hum-sand/40 text-hum-gray border border-hum-sand"
            }`}
          >
            {stepCompleted ? (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Step 6 Complete
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {checkedCount} of 5 required items checked
              </>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/prep"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-terra-clay text-white font-semibold text-sm hover:bg-terra-hover transition-colors shadow-hum-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
              Back to Checklist
            </Link>
            <Link
              href="/prep/what-families-want"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-hum-sand text-hum-body font-semibold text-sm hover:bg-hum-cream/50 transition-colors"
            >
              Next: What Families Want
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
