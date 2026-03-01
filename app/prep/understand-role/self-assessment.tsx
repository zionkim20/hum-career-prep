"use client";

import { useState, useCallback } from "react";

const DOMAINS = [
  {
    key: "home_resets",
    label: "Home Resets & Standards",
    description: "Walk-throughs, five-star resets, guest readiness",
  },
  {
    key: "laundry_garment",
    label: "Laundry & Garment Care",
    description: "Sorting, specialty items, pressing, seasonal rotation",
  },
  {
    key: "kitchen_meals",
    label: "Kitchen & Meal Management",
    description: "Grocery, storage, prep, cooking, cleanup",
  },
  {
    key: "vendor_coordination",
    label: "Vendor & Maintenance Coordination",
    description: "Scheduling vendors, quality control, project management",
  },
  {
    key: "household_systems",
    label: "Household Systems",
    description: "Inventory, checklists, scheduling, documentation",
  },
] as const;

type DomainKey = (typeof DOMAINS)[number]["key"];

const SCALE_LABELS = [
  "",
  "Just starting",
  "Some experience",
  "Comfortable",
  "Strong",
  "I could teach this",
];

interface SelfAssessmentProps {
  candidateId: string | null;
  existingScores: Record<string, number>;
  stepCompleted: boolean;
}

export function SelfAssessment({
  candidateId,
  existingScores,
  stepCompleted: initialCompleted,
}: SelfAssessmentProps) {
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const d of DOMAINS) {
      initial[d.key] = existingScores[d.key] ?? 3;
    }
    return initial;
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(initialCompleted);
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback((key: DomainKey, value: number) => {
    setScores((prev) => ({ ...prev, [key]: value }));
    // If they already submitted and change a score, let them resubmit
    setSubmitted(false);
    setError(null);
  }, []);

  const handleSubmit = async () => {
    if (!candidateId) {
      setError("No candidate session found. Please return to the checklist and use your personal link.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/prep/self-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidate_id: candidateId,
          scores,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save assessment");
      }

      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="space-y-6">
        {DOMAINS.map((domain) => (
          <SliderRow
            key={domain.key}
            domain={domain}
            value={scores[domain.key]}
            onChange={(v) => handleChange(domain.key, v)}
          />
        ))}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-6 bg-warning/10 border border-warning/20 rounded-lg p-4">
          <p className="text-sm text-warning">{error}</p>
        </div>
      )}

      {/* Submit / Success */}
      <div className="mt-8">
        {submitted ? (
          <div className="bg-success/10 border border-success/20 rounded-xl p-5 flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5A8A6A" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-success text-sm">
                Self-assessment saved — Step 2 complete!
              </p>
              <p className="text-sm text-hum-gray mt-1">
                Your scores help us tailor the rest of your prep. You can always
                come back and update them.
              </p>
              <a
                href="/prep"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-terra-clay hover:text-terra-hover mt-3 transition-colors"
              >
                Return to Checklist
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M6 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full sm:w-auto px-8 py-3 bg-terra-clay text-white font-medium rounded-xl hover:bg-terra-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-hum-sm hover:shadow-hum-md"
          >
            {submitting ? "Saving..." : "Save My Assessment & Complete Step 2"}
          </button>
        )}
      </div>
    </div>
  );
}

function SliderRow({
  domain,
  value,
  onChange,
}: {
  domain: (typeof DOMAINS)[number];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="bg-hum-white border border-hum-sand/80 rounded-xl p-5">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-forest">{domain.label}</h4>
          <p className="text-xs text-sage mt-0.5">{domain.description}</p>
        </div>
        <span className="text-xs font-medium text-terra-clay bg-terra-light px-2 py-0.5 rounded-full whitespace-nowrap">
          {value}/5 — {SCALE_LABELS[value]}
        </span>
      </div>

      {/* Slider */}
      <div className="relative pt-1">
        <input
          type="range"
          min={1}
          max={5}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="slider-input w-full h-2 rounded-full appearance-none cursor-pointer"
          aria-label={`Rate your ${domain.label} skills from 1 to 5`}
        />
        {/* Scale markers */}
        <div className="flex justify-between mt-1.5 px-0.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={`w-6 h-6 rounded-full text-xs font-medium transition-all ${
                n === value
                  ? "bg-terra-clay text-white shadow-hum-sm scale-110"
                  : n <= value
                    ? "bg-terra-light text-terra-clay"
                    : "bg-hum-sand/50 text-hum-gray"
              }`}
              aria-label={`Set ${domain.label} to ${n}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
