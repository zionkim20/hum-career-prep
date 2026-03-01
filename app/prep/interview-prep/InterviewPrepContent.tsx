"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { interviewCategories } from "@/lib/interview-data";
import type { Question, QuestionCategory } from "@/lib/interview-data";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      className="text-warning flex-shrink-0"
    >
      <path d="M8 1l1.796 4.578L14.5 6.12l-3.375 2.86.96 4.77L8 11.42l-4.085 2.33.96-4.77L1.5 6.12l4.704-.542L8 1z" />
    </svg>
  );
}

function MostAskedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-semibold text-warning">
      <StarIcon />
      #1 Most Asked
    </span>
  );
}

function GuidanceSection({
  question,
  isOpen,
  onToggle,
}: {
  question: Question;
  isOpen: boolean;
  onToggle: () => void;
}) {
  if (!question.guidance) return null;

  return (
    <div className="mt-3">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 text-sm font-medium text-terra-clay hover:text-terra-hover transition-colors"
      >
        <ChevronIcon open={isOpen} />
        <span>Answer guidance</span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[600px] opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-3 pl-7">
          <div className="rounded-xl bg-success/5 border border-success/15 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-success mb-2">
              What a strong answer looks like
            </p>
            <p className="text-sm text-hum-body leading-relaxed">
              {question.guidance.strong}
            </p>
          </div>
          <div className="rounded-xl bg-warning/5 border border-warning/15 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-warning mb-2">
              What to avoid
            </p>
            <p className="text-sm text-hum-body leading-relaxed">
              {question.guidance.avoid}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ category }: { category: QuestionCategory }) {
  const [openGuidance, setOpenGuidance] = useState<Record<number, boolean>>({});

  const toggleGuidance = useCallback((index: number) => {
    setOpenGuidance((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  return (
    <div className="rounded-2xl bg-hum-white border border-hum-sand/60 shadow-hum-md overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-4">
          <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-forest text-hum-cream flex items-center justify-center text-sm font-bold">
            {category.letter}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-xl text-forest">
              {category.title}
            </h3>
            <p className="text-sm text-terra-clay font-medium mt-0.5">
              Assesses: {category.scorecard}
            </p>
          </div>
        </div>
        <p className="text-sm text-hum-gray leading-relaxed mb-6">
          {category.description}
        </p>
        <div className="space-y-4">
          {category.questions.map((question, qIndex) => (
            <div
              key={qIndex}
              className={`rounded-xl p-4 ${
                question.isMostAsked
                  ? "bg-warning/5 border-2 border-warning/20"
                  : "bg-hum-bg border border-hum-sand/40"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sage/10 text-sage text-xs font-semibold flex items-center justify-center mt-0.5">
                  {qIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`text-sm leading-relaxed ${
                        question.isMostAsked
                          ? "font-semibold text-forest"
                          : "font-medium text-hum-charcoal"
                      }`}
                    >
                      &ldquo;{question.text}&rdquo;
                    </p>
                    {question.isMostAsked && <MostAskedBadge />}
                  </div>
                  <GuidanceSection
                    question={question}
                    isOpen={!!openGuidance[qIndex]}
                    onToggle={() => toggleGuidance(qIndex)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function InterviewPrepContent() {
  const [stepCompleted, setStepCompleted] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load persisted completion status on mount
  useEffect(() => {
    async function checkCompletion() {
      try {
        const res = await fetch("/api/market-update", { method: "GET" });
        if (res.ok) {
          const data = await res.json();
          if (data.checklist_progress?.step_5 === "completed") {
            setStepCompleted(true);
          }
        }
      } catch {
        // Not authenticated or Supabase not configured — ignore
      }
    }
    checkCompletion();
  }, []);

  useEffect(() => {
    if (!bottomRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasScrolledToBottom(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, []);

  const markComplete = useCallback(async () => {
    setStepCompleted(true);
    try {
      await fetch("/api/checklist/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: 5 }),
      });
    } catch {
      // Silently fail — completion state is tracked locally as fallback
    }
  }, []);

  useEffect(() => {
    if (hasScrolledToBottom && !stepCompleted) {
      markComplete();
    }
  }, [hasScrolledToBottom, stepCompleted, markComplete]);

  return (
    <div className="min-h-screen bg-hum-bg">
      {/* Header */}
      <header className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a
            href="/prep"
            className="text-sm text-sage hover:text-sage-dark transition-colors flex items-center gap-1.5"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 12L6 8l4-4" />
            </svg>
            Back to checklist
          </a>
          <span className="text-xs font-semibold uppercase tracking-wider text-sage">
            Step 4 of 8
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page title */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest/5 px-3 py-1 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-forest" />
            <span className="text-xs font-semibold text-forest uppercase tracking-wider">
              Interview Preparation
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-forest mb-4">
            Practice Your Interview
          </h1>
          <p className="text-hum-body text-lg leading-relaxed max-w-2xl">
            These are the real questions HUM families and recruiters ask.
            We&apos;ve pulled them directly from our talent team&apos;s interview
            scripts and live screening recordings.
          </p>
        </div>

        {/* How to use this guide */}
        <div className="rounded-2xl bg-terra-light border border-terra-clay/10 p-6 mb-10">
          <h2 className="font-display text-lg text-forest mb-2">
            How to use this guide
          </h2>
          <ul className="space-y-2 text-sm text-hum-body">
            <li className="flex items-start gap-2">
              <span className="text-terra-clay mt-0.5">1.</span>
              <span>
                Read through each category to understand what interviewers are
                really looking for.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terra-clay mt-0.5">2.</span>
              <span>
                Expand the &ldquo;Answer guidance&rdquo; sections to see examples
                of strong and weak answers.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terra-clay mt-0.5">3.</span>
              <span>
                Practice saying your answers out loud — the way you describe your
                experience matters as much as the experience itself.
              </span>
            </li>
          </ul>
        </div>

        {/* Highlight: Most asked question */}
        <div className="rounded-2xl bg-warning/5 border-2 border-warning/20 p-6 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <StarIcon />
            <h2 className="font-display text-lg text-forest">
              The #1 most-asked question
            </h2>
          </div>
          <p className="text-xl font-display text-hum-charcoal mb-3">
            &ldquo;Walk me through a typical day in your last household.&rdquo;
          </p>
          <p className="text-sm text-hum-gray leading-relaxed">
            This question comes up in every single HUM interview. It tells the
            interviewer everything: your structure, your priorities, your level
            of initiative, and whether you own your role or wait for
            instructions. Nail this one and you set the tone for the entire
            conversation.
          </p>
        </div>

        {/* Question categories */}
        <div className="space-y-6">
          {interviewCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Key patterns section */}
        <div className="mt-10 rounded-2xl bg-forest p-6 sm:p-8 text-hum-cream">
          <h2 className="font-display text-xl mb-4">
            What separates strong from weak answers
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-light mb-3">
                Use ownership language
              </p>
              <ul className="space-y-1.5 text-sm text-hum-cream/80">
                <li>&ldquo;I noticed...&rdquo;</li>
                <li>&ldquo;I created...&rdquo;</li>
                <li>&ldquo;I implemented...&rdquo;</li>
                <li>&ldquo;I tracked...&rdquo;</li>
                <li>&ldquo;I improved...&rdquo;</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-warning/80 mb-3">
                Avoid passive language
              </p>
              <ul className="space-y-1.5 text-sm text-hum-cream/60">
                <li>&ldquo;I was told to...&rdquo;</li>
                <li>&ldquo;They showed me...&rdquo;</li>
                <li>&ldquo;I just did what was asked...&rdquo;</li>
                <li>&ldquo;Whatever needed to be done...&rdquo;</li>
                <li>&ldquo;I have experience with...&rdquo;</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Completion section */}
        <div ref={bottomRef} className="mt-10 text-center">
          {stepCompleted ? (
            <div className="rounded-2xl bg-success/5 border border-success/20 p-6">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5A8A6A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <p className="font-display text-lg text-forest mb-1">
                Step 5 complete
              </p>
              <p className="text-sm text-hum-gray">
                You&apos;ve reviewed the interview questions. Next up: clean up
                your online presence.
              </p>
              <a
                href="/prep"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl bg-terra-clay text-white text-sm font-medium hover:bg-terra-hover transition-colors"
              >
                Back to checklist
              </a>
            </div>
          ) : (
            <div className="rounded-2xl bg-hum-white border border-hum-sand/60 shadow-hum-md p-6">
              <p className="text-sm text-hum-gray mb-4">
                Finished reviewing? Mark this step as complete.
              </p>
              <button
                onClick={markComplete}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-terra-clay text-white text-sm font-medium hover:bg-terra-hover transition-colors shadow-hum-sm"
              >
                I&apos;ve reviewed the questions
              </button>
            </div>
          )}
        </div>

        {/* Phase 2 teaser */}
        <div className="mt-8 rounded-2xl bg-hum-white border border-dashed border-hum-sand p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage mb-2">
            Coming soon
          </p>
          <p className="font-display text-lg text-forest mb-1">
            AI Mock Interview
          </p>
          <p className="text-sm text-hum-gray max-w-md mx-auto">
            Practice answering these questions with an AI interviewer that gives
            you real-time feedback on your answers — just like a real HUM
            screening call.
          </p>
        </div>
      </main>
    </div>
  );
}
