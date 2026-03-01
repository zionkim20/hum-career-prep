"use client";

import { useState, useEffect, useCallback } from "react";
import {
  CERTIFICATIONS,
  TIER_LABELS,
  CertificationInfo,
  areTier1Complete,
} from "@/lib/certifications-data";
import { CertType, CertStatus, Certification } from "@/lib/types";

const STATUS_OPTIONS: { value: CertStatus; label: string; color: string }[] = [
  { value: "has", label: "Have it", color: "bg-success text-white" },
  { value: "in_progress", label: "In progress", color: "bg-terra-clay text-white" },
  { value: "planned", label: "Planned", color: "bg-hum-sand text-hum-charcoal" },
  { value: "not_started", label: "Not started", color: "bg-gray-100 text-hum-gray" },
];

function StatusToggle({
  currentStatus,
  onStatusChange,
  saving,
}: {
  currentStatus: CertStatus;
  onStatusChange: (status: CertStatus) => void;
  saving: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {STATUS_OPTIONS.map((option) => {
        const isActive = currentStatus === option.value;
        return (
          <button
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            disabled={saving}
            className={`
              px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200
              ${isActive ? option.color + " shadow-hum-sm" : "bg-transparent border border-hum-sand text-hum-gray hover:border-terra-clay/40 hover:text-hum-body"}
              ${saving ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function TierBadge({ tier }: { tier: number }) {
  const styles: Record<number, string> = {
    1: "bg-warning/15 text-warning border-warning/30",
    2: "bg-terra-light text-terra-clay border-terra-clay/20",
    3: "bg-sage-mist text-sage-dark border-sage/20",
    4: "bg-forest/5 text-forest border-forest/15",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[tier]}`}
    >
      Tier {tier} — {TIER_LABELS[tier].label}
    </span>
  );
}

function CertCard({
  cert,
  currentStatus,
  onStatusChange,
  saving,
  tier1Warning,
}: {
  cert: CertificationInfo;
  currentStatus: CertStatus;
  onStatusChange: (certType: CertType, status: CertStatus) => void;
  saving: boolean;
  tier1Warning: boolean;
}) {
  const cardBorder = tier1Warning
    ? "border-warning/40"
    : "border-hum-sand/60";
  const cardBg = tier1Warning ? "bg-warning/[0.03]" : "bg-hum-white";

  return (
    <div
      className={`rounded-2xl ${cardBg} border ${cardBorder} shadow-hum-md p-6 transition-all duration-300 hover:shadow-hum-lg hover:-translate-y-px`}
    >
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="font-display text-lg text-forest leading-tight">
              {cert.name}
            </h3>
            {tier1Warning && currentStatus === "not_started" && (
              <div className="mt-1.5 flex items-center gap-1.5 text-warning text-xs font-medium">
                <svg
                  className="w-3.5 h-3.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Required for endorsement
              </div>
            )}
          </div>
          {currentStatus === "has" && (
            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-success flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Why it matters */}
        <p className="text-sm text-hum-body leading-relaxed">
          {cert.whyItMatters}
        </p>

        {/* How to get it */}
        <div className="bg-hum-cream/60 rounded-xl p-4 space-y-2">
          <p className="text-xs font-semibold text-hum-gray uppercase tracking-wide">
            How to get it
          </p>
          <p className="text-sm text-hum-body">{cert.howToGet}</p>

          {/* Provider links */}
          <div className="flex flex-wrap gap-2 pt-1">
            {cert.providers.map((provider) => (
              <a
                key={provider.name}
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-terra-clay hover:text-terra-hover font-medium transition-colors"
              >
                {provider.name}
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            ))}
          </div>

          {/* Cost & time */}
          <div className="flex flex-wrap gap-4 pt-1 text-xs text-hum-gray">
            <span className="flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {cert.costEstimate}
            </span>
            <span className="flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {cert.timeEstimate}
            </span>
          </div>
        </div>

        {/* Status toggle */}
        <div>
          <p className="text-xs font-semibold text-hum-gray uppercase tracking-wide mb-2">
            Your status
          </p>
          <StatusToggle
            currentStatus={currentStatus}
            onStatusChange={(status) => onStatusChange(cert.certType, status)}
            saving={saving}
          />
        </div>
      </div>
    </div>
  );
}

function CompletionBanner({
  tier1Complete,
  totalHas,
  totalCerts,
}: {
  tier1Complete: boolean;
  totalHas: number;
  totalCerts: number;
}) {
  if (tier1Complete) {
    return (
      <div className="rounded-2xl bg-success/10 border border-success/25 p-5 flex items-center gap-4 animate-entrance">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div>
          <p className="font-display text-lg text-forest">
            Step 8 Complete
          </p>
          <p className="text-sm text-hum-body">
            All non-negotiable certifications are accounted for. You&apos;re on
            track for endorsement.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-warning/10 border border-warning/25 p-5 flex items-center gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
        <svg
          className="w-5 h-5 text-warning"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <div>
        <p className="font-display text-lg text-forest">
          {totalHas} of {totalCerts} certifications ready
        </p>
        <p className="text-sm text-hum-body">
          Mark both Tier 1 items (driver&apos;s license & background check) to
          complete this step.
        </p>
      </div>
    </div>
  );
}

export default function CertificationsPage() {
  const [statuses, setStatuses] = useState<Record<CertType, CertStatus>>({
    drivers_license: "not_started",
    background_check: "not_started",
    cpr_first_aid: "not_started",
    food_safety: "not_started",
    hm_certification: "not_started",
  });
  const [savingCert, setSavingCert] = useState<CertType | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [step8Completed, setStep8Completed] = useState(false);

  // Get candidate_id from cookie or URL param
  useEffect(() => {
    // In MVP, read from cookie set by middleware. For now, check URL param as fallback.
    const params = new URLSearchParams(window.location.search);
    const id = params.get("candidate_id");
    if (id) {
      setCandidateId(id);
    }
  }, []);

  // Check server-persisted step 8 completion on mount
  useEffect(() => {
    async function checkCompletion() {
      try {
        const res = await fetch("/api/market-update", { method: "GET" });
        if (res.ok) {
          const data = await res.json();
          if (data.checklist_progress?.step_8 === "completed") {
            setStep8Completed(true);
          }
        }
      } catch {
        // Not authenticated or Supabase not configured — ignore
      }
    }
    checkCompletion();
  }, []);

  // Load existing certifications
  const loadCertifications = useCallback(async () => {
    if (!candidateId) {
      setLoaded(true);
      return;
    }
    try {
      const res = await fetch(
        `/api/certifications?candidate_id=${candidateId}`
      );
      if (!res.ok) throw new Error("Failed to load certifications");
      const data = await res.json();
      const newStatuses = { ...statuses };
      for (const cert of data.certifications as Certification[]) {
        newStatuses[cert.cert_type] = cert.status;
      }
      setStatuses(newStatuses);
    } catch {
      setError("Could not load your certifications. Please try again.");
    } finally {
      setLoaded(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candidateId]);

  useEffect(() => {
    loadCertifications();
  }, [loadCertifications]);

  const handleStatusChange = async (
    certType: CertType,
    newStatus: CertStatus
  ) => {
    const previousStatus = statuses[certType];
    // Optimistic update
    setStatuses((prev) => ({ ...prev, [certType]: newStatus }));
    setSavingCert(certType);

    if (!candidateId) {
      // No candidate_id — check if tier 1 just became complete and persist via cookie
      const updatedStatuses = { ...statuses, [certType]: newStatus };
      if (areTier1Complete(updatedStatuses) && !step8Completed) {
        setStep8Completed(true);
        fetch("/api/checklist/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ step: 8 }),
        }).catch(() => {});
      }
      setSavingCert(null);
      return;
    }

    try {
      const res = await fetch("/api/certifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidate_id: candidateId,
          cert_type: certType,
          status: newStatus,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save");
      }

      // Check if tier 1 is now complete after this update
      const updatedStatuses = { ...statuses, [certType]: newStatus };
      if (areTier1Complete(updatedStatuses) && !step8Completed) {
        setStep8Completed(true);
        await fetch("/api/checklist/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ step: 8 }),
        }).catch(() => {
          // Non-critical — don't block the UX
        });
      }
    } catch {
      // Revert on error
      setStatuses((prev) => ({ ...prev, [certType]: previousStatus }));
      setError("Could not save your change. Please try again.");
      setTimeout(() => setError(null), 3000);
    } finally {
      setSavingCert(null);
    }
  };

  const tier1Complete = areTier1Complete(statuses);
  const totalHas = Object.values(statuses).filter(
    (s) => s === "has"
  ).length;
  const totalCerts = CERTIFICATIONS.length;

  // Group certifications by tier
  const certsByTier = CERTIFICATIONS.reduce(
    (acc, cert) => {
      if (!acc[cert.tier]) acc[cert.tier] = [];
      acc[cert.tier].push(cert);
      return acc;
    },
    {} as Record<number, CertificationInfo[]>
  );

  return (
    <div className="min-h-screen pb-16">
      {/* Header */}
      <nav className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="/prep"
            className="text-sm text-hum-gray hover:text-terra-clay transition-colors flex items-center gap-1.5"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Checklist
          </a>
          <span className="text-xs text-hum-gray font-medium uppercase tracking-wider">
            Step 8 of 8
          </span>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pt-8 md:pt-12">
        {/* Page title */}
        <div className="animate-entrance">
          <h1 className="font-display text-3xl md:text-4xl text-forest">
            Get Your Certifications Ready
          </h1>
          <p className="mt-3 text-hum-body text-base md:text-lg leading-relaxed max-w-2xl">
            Which certifications matter, where to get them, and in what order.
            Mark your status for each to track your readiness.
          </p>
        </div>

        {/* Completion status */}
        <div className="mt-8 animate-entrance delay-1">
          <CompletionBanner
            tier1Complete={tier1Complete}
            totalHas={totalHas}
            totalCerts={totalCerts}
          />
        </div>

        {/* Error toast */}
        {error && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Certification tiers */}
        {!loaded ? (
          <div className="mt-12 flex justify-center">
            <div className="w-8 h-8 border-2 border-terra-clay border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {[1, 2, 3, 4].map((tier) => {
              const tierCerts = certsByTier[tier] || [];
              if (tierCerts.length === 0) return null;

              return (
                <section
                  key={tier}
                  className={`animate-entrance delay-${tier + 1}`}
                >
                  {/* Tier header */}
                  <div className="flex items-center gap-3 mb-4">
                    <TierBadge tier={tier} />
                    <span className="text-xs text-hum-gray">
                      {TIER_LABELS[tier].description}
                    </span>
                  </div>

                  {/* Cert cards */}
                  <div className="space-y-4">
                    {tierCerts.map((cert) => (
                      <CertCard
                        key={cert.certType}
                        cert={cert}
                        currentStatus={statuses[cert.certType]}
                        onStatusChange={handleStatusChange}
                        saving={savingCert === cert.certType}
                        tier1Warning={cert.tier === 1}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {loaded && (
          <div className="mt-12 text-center animate-entrance delay-6">
            <a
              href="/prep"
              className={`
                inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200
                ${
                  tier1Complete
                    ? "bg-terra-clay text-white hover:bg-terra-hover shadow-hum-md hover:shadow-hum-lg"
                    : "bg-hum-sand/60 text-hum-gray cursor-default"
                }
              `}
            >
              {tier1Complete ? (
                <>
                  Return to Checklist
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </>
              ) : (
                "Complete Tier 1 items to finish this step"
              )}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
