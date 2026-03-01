"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// ── Types ────────────────────────────────────────────────────────────────

interface ProfileData {
  first_name: string;
  last_name: string;
  headline: string;
  about_narrative: string;
  location_city: string;
  location_state: string;
  start_availability: string;
  schedule_preference: string;
  arrangement: string;
  photo_url: string;
}

interface ProfileBuilderClientProps {
  initialData: ProfileData;
}

type SaveStatus = "idle" | "saving" | "saved" | "error";

// ── Guided question answers (not saved directly — used to generate fields) ───

interface GuidedAnswers {
  background: string;
  years_experience: string;
  passion: string;
  differentiator: string;
}

// ── US States ────────────────────────────────────────────────────────────

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
  "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas",
  CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho",
  IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
  MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia",
  WI: "Wisconsin", WY: "Wyoming", DC: "District of Columbia",
};

const BACKGROUND_OPTIONS = [
  { value: "childcare", label: "Childcare & Nannying" },
  { value: "hospitality", label: "Hospitality & Hotels" },
  { value: "education", label: "Education & Teaching" },
  { value: "military", label: "Military Service" },
  { value: "corporate", label: "Corporate Operations" },
  { value: "personal_assistant", label: "Personal / Executive Assistant" },
  { value: "household_management", label: "Household Management" },
  { value: "other", label: "Other" },
];

const BACKGROUND_LABELS: Record<string, string> = {
  childcare: "childcare and nannying",
  hospitality: "hospitality",
  education: "education",
  military: "military service",
  corporate: "corporate operations",
  personal_assistant: "personal and executive support",
  household_management: "household management",
  other: "professional service",
};

// ── Narrative & headline generators ─────────────────────────────────────

function generateNarrative(answers: GuidedAnswers): string {
  const { background, years_experience, passion, differentiator } = answers;
  if (!background && !passion && !differentiator) return "";

  const bgLabel = BACKGROUND_LABELS[background] || "professional service";
  const yearsText = years_experience
    ? `With ${years_experience} ${Number(years_experience) === 1 ? "year" : "years"} of experience in ${bgLabel}, I`
    : `With a strong background in ${bgLabel}, I`;

  const passionText = passion?.trim() ? passion.trim() : "";
  const diffText = differentiator?.trim() ? differentiator.trim() : "";

  const parts = [`${yearsText} bring a deep commitment to the families I serve.`];
  if (passionText) parts.push(passionText);
  if (diffText) parts.push(diffText);

  return parts.join(" ");
}

function generateHeadline(
  background: string,
  yearsExp: string,
  city: string,
  state: string
): string {
  const bgLabel = background
    ? BACKGROUND_OPTIONS.find((o) => o.value === background)?.label ?? background
    : "House Manager";
  const locationPart =
    city && state ? ` | ${city}, ${state}` : city ? ` | ${city}` : "";
  const yearsPart = yearsExp ? ` with ${yearsExp}+ yrs experience` : "";
  return `${bgLabel}${yearsPart}${locationPart}`;
}

// ── Debounced auto-save hook ─────────────────────────────────────────────

function useAutoSave(data: ProfileData, initialData: ProfileData) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialRef = useRef(initialData);
  const lastSavedRef = useRef(JSON.stringify(initialData));

  const save = useCallback(async (toSave: ProfileData) => {
    const serialized = JSON.stringify(toSave);
    if (serialized === lastSavedRef.current) return;

    setSaveStatus("saving");
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: serialized,
      });

      if (res.ok) {
        lastSavedRef.current = serialized;
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus((s) => (s === "saved" ? "idle" : s)), 2000);
      } else {
        setSaveStatus("error");
      }
    } catch {
      setSaveStatus("error");
    }
  }, []);

  useEffect(() => {
    if (JSON.stringify(data) === JSON.stringify(initialRef.current)) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => save(data), 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [data, save]);

  // Expose an immediate save function for use on screen transitions
  const saveNow = useCallback(() => save(data), [save, data]);

  return { saveStatus, saveNow };
}

// ── Icons ────────────────────────────────────────────────────────────────

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <circle cx="12" cy="13" r="3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
    </svg>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

// ── Step indicator ────────────────────────────────────────────────────────

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`
            rounded-full transition-all duration-300
            ${i + 1 === current
              ? "w-6 h-2 bg-terra-clay"
              : i + 1 < current
                ? "w-2 h-2 bg-terra-clay/40"
                : "w-2 h-2 bg-hum-sand"
            }
          `}
        />
      ))}
    </div>
  );
}

// ── Screen wrapper with slide transition ─────────────────────────────────

function ScreenSlide({
  children,
  visible,
  direction,
}: {
  children: React.ReactNode;
  visible: boolean;
  direction: "left" | "right" | "none";
}) {
  const translateMap = {
    left: visible ? "translateX(0)" : "translateX(-48px)",
    right: visible ? "translateX(0)" : "translateX(48px)",
    none: "translateX(0)",
  };
  return (
    <div
      style={{
        transition: "opacity 280ms ease, transform 280ms ease",
        opacity: visible ? 1 : 0,
        transform: translateMap[direction],
        pointerEvents: visible ? "auto" : "none",
        position: visible ? "relative" : "absolute",
        width: "100%",
      }}
      aria-hidden={!visible}
    >
      {children}
    </div>
  );
}

// ── Pill selector ─────────────────────────────────────────────────────────

function PillSelector<T extends string>({
  options,
  value,
  onChange,
  name,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  name: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`
            inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer
            transition-all duration-200 text-sm
            ${value === opt.value
              ? "bg-terra-light border-terra-clay/40 text-terra-clay font-medium"
              : "bg-hum-cream/50 border-hum-sand/80 text-hum-body hover:border-terra-clay/30"
            }
          `}
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="sr-only"
          />
          <div
            className={`
              w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0
              ${value === opt.value ? "border-terra-clay" : "border-hum-sand"}
            `}
          >
            {value === opt.value && (
              <div className="w-2 h-2 rounded-full bg-terra-clay" />
            )}
          </div>
          <span>{opt.label}</span>
        </label>
      ))}
    </div>
  );
}

// ── Section label ─────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider mb-1">
      {children}
    </p>
  );
}

// ── Card wrapper ──────────────────────────────────────────────────────────

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-hum-white border border-hum-sand/80 rounded-2xl px-6 sm:px-8 py-6 shadow-hum-sm ${className}`}>
      {children}
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────

export function ProfileBuilderClient({ initialData }: ProfileBuilderClientProps) {
  const router = useRouter();
  const [currentScreen, setCurrentScreen] = useState(1);
  const [slideDirection, setSlideDirection] = useState<"left" | "right" | "none">("none");

  const [formData, setFormData] = useState<ProfileData>(initialData);
  const [photoPreview, setPhotoPreview] = useState<string | null>(initialData.photo_url || null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Guided answers for screen 2 — used to generate narrative & headline
  const [guidedAnswers, setGuidedAnswers] = useState<GuidedAnswers>({
    background: "",
    years_experience: "",
    passion: "",
    differentiator: "",
  });

  const { saveStatus, saveNow } = useAutoSave(formData, initialData);

  const updateField = useCallback(
    <K extends keyof ProfileData>(field: K, value: ProfileData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const updateGuided = useCallback(
    <K extends keyof GuidedAnswers>(field: K, value: GuidedAnswers[K]) => {
      setGuidedAnswers((prev) => {
        const next = { ...prev, [field]: value };
        // Regenerate derived fields immediately
        const narrative = generateNarrative(next);
        const headline = generateHeadline(
          next.background,
          next.years_experience,
          formData.location_city,
          formData.location_state
        );
        setFormData((fd) => ({
          ...fd,
          about_narrative: narrative,
          headline,
        }));
        return next;
      });
    },
    [formData.location_city, formData.location_state]
  );

  // Re-generate headline when location changes on screen 3
  useEffect(() => {
    if (!guidedAnswers.background) return;
    const headline = generateHeadline(
      guidedAnswers.background,
      guidedAnswers.years_experience,
      formData.location_city,
      formData.location_state
    );
    setFormData((fd) => ({ ...fd, headline }));
  }, [formData.location_city, formData.location_state, guidedAnswers.background, guidedAnswers.years_experience]);

  // ── Screen navigation ──

  const goToScreen = useCallback(
    (next: number) => {
      const direction = next > currentScreen ? "right" : "left";
      setSlideDirection(direction);
      saveNow();
      setCurrentScreen(next);
    },
    [currentScreen, saveNow]
  );

  // ── Photo handling ──

  const handlePhotoFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      if (file.size > 5 * 1024 * 1024) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setPhotoPreview(dataUrl);
        updateField("photo_url", dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [updateField]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handlePhotoFile(file);
    },
    [handlePhotoFile]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handlePhotoFile(file);
    },
    [handlePhotoFile]
  );

  // ── Save & finish ──

  const handleSaveAndContinue = useCallback(async () => {
    await saveNow();
    router.push("/prep");
  }, [saveNow, router]);

  // ── Save status indicator ──

  const saveIndicator = (
    <div className="flex items-center gap-1.5 text-xs font-medium" aria-live="polite">
      {saveStatus === "saving" && (
        <>
          <div className="w-2 h-2 rounded-full bg-warning animate-pulse" />
          <span className="text-hum-gray">Saving...</span>
        </>
      )}
      {saveStatus === "saved" && (
        <>
          <CheckCircleIcon className="w-3.5 h-3.5 text-success" />
          <span className="text-success">Saved</span>
        </>
      )}
      {saveStatus === "error" && (
        <>
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-red-500">Save failed</span>
        </>
      )}
    </div>
  );

  // ── Photo upload widget (reused on Screen 1 & Screen 4) ──

  const photoUpload = (
    <div className="flex-shrink-0">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload photo"
        className={`
          w-28 h-28 rounded-2xl border-2 border-dashed cursor-pointer
          flex flex-col items-center justify-center gap-1.5
          transition-all duration-200 overflow-hidden
          ${isDragging
            ? "border-terra-clay bg-terra-light scale-105"
            : photoPreview
              ? "border-transparent"
              : "border-hum-sand hover:border-terra-clay/50 hover:bg-terra-light/30"
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
      >
        {photoPreview ? (
          <img
            src={photoPreview}
            alt="Profile photo"
            className="w-full h-full object-cover rounded-xl"
          />
        ) : (
          <>
            <CameraIcon className="w-6 h-6 text-hum-gray" />
            <span className="text-[10px] text-hum-gray font-medium">Add photo</span>
          </>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label="Upload photo file"
      />
      {photoPreview && (
        <button
          type="button"
          className="text-[10px] text-hum-gray hover:text-terra-clay mt-1.5 w-full text-center transition-colors"
          onClick={() => {
            setPhotoPreview(null);
            updateField("photo_url", "");
            if (fileInputRef.current) fileInputRef.current.value = "";
          }}
        >
          Remove
        </button>
      )}
    </div>
  );

  // ── Preview card (Screen 4) ──

  const profilePreview = (
    <Card className="!bg-gradient-to-br from-hum-cream to-hum-white">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-hum-sand/60 flex items-center justify-center">
          {photoPreview ? (
            <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-2xl font-display text-hum-gray/60">
              {formData.first_name?.[0] ?? "?"}
            </span>
          )}
        </div>

        {/* Name & headline */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-hum-charcoal text-xl leading-tight">
            {formData.first_name || formData.last_name
              ? `${formData.first_name} ${formData.last_name}`.trim()
              : "Your Name"}
          </h3>
          <p className="text-sm text-terra-clay font-medium mt-0.5 leading-snug">
            {formData.headline || "Your headline will appear here"}
          </p>
          {(formData.location_city || formData.location_state) && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-hum-gray">
              <MapPinIcon className="w-3 h-3" />
              <span>
                {[formData.location_city, formData.location_state]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* About */}
      {formData.about_narrative && (
        <div className="mt-4 pt-4 border-t border-hum-sand/60">
          <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider mb-2">About</p>
          <p className="text-sm text-hum-body leading-relaxed">{formData.about_narrative}</p>
        </div>
      )}

      {/* Availability row */}
      {(formData.start_availability || formData.schedule_preference || formData.arrangement) && (
        <div className="mt-4 pt-4 border-t border-hum-sand/60 flex flex-wrap gap-3">
          {formData.start_availability && (
            <div className="flex items-center gap-1.5 text-xs text-hum-body">
              <CalendarIcon className="w-3.5 h-3.5 text-terra-clay/70" />
              <span>
                Available{" "}
                {new Date(formData.start_availability + "T00:00:00").toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "numeric" }
                )}
              </span>
            </div>
          )}
          {formData.schedule_preference && (
            <span className="px-2.5 py-0.5 bg-sage/10 text-sage rounded-full text-xs capitalize">
              {formData.schedule_preference}
            </span>
          )}
          {formData.arrangement && (
            <span className="px-2.5 py-0.5 bg-forest/10 text-forest rounded-full text-xs capitalize">
              {formData.arrangement}
            </span>
          )}
        </div>
      )}
    </Card>
  );

  // ── Render ──

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Navigation */}
      <nav className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-md sticky top-0 z-50 animate-entrance">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => (currentScreen > 1 ? goToScreen(currentScreen - 1) : router.push("/prep"))}
              className="flex items-center gap-1.5 text-sm text-hum-gray hover:text-hum-charcoal transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div className="h-4 w-px bg-hum-sand" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center">
                <span className="text-white text-xs font-semibold tracking-wide">H</span>
              </div>
              <span className="font-display text-hum-charcoal text-lg">HUM</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {saveIndicator}
            <StepIndicator current={currentScreen} total={4} />
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pt-8 pb-20 overflow-hidden">
        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SCREEN 1: Basics */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <ScreenSlide visible={currentScreen === 1} direction={currentScreen === 1 ? "none" : "left"}>
          <div className="mb-8 animate-entrance delay-1">
            <p className="text-[10px] font-semibold text-terra-clay uppercase tracking-wider mb-1">
              Step 1 of 4
            </p>
            <h1 className="font-display text-hum-charcoal text-2xl sm:text-3xl">
              Let&apos;s start with the basics
            </h1>
            <p className="text-sm text-hum-gray mt-2 max-w-lg">
              This takes about 5 minutes. We&apos;ll help you build a profile that gets noticed by the right families.
            </p>
          </div>

          <Card>
            <SectionLabel>Photo & Basics</SectionLabel>
            <p className="text-xs text-hum-gray mb-5">
              Profiles with a photo get 3x more family interest.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              {photoUpload}

              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first_name" className="block text-xs font-medium text-hum-charcoal mb-1.5">
                      First name
                    </label>
                    <input
                      id="first_name"
                      type="text"
                      value={formData.first_name}
                      onChange={(e) => updateField("first_name", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50"
                      placeholder="Maria"
                    />
                  </div>
                  <div>
                    <label htmlFor="last_name" className="block text-xs font-medium text-hum-charcoal mb-1.5">
                      Last name
                    </label>
                    <input
                      id="last_name"
                      type="text"
                      value={formData.last_name}
                      onChange={(e) => updateField("last_name", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50"
                      placeholder="Rodriguez"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="location_city" className="block text-xs font-medium text-hum-charcoal mb-1.5">
                      City
                    </label>
                    <input
                      id="location_city"
                      type="text"
                      value={formData.location_city}
                      onChange={(e) => updateField("location_city", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50"
                      placeholder="Miami"
                    />
                  </div>
                  <div>
                    <label htmlFor="location_state" className="block text-xs font-medium text-hum-charcoal mb-1.5">
                      State
                    </label>
                    <select
                      id="location_state"
                      value={formData.location_state}
                      onChange={(e) => updateField("location_state", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%235A5A5A'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 0.75rem center",
                        backgroundSize: "1rem",
                      }}
                    >
                      <option value="">Select state</option>
                      {US_STATES.map((abbr) => (
                        <option key={abbr} value={abbr}>
                          {STATE_NAMES[abbr]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-8 flex items-center justify-between">
            <Link href="/prep" className="text-sm text-hum-gray hover:text-hum-charcoal transition-colors">
              Back to checklist
            </Link>
            <button
              type="button"
              onClick={() => goToScreen(2)}
              className="inline-flex items-center gap-2 bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors shadow-hum-md"
            >
              Next: Your background
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </ScreenSlide>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SCREEN 2: About */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <ScreenSlide
          visible={currentScreen === 2}
          direction={currentScreen < 2 ? "left" : slideDirection === "left" ? "left" : "right"}
        >
          <div className="mb-8">
            <p className="text-[10px] font-semibold text-terra-clay uppercase tracking-wider mb-1">
              Step 2 of 4
            </p>
            <h1 className="font-display text-hum-charcoal text-2xl sm:text-3xl">
              Tell families about yourself
            </h1>
            <p className="text-sm text-hum-gray mt-2 max-w-lg">
              Answer a few questions and we&apos;ll write your profile for you.
            </p>
          </div>

          <Card>
            <SectionLabel>Your background</SectionLabel>

            <div className="space-y-6">
              {/* Background dropdown */}
              <div>
                <label htmlFor="background" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  What&apos;s your professional background?
                </label>
                <select
                  id="background"
                  value={guidedAnswers.background}
                  onChange={(e) => updateGuided("background", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%235A5A5A'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0.75rem center",
                    backgroundSize: "1rem",
                  }}
                >
                  <option value="">Select your background</option>
                  {BACKGROUND_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Years of experience */}
              <div>
                <label htmlFor="years_experience" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  How many years of relevant experience do you have?
                </label>
                <input
                  id="years_experience"
                  type="number"
                  min="0"
                  max="50"
                  value={guidedAnswers.years_experience}
                  onChange={(e) => updateGuided("years_experience", e.target.value)}
                  className="w-full sm:w-40 px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50"
                  placeholder="e.g. 5"
                />
              </div>

              {/* Passion */}
              <div>
                <label htmlFor="passion" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  What are you most passionate about in this work?
                </label>
                <p className="text-xs text-hum-gray mb-2">Write 2-3 sentences. Be specific — families love authenticity.</p>
                <textarea
                  id="passion"
                  value={guidedAnswers.passion}
                  onChange={(e) => updateGuided("passion", e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-3 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50 resize-none leading-relaxed"
                  placeholder="I love creating calm, organized spaces where families can actually relax and enjoy each other..."
                />
              </div>

              {/* Differentiator */}
              <div>
                <label htmlFor="differentiator" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  What makes you different from other candidates?
                </label>
                <p className="text-xs text-hum-gray mb-2">Think about a specific skill, approach, or experience that sets you apart.</p>
                <textarea
                  id="differentiator"
                  value={guidedAnswers.differentiator}
                  onChange={(e) => updateGuided("differentiator", e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-3 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50 resize-none leading-relaxed"
                  placeholder="My background in hospitality means I anticipate needs before they're asked. I also speak fluent Spanish and Portuguese, which many families find invaluable..."
                />
              </div>
            </div>
          </Card>

          {/* Live preview of generated narrative */}
          {formData.about_narrative && (
            <div className="mt-4 rounded-2xl border border-terra-clay/20 bg-terra-light/30 px-6 py-4">
              <p className="text-[10px] font-semibold text-terra-clay uppercase tracking-wider mb-2">
                Preview — how your profile will read
              </p>
              <p className="text-sm text-hum-body leading-relaxed italic">&ldquo;{formData.about_narrative}&rdquo;</p>
              <p className="text-[10px] text-hum-gray mt-2">You can edit this on the review screen.</p>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToScreen(1)}
              className="text-sm text-hum-gray hover:text-hum-charcoal transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => goToScreen(3)}
              className="inline-flex items-center gap-2 bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors shadow-hum-md"
            >
              Next: Availability
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </ScreenSlide>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SCREEN 3: Availability */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <ScreenSlide
          visible={currentScreen === 3}
          direction={currentScreen < 3 ? "left" : slideDirection === "left" ? "left" : "right"}
        >
          <div className="mb-8">
            <p className="text-[10px] font-semibold text-terra-clay uppercase tracking-wider mb-1">
              Step 3 of 4
            </p>
            <h1 className="font-display text-hum-charcoal text-2xl sm:text-3xl">
              Your availability
            </h1>
            <p className="text-sm text-hum-gray mt-2 max-w-lg">
              Families search by schedule and arrangement — this helps us match you to the right ones.
            </p>
          </div>

          <Card>
            <div className="space-y-7">
              {/* Start date */}
              <div>
                <label htmlFor="start_availability" className="block text-sm font-medium text-hum-charcoal mb-2">
                  When could you start?
                </label>
                <input
                  id="start_availability"
                  type="date"
                  value={formData.start_availability}
                  onChange={(e) => updateField("start_availability", e.target.value)}
                  className="w-full sm:w-64 px-3.5 py-2.5 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all"
                />
              </div>

              {/* Schedule preference */}
              <div>
                <p className="text-sm font-medium text-hum-charcoal mb-3">
                  What kind of schedule works best for you?
                </p>
                <PillSelector
                  options={[
                    { value: "full-time", label: "Full-time" },
                    { value: "part-time", label: "Part-time" },
                    { value: "flexible", label: "Flexible" },
                  ]}
                  value={formData.schedule_preference}
                  onChange={(v) => updateField("schedule_preference", v)}
                  name="schedule_preference"
                />
              </div>

              {/* Arrangement */}
              <div>
                <p className="text-sm font-medium text-hum-charcoal mb-3">
                  Are you open to living with the family?
                </p>
                <PillSelector
                  options={[
                    { value: "live-in", label: "Live-in" },
                    { value: "live-out", label: "Live-out" },
                    { value: "either", label: "Either" },
                  ]}
                  value={formData.arrangement}
                  onChange={(v) => updateField("arrangement", v)}
                  name="arrangement"
                />
              </div>
            </div>
          </Card>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToScreen(2)}
              className="text-sm text-hum-gray hover:text-hum-charcoal transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => goToScreen(4)}
              className="inline-flex items-center gap-2 bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors shadow-hum-md"
            >
              Review your profile
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </ScreenSlide>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* SCREEN 4: Review */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <ScreenSlide
          visible={currentScreen === 4}
          direction={currentScreen < 4 ? "left" : "right"}
        >
          <div className="mb-8">
            <p className="text-[10px] font-semibold text-terra-clay uppercase tracking-wider mb-1">
              Step 4 of 4
            </p>
            <h1 className="font-display text-hum-charcoal text-2xl sm:text-3xl">
              Review your profile
            </h1>
            <p className="text-sm text-hum-gray mt-2 max-w-lg">
              This is how families will see you. Everything looks great — hit save when you&apos;re ready.
            </p>
          </div>

          {/* Profile preview */}
          {profilePreview}

          {/* Edit links */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => goToScreen(1)}
              className="flex items-center justify-between px-4 py-3 rounded-xl border border-hum-sand/80 bg-hum-white hover:border-terra-clay/30 transition-colors text-sm text-hum-body"
            >
              <span>Photo &amp; Basics</span>
              <span className="text-terra-clay text-xs font-medium">Edit</span>
            </button>
            <button
              type="button"
              onClick={() => goToScreen(2)}
              className="flex items-center justify-between px-4 py-3 rounded-xl border border-hum-sand/80 bg-hum-white hover:border-terra-clay/30 transition-colors text-sm text-hum-body"
            >
              <span>Background &amp; About</span>
              <span className="text-terra-clay text-xs font-medium">Edit</span>
            </button>
            <button
              type="button"
              onClick={() => goToScreen(3)}
              className="flex items-center justify-between px-4 py-3 rounded-xl border border-hum-sand/80 bg-hum-white hover:border-terra-clay/30 transition-colors text-sm text-hum-body"
            >
              <span>Availability</span>
              <span className="text-terra-clay text-xs font-medium">Edit</span>
            </button>
          </div>

          {/* Editable about narrative override */}
          <Card className="mt-4">
            <SectionLabel>Fine-tune your story</SectionLabel>
            <p className="text-xs text-hum-gray mb-3">
              We generated this from your answers. Feel free to edit it directly.
            </p>
            <textarea
              value={formData.about_narrative}
              onChange={(e) => updateField("about_narrative", e.target.value)}
              rows={5}
              className="w-full px-3.5 py-3 text-sm text-hum-charcoal bg-hum-cream/50 border border-hum-sand/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/20 focus:border-terra-clay/40 transition-all placeholder:text-hum-gray/50 resize-none leading-relaxed"
              placeholder="Your profile narrative will appear here once you answer the questions on the previous screen."
            />
            <p className="text-[10px] text-hum-gray mt-1.5 text-right">
              {formData.about_narrative.length > 0 ? `${formData.about_narrative.length} characters` : ""}
            </p>
          </Card>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goToScreen(3)}
              className="text-sm text-hum-gray hover:text-hum-charcoal transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSaveAndContinue}
              className="inline-flex items-center gap-2 bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors shadow-hum-md"
            >
              Looks good — Save &amp; Continue
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </ScreenSlide>

        <p className="text-center text-xs text-hum-gray mt-10">
          Your progress is saved automatically as you type.
        </p>
      </main>
    </div>
  );
}
