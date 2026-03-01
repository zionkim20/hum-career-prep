"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";

/* ─── Insight card data ─── */

interface InsightCard {
  id: string;
  number: number;
  title: string;
  paragraphs: string[];
  takeaway: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

const INSIGHTS: InsightCard[] = [
  {
    id: "proactive-ownership",
    number: 1,
    title: "#1 trait: Proactive ownership, not cleaning skills",
    paragraphs: [
      "When HUM asks families what they value most in a house manager, the answer is almost never \"cleaning ability.\" It's proactive ownership — the ability to see what needs to happen and do it without being asked. Families describe this as \"I shouldn't need to manage my house manager.\"",
      "In real interviews, the strongest candidates use language like \"I noticed the pantry rotation wasn't working, so I built a new system\" or \"I created a vendor schedule so nothing fell through the cracks.\" The weakest candidates say \"I did what they told me to do.\" That single difference — initiator versus executor — is what separates a house manager from a housekeeper.",
      "Think of it this way: a housekeeper follows a cleaning checklist. A house manager writes the checklist, updates it when seasons change, trains new staff on it, and notices when a product isn't working anymore — all without the homeowner ever having to bring it up.",
    ],
    takeaway:
      "Families don't hire house managers for their cleaning skills. They hire for the ability to own domains end-to-end without being managed.",
  },
  {
    id: "families-google-you",
    number: 2,
    title: "Families Google you before the first call",
    paragraphs: [
      "87% of families Google candidates before the first interview. That's not a guess — it's a pattern HUM sees consistently. Before a family even picks up the phone, they've already searched your name, looked at your social media, and formed a first impression.",
      "This means your online presence is your silent interview. An unprofessional Facebook profile, a public Instagram with questionable content, or even just the absence of any professional presence can cost you an opportunity before it starts. Families working with HUM are high-net-worth households — they value discretion and professionalism in every detail.",
      "The good news? You control this. A clean, professional online presence doesn't require a personal brand — it just requires intentionality. Step 6 of your career prep walks you through exactly what to check and what to clean up.",
    ],
    takeaway:
      "87% of families Google you before the first interview. Your online presence is your first impression — make it intentional.",
  },
  {
    id: "end-to-end-ownership",
    number: 3,
    title:
      "End-to-end ownership means meal planning → grocery → prep → cook → cleanup → leftovers",
    paragraphs: [
      "When a family says \"we need someone who can handle dinner,\" they don't mean cooking. They mean the entire chain: planning the week's meals based on the family's preferences and dietary needs, creating the grocery list, shopping (or coordinating delivery), prepping ingredients, cooking, plating, cleaning the kitchen afterward, and managing leftovers so nothing goes to waste.",
      "This applies to every domain in a household, not just the kitchen. Laundry isn't just washing clothes — it's sorting, treating stains, understanding garment care labels, pressing, organizing closets by season, and knowing when items need repair or replacement. Vendor management isn't just letting the landscaper in — it's scheduling, quality checking, negotiating, handling issues, and keeping the homeowner informed without burdening them.",
      "In HUM interviews, the question \"What does end-to-end dinner ownership mean to you?\" is designed to test exactly this. Candidates who describe only the cooking step reveal they think like task-doers. Candidates who walk through the full chain demonstrate the systems thinking that families actually need.",
    ],
    takeaway:
      "Every domain in a household has a full chain. Families need someone who owns the entire chain, not just the visible steps.",
  },
  {
    id: "confidentiality",
    number: 4,
    title: "Confidentiality is non-negotiable",
    paragraphs: [
      "Working in a private home means you see everything — family dynamics, financial decisions, personal struggles, daily routines, security systems, travel schedules. The families HUM works with are high-profile, high-net-worth households where a breach of confidentiality isn't just unprofessional — it can be genuinely dangerous.",
      "Confidentiality means never discussing your employer's personal life with friends, family, or especially on social media. It means not sharing photos of the home's interior. It means not mentioning where the family is traveling or when the house will be empty. It means that even after you leave a role, you maintain discretion about everything you witnessed.",
      "In interviews, families and recruiters assess this indirectly. They'll ask about past roles and listen for how much detail you reveal about former employers. Candidates who casually share specifics about a previous family's home, habits, or personal life are immediately flagged — because if you'll talk about them, you'll talk about us.",
    ],
    takeaway:
      "What you don't say about past employers tells families more about your character than what you do say. Discretion is your strongest reference.",
  },
  {
    id: "housekeeper-vs-house-manager",
    number: 5,
    title: "The difference between a housekeeper and a house manager",
    paragraphs: [
      "This is the most important distinction in the industry, and it's where many candidates unintentionally hold themselves back. A housekeeper maintains the physical cleanliness of a home. A house manager runs the entire household operation. Both are valuable — but they're fundamentally different roles with different expectations, responsibilities, and compensation.",
      "A house manager thinks in systems, not tasks. They don't wait to be told what needs doing — they build processes that prevent problems before they happen. They manage vendors, coordinate schedules, anticipate seasonal needs, handle emergencies independently, and ensure the homeowner never has to think about the operational side of their home.",
    ],
    takeaway:
      "If you want to be compensated and treated as a house manager, you need to think, communicate, and operate like one — not like a housekeeper who does extra tasks.",
    table: {
      headers: ["", "Housekeeper", "House Manager"],
      rows: [
        [
          "Mindset",
          "Task completion",
          "Household operations ownership",
        ],
        [
          "Direction",
          "Follows a checklist provided by the homeowner",
          "Creates and maintains their own systems",
        ],
        [
          "Decisions",
          "Asks before acting",
          "Makes independent judgment calls",
        ],
        [
          "Vendors",
          "Lets vendors in when scheduled",
          "Manages vendor relationships, scheduling, and quality",
        ],
        [
          "Kitchen",
          "Cleans the kitchen",
          "Plans meals, shops, preps, cooks, cleans, manages leftovers",
        ],
        [
          "Problems",
          "Reports issues to the homeowner",
          "Resolves issues and reports what was done",
        ],
        [
          "Communication",
          "Responds when asked",
          "Proactively updates on household status",
        ],
        [
          "Compensation",
          "$18–25/hr",
          "$30–55/hr",
        ],
      ],
    },
  },
  {
    id: "travel-prep",
    number: 6,
    title: "Travel prep and extended absences — what to expect",
    paragraphs: [
      "Many HUM families travel frequently — some for weeks or months at a time. This is one of the most defining features of a house manager role and one that candidates are often unprepared for. When the family leaves, your job doesn't slow down. In many ways, it intensifies.",
      "Travel prep means ensuring the family has everything they need before departure: luggage organized, travel documents accessible, the home set for their absence (adjusted thermostats, held mail, security protocols). While they're away, you're maintaining the home to the same standard as if they were there — because they might return early, or they might have guests checking in. You're also coordinating any maintenance or renovation projects that are easier to do with an empty house.",
      "The families who hire through HUM expect their house manager to treat the home as their own during absences. That means making judgment calls about repairs, managing vendor access, keeping the property secure, and ensuring that when the family walks back through the door, everything is exactly as they expect — or better.",
    ],
    takeaway:
      "When the family travels, a great house manager doesn't take time off — they use the opportunity to elevate the home. That's what families remember.",
  },
];

/* ─── Page component ─── */

export default function WhatFamiliesWantPage() {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [stepCompleted, setStepCompleted] = useState(false);

  const markComplete = useCallback(async () => {
    if (stepCompleted) return;
    setStepCompleted(true);
    try {
      await fetch("/api/checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: 7, status: "completed" }),
      });
    } catch {
      // Silently fail — completion still shown visually
    }
  }, [stepCompleted]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          markComplete();
        }
      },
      { threshold: 0.5 }
    );

    const el = bottomRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [markComplete]);

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <header className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            href="/prep"
            className="flex items-center gap-2 text-hum-gray hover:text-forest transition-colors text-sm font-medium"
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
          <div className="flex items-center gap-2">
            <span className="insider-tag">
              <svg viewBox="0 0 12 12" fill="currentColor">
                <path d="M6 0l1.5 4.5L12 6l-4.5 1.5L6 12 4.5 7.5 0 6l4.5-1.5z" />
              </svg>
              Insider Knowledge
            </span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="animate-entrance">
          <p className="text-terra-clay font-semibold text-sm tracking-wide uppercase mb-3">
            Step 7 of 8
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-forest leading-tight mb-4">
            What Families Are Looking For
          </h1>
          <p className="text-hum-body text-lg leading-relaxed max-w-2xl">
            Insider knowledge drawn from HUM&apos;s placement data and real
            interviews with families. Understanding what families actually value
            is the difference between getting callbacks and getting silence.
          </p>
        </div>

        {/* Reading time estimate */}
        <div className="mt-6 flex items-center gap-4 text-sm text-hum-gray animate-entrance delay-2">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            8 min read
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"
              />
            </svg>
            6 insights
          </div>
        </div>
      </section>

      {/* Insight cards */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-8">
          {INSIGHTS.map((card, idx) => (
            <article
              key={card.id}
              className={`bg-hum-white rounded-2xl shadow-hum-md border border-hum-sand/40 overflow-hidden animate-entrance delay-${idx + 3}`}
            >
              {/* Card header */}
              <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-0">
                <div className="flex items-start gap-4 mb-5">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-terra-clay flex items-center justify-center text-white font-semibold text-sm">
                    {card.number}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl text-forest leading-snug pt-0.5">
                    {card.title}
                  </h2>
                </div>
              </div>

              {/* Card body */}
              <div className="px-6 sm:px-8 pb-2">
                <div className="space-y-4">
                  {card.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-hum-body leading-relaxed text-[15px]"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Comparison table for card 5 */}
                {card.table && (
                  <div className="mt-6 overflow-x-auto -mx-2">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr>
                          {card.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className={`text-left py-3 px-3 font-semibold text-forest border-b-2 border-hum-sand ${
                                hIdx === 0 ? "w-[120px]" : ""
                              }`}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {card.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 0 ? "bg-hum-cream/40" : ""
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-3 border-b border-hum-sand/40 ${
                                  cIdx === 0
                                    ? "font-semibold text-forest text-xs uppercase tracking-wide"
                                    : "text-hum-body"
                                } ${cIdx === 2 ? "text-terra-clay font-medium" : ""}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Key takeaway callout */}
              <div className="mx-6 sm:mx-8 mb-6 sm:mb-8 mt-5">
                <div className="bg-sage-mist border border-sage-light rounded-xl px-5 py-4 flex gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg
                      className="w-5 h-5 text-sage-dark"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-sage-dark uppercase tracking-wide mb-1">
                      Key Takeaway
                    </p>
                    <p className="text-sm text-sage-dark leading-relaxed font-medium">
                      {card.takeaway}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Completion section */}
        <div ref={bottomRef} className="mt-12 text-center">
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
                Step 7 Complete
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 animate-pulse"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                  />
                </svg>
                Keep reading to complete this step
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
              href="/prep/certifications"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-hum-sand text-hum-body font-semibold text-sm hover:bg-hum-cream/50 transition-colors"
            >
              Next: Certifications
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
      </section>
    </div>
  );
}
