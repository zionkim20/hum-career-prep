"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Image from "next/image";
import type { StepStatus, ChecklistStep } from "@/lib/checklist";

interface StepWithStatus extends ChecklistStep {
  status: StepStatus;
  isActive: boolean;
}

interface ChecklistClientProps {
  firstName: string;
  initials: string;
  profileSlug: string;
  locationCity: string;
  locationState: string;
  completedCount: number;
  progressPercent: number;
  steps: StepWithStatus[];
  backgroundCategory: string;
  yearsExperience: number;
}

/* ─── Icon Components ─── */

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    </svg>
  );
}

function InsiderTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="insider-tag">
      <BoltIcon />
      {children}
    </span>
  );
}

/* ─── Toast Component ─── */

function Toast({
  message,
  visible,
}: {
  message: string;
  visible: boolean;
}) {
  if (!visible) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
      <div className="toast-enter bg-forest text-hum-white text-sm font-medium px-5 py-3 rounded-full shadow-hum-xl">
        {message}
      </div>
    </div>
  );
}

/* ─── Notify Me Inline Input ─── */

function NotifyMeButton({ locationCity }: { locationCity: string }) {
  const [showInput, setShowInput] = useState(false);
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("hum-notify-email");
    if (stored) {
      setSaved(true);
      setEmail(stored);
    }
  }, []);

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  const handleSave = useCallback(() => {
    if (!email.trim() || !email.includes("@")) return;
    localStorage.setItem("hum-notify-email", email.trim());
    setSaved(true);
    setShowInput(false);
  }, [email]);

  if (saved) {
    return (
      <span className="text-xs font-medium text-success px-3 py-1.5 border border-success/30 rounded-full whitespace-nowrap flex-shrink-0">
        Notifications on
      </span>
    );
  }

  if (showInput) {
    return (
      <div className="flex items-center gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          className="text-xs px-3 py-1.5 border border-terra-clay/30 rounded-full bg-hum-white text-hum-charcoal w-40 outline-none focus:border-terra-clay transition-colors"
        />
        <button
          onClick={handleSave}
          className="text-xs font-semibold text-hum-white bg-terra-clay hover:bg-terra-hover px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
        >
          Save
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowInput(true)}
      className="text-xs font-semibold text-terra-clay hover:text-terra-hover px-3 py-1.5 border border-terra-clay/30 rounded-full transition-colors whitespace-nowrap flex-shrink-0"
    >
      Notify Me
    </button>
  );
}

/* ─── Share / Invite Handlers ─── */

function useShareProfile(profileSlug: string) {
  const [toast, setToast] = useState({ message: "", visible: false });

  const shareProfile = useCallback(async () => {
    const url = `https://hum.house/p/${profileSlug}`;
    const shareData = {
      title: "My HUM Profile",
      text: "Check out my professional house manager profile on HUM.",
      url,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share - that's fine
      }
    } else {
      await navigator.clipboard.writeText(url);
      setToast({ message: "Profile link copied to clipboard!", visible: true });
      setTimeout(() => setToast({ message: "", visible: false }), 3000);
    }
  }, [profileSlug]);

  const inviteFriend = useCallback(async () => {
    const url = `https://hum.house/prep?ref=${profileSlug}`;
    const shareData = {
      title: "Get Prepped for House Manager Roles",
      text: "I'm using HUM to prep for house manager roles. Check it out — we both get priority consideration.",
      url,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(url);
      setToast({ message: "Referral link copied to clipboard!", visible: true });
      setTimeout(() => setToast({ message: "", visible: false }), 3000);
    }
  }, [profileSlug]);

  return { shareProfile, inviteFriend, toast };
}

/* ─── CopyButton ─── */

function CopyButton({
  text,
  label,
}: {
  text: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    },
    [text]
  );

  return (
    <button
      onClick={handleCopy}
      className={`text-xs font-semibold px-3 py-1.5 border rounded-full transition-all duration-300 ${
        copied
          ? "bg-success text-white border-success"
          : "text-terra-clay hover:text-terra-hover border-terra-clay/30"
      }`}
    >
      {copied ? "Copied!" : label}
    </button>
  );
}

/* ─── Milestone Celebration ─── */

function MilestoneCelebration({
  emoji,
  title,
  subtitle,
  delayClass,
  showConfetti,
}: {
  emoji: string;
  title: string;
  subtitle: string;
  delayClass: string;
  showConfetti?: boolean;
}) {
  return (
    <div className={`animate-entrance ${delayClass}`}>
      <div className="milestone-divider">
        <div className="relative flex flex-col items-center text-center px-4">
          {showConfetti && <ConfettiEffect />}
          <span className="text-2xl mb-1" role="img" aria-label={title}>
            {emoji}
          </span>
          <p className="text-xs font-semibold text-terra-clay uppercase tracking-wider">
            {title}
          </p>
          <p className="text-xs text-hum-gray mt-0.5 max-w-[280px]">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Confetti Effect (pure CSS) ─── */

function ConfettiEffect() {
  const colors = ["#A67C64", "#5A8A6A", "#C4944A", "#1A3635", "#687E75"];
  const pieces = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${10 + Math.random() * 80}%`,
    delay: `${Math.random() * 0.5}s`,
    rotation: `${Math.random() * 360}deg`,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            backgroundColor: piece.color,
            left: piece.left,
            top: "-4px",
            animationDelay: piece.delay,
            transform: `rotate(${piece.rotation})`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Scroll-to-Active Button ─── */

function ScrollToActiveButton({
  activeStepRef,
}: {
  activeStepRef: React.RefObject<HTMLDivElement>;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      if (!activeStepRef.current) {
        setVisible(false);
        return;
      }
      const rect = activeStepRef.current.getBoundingClientRect();
      const isOffscreen = rect.top > window.innerHeight || rect.bottom < 0;
      setVisible(isOffscreen);
    };

    window.addEventListener("scroll", checkVisibility, { passive: true });
    checkVisibility();
    return () => window.removeEventListener("scroll", checkVisibility);
  }, [activeStepRef]);

  if (!visible) return null;

  return (
    <button
      onClick={() =>
        activeStepRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        })
      }
      className="scroll-to-active-btn fixed bottom-6 right-6 z-50 bg-terra-clay text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-hum-lg hover:bg-terra-hover transition-colors flex items-center gap-2"
    >
      <svg
        className="w-3.5 h-3.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 14l-7 7m0 0l-7-7m7 7V3"
        />
      </svg>
      Next Step
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Main ChecklistClient Component
   ═══════════════════════════════════════════════════════════════════ */

export function ChecklistClient({
  firstName,
  initials,
  profileSlug,
  locationCity,
  locationState,
  completedCount,
  progressPercent,
  steps,
  backgroundCategory,
  yearsExperience,
}: ChecklistClientProps) {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const activeStepRef = useRef<HTMLDivElement>(null);
  const { shareProfile, inviteFriend, toast } = useShareProfile(profileSlug);

  const toggleStep = useCallback((stepNumber: number) => {
    setExpandedStep((prev) => (prev === stepNumber ? null : stepNumber));
  }, []);

  const backgroundLabel =
    backgroundCategory === "direct_hm"
      ? "house management"
      : backgroundCategory === "transferable"
        ? "childcare"
        : "your professional";

  // Progress-aware Diana message
  const getDianaMessage = () => {
    if (completedCount === 0) {
      return `${firstName}, I see real potential. You have ${yearsExperience} years managing ${backgroundLabel}, scheduling, and household routines — that's exactly what families pay house managers to do. You just haven't positioned it that way yet. Let's fix that.`;
    }
    if (completedCount <= 3) {
      return `Great start, ${firstName}! You're building a strong foundation. Keep this momentum going — every step you complete puts you ahead of other candidates.`;
    }
    if (completedCount <= 6) {
      return `You're on a roll, ${firstName}! More than halfway there. The families I work with consistently choose candidates who've done this kind of preparation.`;
    }
    if (completedCount <= 7) {
      return `Almost there, ${firstName}! Just a couple more steps and you'll be fully prepped. You're already more prepared than most candidates I see.`;
    }
    return `${firstName}, you did it! Your prep is complete. You're ready for endorsement — I'll be keeping an eye out for the right family match for you.`;
  };

  // Progress bar gradient — shifts from terra to success at 100%
  const progressFrom = progressPercent >= 100 ? "#5A8A6A" : "#A67C64";
  const progressTo =
    progressPercent >= 100
      ? "#4A7A5A"
      : progressPercent >= 50
        ? "#7A8A6A"
        : "#956E58";
  const glowOpacity = Math.min(0.1 + (progressPercent / 100) * 0.3, 0.4);
  const glowColor =
    progressPercent >= 100
      ? `rgba(90, 138, 106, ${glowOpacity})`
      : `rgba(166, 124, 100, ${glowOpacity})`;

  // Build the step list with milestones inserted
  const buildStepListWithMilestones = () => {
    const elements: React.ReactNode[] = [];
    let delayIndex = 4; // Starts after hero/progress/advisor delays

    steps.forEach((step) => {
      // Milestone BEFORE step 4 (after step 3): "Foundation Set"
      if (step.number === 4) {
        elements.push(
          <MilestoneCelebration
            key="milestone-foundation"
            emoji="&#127959;"
            title="Foundation Set"
            subtitle="You've built the basics. Now let's show families what makes you special."
            delayClass={`delay-${delayIndex}`}
          />
        );
        delayIndex++;
      }

      // Milestone BEFORE step 6 (after step 5): "Interview Ready"
      if (step.number === 6) {
        elements.push(
          <MilestoneCelebration
            key="milestone-interview"
            emoji="&#127919;"
            title="Interview Ready"
            subtitle="You're more prepared than 90% of candidates."
            delayClass={`delay-${delayIndex}`}
          />
        );
        delayIndex++;
      }

      elements.push(
        <ChecklistItem
          key={step.number}
          step={step}
          isExpanded={expandedStep === step.number}
          onToggle={toggleStep}
          delayClass={`delay-${delayIndex}`}
          profileSlug={profileSlug}
          firstName={firstName}
          locationCity={locationCity}
          yearsExperience={yearsExperience}
          activeStepRef={step.isActive ? activeStepRef : undefined}
        />
      );
      delayIndex++;
    });

    // Final milestone after step 8 (completion celebration)
    if (completedCount >= 8) {
      elements.push(
        <MilestoneCelebration
          key="milestone-complete"
          emoji="&#10024;"
          title="HUM Prepped"
          subtitle="Your profile is complete. You're ready for endorsement."
          delayClass={`delay-${delayIndex}`}
          showConfetti
        />
      );
    }

    return elements;
  };

  return (
    <>
      <Toast message={toast.message} visible={toast.visible} />
      <ScrollToActiveButton activeStepRef={activeStepRef} />

      {/* Top Navigation */}
      <nav className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-md sticky top-0 z-50 animate-entrance">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center">
              <span className="text-white text-xs font-semibold tracking-wide">
                H
              </span>
            </div>
            <span className="font-display text-hum-charcoal text-lg">HUM</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`/p/${profileSlug}`}
              className="text-sm text-hum-gray hover:text-terra-clay transition-colors"
            >
              My Profile
            </a>
            <div className="w-8 h-8 rounded-full bg-terra-clay/10 flex items-center justify-center">
              <span className="text-terra-clay text-xs font-semibold">
                {initials}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-8 pb-20 dot-grid-bg">
        {/* Hero: The Opportunity */}
        <div className="animate-entrance delay-1">
          <div className="bg-gradient-to-br from-forest via-forest to-[#243f3e] rounded-2xl p-7 md:p-9 relative overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-[0.07]"
              style={{
                background:
                  "radial-gradient(circle, #A67C64, transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <InsiderTag>Based on 7,000+ real applications</InsiderTag>
              </div>
              <p className="text-hum-white/60 text-sm font-medium mb-1">
                House Managers in {locationCity}, {locationState} earn
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-hum-white text-5xl md:text-6xl animate-count delay-2">
                  $30-45
                </span>
                <span className="text-hum-white/40 text-lg">/hour</span>
              </div>
              <p className="text-hum-white/40 text-xs mt-1">
                $60-85K/year full-time equivalent
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
                  </span>
                  <span className="text-hum-white/80 text-sm font-medium">
                    120+ open roles in South Florida
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                  <span className="text-hum-white/80 text-sm">
                    Demand growing every year
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span className="text-hum-white/80 text-sm">
                    A career AI can&apos;t replace
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-hum-white/10">
                <p className="text-hum-white/80 text-sm leading-relaxed">
                  <strong className="text-hum-white">
                    For your background:
                  </strong>{" "}
                  Starting at{" "}
                  <strong className="text-terra-clay">$28-35/hr</strong> with
                  your {backgroundLabel} experience. Families who find someone
                  great increase pay fast — most house managers see a raise
                  within the first 3 months because families want you to stay.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Active roles banner */}
        <div className="mt-3 animate-entrance delay-2">
          <div className="bg-hum-white border border-success/20 rounded-xl px-5 py-4 shadow-hum-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-hum-charcoal">
                    3 families in {locationCity} are looking for a house manager
                    right now
                  </p>
                  <p className="text-xs text-hum-gray mt-0.5">
                    Complete your prep to be considered for open roles.
                  </p>
                </div>
              </div>
              <NotifyMeButton locationCity={locationCity} />
            </div>
          </div>
        </div>

        {/* Greeting + Why This Matters */}
        <div className="mt-8 animate-entrance delay-2">
          <h1 className="font-display text-hum-charcoal text-2xl md:text-3xl leading-tight">
            {firstName}, let&apos;s get you hired
            <br className="hidden sm:block" /> as a house manager.
          </h1>
          <p className="text-hum-body mt-2 text-[15px] leading-[1.7] font-medium">
            Here&apos;s your game plan.
          </p>
          <p className="text-hum-body mt-2 text-[15px] leading-[1.7]">
            We&apos;ve reviewed{" "}
            <strong>7,000+ house manager applications</strong> and learned
            exactly what gets people hired — and what doesn&apos;t. The
            difference between candidates who land the job and those who never
            hear back usually comes down to{" "}
            <strong>how they present themselves</strong>, not their experience.
            We built these 8 steps to give you every advantage we&apos;ve seen
            work.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 animate-entrance delay-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-terra-clay">
                {completedCount} of 8 complete
              </span>
              <span className="text-xs text-hum-gray font-medium">
                {progressPercent}%
              </span>
            </div>
            <span className="text-xs text-hum-gray">
              42 candidates in {locationCity} prepped this month
            </span>
          </div>
          <div className="h-2.5 bg-hum-sand/60 rounded-full overflow-hidden">
            <div
              className="progress-glow h-full rounded-full"
              style={{
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${progressFrom}, ${progressTo})`,
                boxShadow:
                  progressPercent > 0
                    ? `0 0 12px ${glowColor}, 0 0 4px ${glowColor}`
                    : "none",
              }}
            />
          </div>
        </div>

        {/* Diana Career Advisor Message */}
        <div className="mt-6 animate-entrance delay-3">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden border-2 border-terra-clay/20 shadow-hum-sm">
              <Image
                src="/diana.jpeg"
                alt="Diana"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-hum-charcoal font-semibold leading-tight">
                Diana
              </p>
              <p className="text-[11px] text-hum-gray">
                Your HUM career advisor
              </p>
            </div>
          </div>
          <div className="ava-message bg-terra-clay/[0.06] border border-terra-clay/[0.12] rounded-xl px-6 py-5 ml-[52px]">
            <p className="text-[15px] text-hum-charcoal leading-[1.7] italic">
              &ldquo;{getDianaMessage()}&rdquo;
            </p>
          </div>
        </div>

        {/* The Checklist with Milestones */}
        <div className="mt-8 space-y-3">
          {buildStepListWithMilestones()}
        </div>

        {/* What Happens When You're Ready */}
        <div className="mt-8 animate-entrance delay-14">
          <div className="bg-forest rounded-2xl overflow-hidden">
            <div className="p-8 pb-0 text-center">
              <p className="text-xs font-semibold text-terra-clay uppercase tracking-wider mb-2">
                When you complete your prep
              </p>
              <h2 className="font-display text-hum-white text-2xl">
                What happens next?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mt-6">
              <div className="p-6 text-center md:border-r border-hum-white/10">
                <div className="w-10 h-10 rounded-full bg-hum-white/10 flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-5 h-5 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-hum-white">
                  Your profile is yours
                </p>
                <p className="text-xs text-hum-white/60 mt-1.5 leading-relaxed">
                  Share it with any employer, anywhere — it works whether you go
                  through HUM or not.
                </p>
              </div>
              <div className="p-6 text-center md:border-r border-hum-white/10">
                <div className="w-10 h-10 rounded-full bg-hum-white/10 flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-5 h-5 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-hum-white">
                  Get notified about roles
                </p>
                <p className="text-xs text-hum-white/60 mt-1.5 leading-relaxed">
                  We&apos;ll reach out when families in your area are looking. No
                  spam — only relevant matches.
                </p>
              </div>
              <div className="p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-hum-white/10 flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-5 h-5 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-hum-white">
                  Get considered first
                </p>
                <p className="text-xs text-hum-white/60 mt-1.5 leading-relaxed">
                  Candidates who complete prep stand out. When roles open up,
                  you&apos;re top of the list.
                </p>
              </div>
            </div>
            <div className="px-8 pb-8 pt-2 flex items-center justify-center gap-3">
              <button
                onClick={shareProfile}
                className="bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              >
                Share Your Profile
              </button>
              <button
                onClick={inviteFriend}
                className="bg-hum-white/10 hover:bg-hum-white/20 text-white font-medium text-sm px-6 py-3 rounded-full transition-colors border border-hum-white/20"
              >
                Invite a Friend
              </button>
            </div>
          </div>
        </div>

        {/* Referral nudge */}
        <div className="mt-4 animate-entrance delay-15">
          <div className="bg-hum-white border border-hum-sand/80 rounded-xl px-5 py-4 shadow-hum-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-terra-light flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-terra-clay"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-hum-body">
                  Know someone who&apos;d benefit from this?{" "}
                  <strong className="text-hum-charcoal">
                    Both of you get priority consideration.
                  </strong>
                </p>
              </div>
              <button
                onClick={inviteFriend}
                className="text-xs font-semibold text-terra-clay hover:text-terra-hover px-3 py-1.5 border border-terra-clay/30 rounded-full transition-colors whitespace-nowrap flex-shrink-0"
              >
                Invite a Friend
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-hum-gray mt-8">
          HUM helps household professionals build careers. Your data is yours —
          we never share without your permission.
        </p>
      </main>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Individual Checklist Step Component
   ═══════════════════════════════════════════════════════════════════ */

function ChecklistItem({
  step,
  isExpanded,
  onToggle,
  delayClass,
  profileSlug,
  firstName,
  locationCity,
  yearsExperience,
  activeStepRef,
}: {
  step: StepWithStatus;
  isExpanded: boolean;
  onToggle: (n: number) => void;
  delayClass: string;
  profileSlug: string;
  firstName: string;
  locationCity: string;
  yearsExperience: number;
  activeStepRef?: React.RefObject<HTMLDivElement>;
}) {
  const isCompleted = step.status === "completed";
  const isActive = step.isActive;
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  // Measure actual content height for smooth expand/collapse
  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [isExpanded]);

  // Step card styles with distinct states
  const getCardClasses = () => {
    const base = "rounded-xl px-6 py-5 cursor-pointer transition-all duration-300";
    if (isCompleted) {
      return `${base} bg-hum-white border border-hum-sand/80 step-card-completed shadow-hum-sm`;
    }
    if (isActive) {
      return `${base} bg-hum-white border-2 border-terra-clay/40 step-card-active shadow-hum-lg`;
    }
    if (step.isWarning) {
      return `${base} bg-hum-white border border-warning/30 shadow-hum-sm hover:shadow-hum-md`;
    }
    if (step.isHighImpact) {
      return `${base} bg-gradient-to-br from-hum-white to-hum-cream/50 border border-hum-sand/80 shadow-hum-sm hover:shadow-hum-md`;
    }
    // Upcoming: slightly muted but still readable
    return `${base} bg-hum-white/80 border border-hum-sand/60 shadow-hum-sm hover:shadow-hum-md`;
  };

  const getCircleClasses = () => {
    if (isCompleted) {
      return "step-circle-completed w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5";
    }
    if (isActive) {
      return "step-circle-active w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5";
    }
    if (step.isWarning) {
      return "w-8 h-8 rounded-full border-2 border-warning/60 bg-warning/10 flex items-center justify-center flex-shrink-0 mt-0.5";
    }
    return "w-8 h-8 rounded-full border-2 border-hum-sand flex items-center justify-center flex-shrink-0 mt-0.5";
  };

  return (
    <div
      ref={activeStepRef}
      className={`checklist-item ${isCompleted ? "completed" : ""} ${isActive ? "active" : ""} animate-entrance ${delayClass}`}
      onClick={() => onToggle(step.number)}
    >
      <div className={getCardClasses()}>
        <div className="flex items-start gap-4">
          {/* Step Circle */}
          <div className={getCircleClasses()}>
            {isCompleted ? (
              <CheckIcon className="w-4 h-4 text-white" />
            ) : step.isWarning && !isActive ? (
              <svg
                className="w-4 h-4 text-warning"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            ) : (
              <span
                className={`text-sm font-semibold ${isActive ? "text-white" : "text-hum-gray"}`}
              >
                {step.number}
              </span>
            )}
          </div>

          {/* Step Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div>
                {/* Insider tag for active step */}
                {isActive && step.insiderTag && (
                  <div className="flex items-center gap-2 mb-1">
                    <InsiderTag>{step.insiderTag}</InsiderTag>
                  </div>
                )}
                {/* Title row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className={`text-base font-semibold ${
                      isCompleted
                        ? "text-hum-charcoal/70"
                        : "text-hum-charcoal"
                    }`}
                  >
                    {step.title}
                  </h3>
                  {step.number === 2 && isCompleted && (
                    <span className="text-[9px] font-semibold text-forest bg-forest/10 px-1.5 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-flex">
                      AI-Proof
                    </span>
                  )}
                  {step.isHighImpact && !isActive && (
                    <InsiderTag>High impact</InsiderTag>
                  )}
                </div>
                {/* Warning subtitle */}
                {step.isWarning && !isCompleted && (
                  <span className="text-[10px] font-semibold text-warning uppercase tracking-wider">
                    Don&apos;t skip this — it can cost you the job
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isCompleted && (
                  <span className="text-xs font-medium text-success bg-success/10 px-2.5 py-1 rounded-full">
                    Complete
                  </span>
                )}
                <ChevronIcon
                  className={`w-4 h-4 text-hum-sand transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>
            <p
              className={`text-sm mt-1 ${
                isCompleted ? "text-hum-gray/70" : "text-hum-gray"
              }`}
            >
              {step.description}
            </p>
          </div>
        </div>

        {/* Expandable Content — uses measured height for smooth animation */}
        <div
          ref={contentRef}
          className={`expand-content mt-4 ml-12 ${isExpanded ? "open" : ""}`}
          style={{
            maxHeight: isExpanded ? `${contentHeight}px` : "0px",
          }}
        >
          <StepExpandedContent
            step={step}
            profileSlug={profileSlug}
            firstName={firstName}
            locationCity={locationCity}
            yearsExperience={yearsExperience}
          />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Expanded Content per Step
   ═══════════════════════════════════════════════════════════════════ */

function StepExpandedContent({
  step,
  profileSlug,
  firstName,
  locationCity,
  yearsExperience,
}: {
  step: StepWithStatus;
  profileSlug: string;
  firstName: string;
  locationCity: string;
  yearsExperience: number;
}) {
  const profileUrl = `hum.house/p/${profileSlug}`;
  const coverLetter = `Hi — I'm ${firstName}, a household professional with ${yearsExperience} years of experience in childcare, schedule management, and daily household operations for families in ${locationCity}. I'm looking for my next house manager role and would love to connect. Here's my professional profile: ${profileUrl}`;

  switch (step.number) {
    case 1:
      return (
        <>
          <div className="bg-sage-mist/60 border border-sage-light/60 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-hum-charcoal">
                  Your Profile Link
                </p>
                <p className="text-xs text-sage-dark mt-0.5 font-mono">
                  {profileUrl}
                </p>
              </div>
              <CopyButton text={profileUrl} label="Copy Link" />
            </div>
          </div>
          <div className="mt-3 bg-hum-cream/70 border border-hum-sand/60 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-hum-charcoal uppercase tracking-wider">
                Email-Ready Intro — Copy &amp; Send
              </p>
              <CopyButton text={coverLetter} label="Copy" />
            </div>
            <p className="text-sm text-hum-body leading-relaxed">
              {coverLetter}
            </p>
          </div>
          <div className="flex gap-2 mt-3">
            <a
              href="/prep/profile"
              className="text-xs font-medium text-hum-gray hover:text-hum-charcoal px-3 py-1.5 border border-hum-sand rounded-full transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              Edit Profile
            </a>
            <a
              href={`/p/${profileSlug}`}
              className="text-xs font-medium text-hum-gray hover:text-hum-charcoal px-3 py-1.5 border border-hum-sand rounded-full transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              Preview
            </a>
          </div>
        </>
      );

    case 2:
      return (
        <>
          <div className="bg-forest/[0.05] border border-forest/[0.1] rounded-lg px-5 py-4 mb-3">
            <p className="text-sm text-hum-body leading-relaxed">
              <strong className="text-forest">
                Why this career is growing while others shrink:
              </strong>{" "}
              House management is physical, relational, and inside someone&apos;s
              home. AI can automate spreadsheets — it can&apos;t read a
              child&apos;s mood, manage a home renovation, or build trust with a
              family. Demand keeps growing — there are 120+ open roles in South
              Florida alone right now.
            </p>
          </div>
          <div className="bg-hum-cream/60 border border-hum-sand/60 rounded-lg p-5">
            <p className="text-xs font-semibold text-hum-charcoal uppercase tracking-wider mb-3">
              A Day in the Life
            </p>
            <div className="space-y-2.5">
              {[
                {
                  time: "7 AM",
                  task: "Review schedule, confirm vendors, prep meal plan",
                },
                {
                  time: "9 AM",
                  task: "School logistics, manage cleaning crew, handle deliveries",
                },
                {
                  time: "12 PM",
                  task: "Lunch prep, pantry inventory, grocery orders, schedule maintenance",
                },
                {
                  time: "3 PM",
                  task: "After-school activities, dinner planning, brief parents on the day",
                },
              ].map((item) => (
                <div key={item.time} className="flex items-start gap-3">
                  <span className="text-xs text-hum-gray font-mono whitespace-nowrap mt-0.5">
                    {item.time}
                  </span>
                  <p className="text-sm text-hum-body">{item.task}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-hum-sand/40">
              <p className="text-sm text-hum-body">
                <strong>The core skill:</strong> Anticipating what needs to
                happen before anyone asks.
              </p>
            </div>
          </div>
        </>
      );

    case 3:
      return (
        <>
          <div className="bg-terra-light/50 border border-terra-clay/10 rounded-lg p-5">
            <p className="text-xs font-semibold text-terra-clay uppercase tracking-wider mb-4">
              Your Experience &rarr; House Manager Skills
            </p>
            <div className="space-y-3">
              {[
                {
                  did: `${yearsExperience} years childcare / nanny`,
                  means: "Schedule management & daily operations",
                },
                {
                  did: "Planned meals for families of 4-6",
                  means: "Meal planning & dietary management",
                },
                {
                  did: "Coordinated with parents daily",
                  means: "Proactive household communication",
                },
              ].map((skill) => (
                <div
                  key={skill.did}
                  className="skill-row flex items-center gap-3 bg-hum-white/60 rounded-lg px-4 py-3"
                >
                  <div className="flex-1">
                    <p className="text-[10px] text-hum-gray uppercase tracking-wider">
                      What you did
                    </p>
                    <p className="text-sm font-medium text-hum-charcoal mt-0.5">
                      {skill.did}
                    </p>
                  </div>
                  <span className="skill-arrow text-terra-clay text-lg">
                    &rarr;
                  </span>
                  <div className="flex-1">
                    <p className="text-[10px] text-terra-clay uppercase tracking-wider">
                      How families hear it
                    </p>
                    <p className="text-sm font-medium text-hum-charcoal mt-0.5">
                      {skill.means}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-terra-clay/10 flex items-start gap-2">
              <svg
                className="w-4 h-4 text-terra-clay flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm text-hum-body leading-relaxed">
                <strong>The difference:</strong>{" "}
                <em>
                  &ldquo;I was a nanny for {yearsExperience} years&rdquo;
                </em>{" "}
                &rarr;{" "}
                <em>
                  &ldquo;I managed daily household operations for a family of 5,
                  including meal planning, schedule coordination, and vendor
                  management.&rdquo;
                </em>{" "}
                Same experience. Completely different impression.
              </p>
            </div>
          </div>
          <a
            href={step.href}
            onClick={(e) => e.stopPropagation()}
            className="mt-4 w-full bg-terra-clay hover:bg-terra-hover text-hum-white font-semibold text-sm py-3.5 rounded-full transition-colors shadow-hum-md block text-center"
          >
            {step.ctaLabel}
          </a>
        </>
      );

    case 4:
      return (
        <>
          <div className="bg-terra-light/30 border border-terra-clay/10 rounded-lg px-5 py-4 mb-3">
            <div className="flex items-start gap-2">
              <InsiderTag>Insider tip</InsiderTag>
              <p className="text-sm text-hum-body leading-relaxed">
                Candidates with 3 confirmed references get{" "}
                <strong>2x more callbacks</strong> than those who say
                &ldquo;references available upon request.&rdquo; We see this
                across thousands of applications.
              </p>
            </div>
          </div>
          <a
            href={step.href}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-hum-charcoal hover:bg-hum-charcoal/90 text-hum-white font-medium text-sm py-3 rounded-full transition-colors block text-center"
          >
            {step.ctaLabel}
          </a>
        </>
      );

    case 5:
      return (
        <>
          <div className="bg-hum-white border border-hum-sand/60 rounded-lg p-5">
            <p className="text-sm text-hum-body leading-relaxed mb-4">
              Simulate a real family interview. The AI adapts to your experience
              and gives you a personalized feedback report after.
            </p>
            <div className="space-y-2">
              <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider">
                The #1 question families ask:
              </p>
              <p className="text-sm font-medium text-hum-charcoal italic">
                &ldquo;Walk me through how you&apos;d handle your first week in
                a new household.&rdquo;
              </p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="bg-hum-cream/80 rounded-lg p-3 border border-hum-sand/40">
                  <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider mb-1">
                    What most say
                  </p>
                  <p className="text-xs text-hum-gray leading-relaxed">
                    &ldquo;I&apos;d start by cleaning and organizing the house
                    and getting to know the routine.&rdquo;
                  </p>
                </div>
                <div className="bg-success/5 rounded-lg p-3 border border-success/20">
                  <p className="text-[10px] font-semibold text-success uppercase tracking-wider mb-1">
                    What gets hired
                  </p>
                  <p className="text-xs text-hum-charcoal leading-relaxed">
                    &ldquo;I&apos;d spend the first 3 days observing the
                    family&apos;s rhythms before changing anything — learning
                    their preferences, routines, and priorities.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
          <a
            href={step.href}
            onClick={(e) => e.stopPropagation()}
            className="mt-4 w-full bg-hum-charcoal hover:bg-hum-charcoal/90 text-hum-white font-semibold text-sm py-3.5 rounded-full transition-colors block text-center"
          >
            {step.ctaLabel}
          </a>
        </>
      );

    case 6:
      return (
        <>
          <div className="bg-warning/5 border border-warning/15 rounded-lg p-4 mb-3">
            <p className="text-sm text-hum-body leading-relaxed">
              <strong>Real talk:</strong> We&apos;ve seen excellent candidates
              lose placements because of a public Facebook post or an
              unprofessional profile picture. Families check your socials,
              political views, and lifestyle before they ever meet you. This
              takes 10 minutes and it protects everything else you&apos;ve built.
            </p>
          </div>
          <div className="space-y-2.5">
            {[
              {
                title: "Google your full name",
                desc: "What comes up first? That's what families see.",
              },
              {
                title: "Make personal social media private",
                desc: "Instagram, Facebook, TikTok — lock down anything that's not professional.",
              },
              {
                title: "Update your LinkedIn headline",
                desc: '"House Manager | [Top Skill] | [City]" — simple and searchable.',
              },
              {
                title: "Review your profile photos",
                desc: "Professional doesn't mean boring — but it should match the role.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 bg-hum-cream/40 rounded-lg px-4 py-3"
              >
                <div className="w-5 h-5 rounded border border-hum-sand flex items-center justify-center flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-hum-charcoal">
                    {item.title}
                  </p>
                  <p className="text-xs text-hum-gray">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      );

    case 7:
      return (
        <div className="bg-terra-light/50 border border-terra-clay/10 rounded-lg p-5">
          <div className="grid grid-cols-3 gap-3 text-center mb-4">
            <div>
              <p className="text-xs text-hum-gray mb-1">Starting</p>
              <p className="text-lg font-display text-hum-charcoal">
                $25-30<span className="text-xs font-sans text-hum-gray">/hr</span>
              </p>
              <p className="text-[10px] text-hum-gray">New to HM roles</p>
            </div>
            <div className="border-x border-terra-clay/10 px-2">
              <p className="text-xs text-terra-clay font-medium mb-1">
                You&apos;re Here
              </p>
              <p className="text-lg font-display text-terra-clay">
                $28-35
                <span className="text-xs font-sans text-terra-clay/60">/hr</span>
              </p>
              <p className="text-[10px] text-hum-gray">Transferring in</p>
            </div>
            <div>
              <p className="text-xs text-hum-gray mb-1">Experienced</p>
              <p className="text-lg font-display text-hum-charcoal">
                $38-50<span className="text-xs font-sans text-hum-gray">/hr</span>
              </p>
              <p className="text-[10px] text-hum-gray">3+ years direct HM</p>
            </div>
          </div>
          <div className="bg-success/5 border border-success/15 rounded-lg px-4 py-3 mb-3">
            <p className="text-sm text-hum-body leading-relaxed">
              <strong className="text-success">Here&apos;s the thing:</strong>{" "}
              Families who find someone great don&apos;t want to lose them. Most
              house managers see a raise within <strong>1-3 months</strong> if
              they do a good job. Start at the right rate, prove yourself, and
              the money follows fast.
            </p>
          </div>
          <div className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-warning flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xs text-hum-gray leading-relaxed">
              <strong className="text-hum-body">
                Coming in too high kills your chances.
              </strong>{" "}
              The #1 reason strong candidates don&apos;t get callbacks is pricing
              above their experience level. Start right — you&apos;ll grow into
              top-tier pay faster than you think.
            </p>
          </div>
        </div>
      );

    case 8:
      return (
        <div className="space-y-2">
          <p className="text-[10px] font-semibold text-hum-charcoal uppercase tracking-wider px-1 pt-1">
            Non-Negotiable
          </p>
          {[
            {
              icon: (
                <svg
                  className="w-3 h-3 text-warning"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              ),
              title: "Pass a Background Check",
              desc: "Every family requires this. No exceptions — you're in their home.",
              badge: "Required",
              badgeColor: "text-warning",
            },
            {
              icon: (
                <svg
                  className="w-3 h-3 text-warning"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0h-3m3 0h2m2 0a1 1 0 001-1v-4a1 1 0 00-.7-.96l-2.8-.93A1 1 0 0014 9.04V8"
                  />
                </svg>
              ),
              title: "Valid Driver's License",
              desc: "Errands, school runs, appointments — you'll be driving daily.",
              badge: "Required",
              badgeColor: "text-warning",
            },
          ].map((cert) => (
            <div
              key={cert.title}
              className="flex items-center justify-between bg-warning/5 border border-warning/15 rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-warning/15 flex items-center justify-center">
                  {cert.icon}
                </div>
                <div>
                  <span className="text-sm font-medium text-hum-charcoal">
                    {cert.title}
                  </span>
                  <p className="text-[11px] text-hum-gray">{cert.desc}</p>
                </div>
              </div>
              <span
                className={`text-xs ${cert.badgeColor} font-semibold whitespace-nowrap`}
              >
                {cert.badge}
              </span>
            </div>
          ))}

          <p className="text-[10px] font-semibold text-hum-charcoal uppercase tracking-wider px-1 pt-3">
            Recommended
          </p>
          <div className="flex items-center justify-between bg-hum-cream/60 rounded-lg px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded bg-success/10 flex items-center justify-center">
                <CheckIcon className="w-3 h-3 text-success" />
              </div>
              <div>
                <span className="text-sm text-hum-charcoal">
                  CPR / First Aid
                </span>
                <p className="text-[11px] text-hum-gray">
                  Expected for any household with children.
                </p>
              </div>
            </div>
            <span className="text-xs text-success font-medium">
              Recommended
            </span>
          </div>
          <div className="flex items-center justify-between bg-hum-cream/60 rounded-lg px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded bg-hum-sand/60 flex items-center justify-center">
                <CheckIcon className="w-3 h-3 text-hum-gray" />
              </div>
              <div>
                <span className="text-sm text-hum-charcoal">
                  Food Safety / ServSafe
                </span>
                <p className="text-[11px] text-hum-gray">
                  Matters for roles with meal prep — not all positions need it.
                </p>
              </div>
            </div>
            <span className="text-xs text-hum-gray font-medium">
              Role-dependent
            </span>
          </div>

          <p className="text-[10px] font-semibold text-hum-charcoal uppercase tracking-wider px-1 pt-3">
            Sets You Apart
          </p>
          <div className="flex items-center justify-between bg-hum-cream/60 rounded-lg px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded bg-terra-light flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-terra-clay"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <div>
                <span className="text-sm text-hum-charcoal">
                  Household Management Certification
                </span>
                <p className="text-[11px] text-hum-gray">
                  Shows you take the profession seriously. Families notice.
                </p>
              </div>
            </div>
            <span className="text-xs text-terra-clay font-medium">
              Differentiator
            </span>
          </div>
        </div>
      );

    default:
      return (
        <a
          href={step.href}
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-hum-charcoal hover:bg-hum-charcoal/90 text-hum-white font-medium text-sm py-3 rounded-full transition-colors block text-center"
        >
          {step.ctaLabel}
        </a>
      );
  }
}
