"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  WorkPreferences,
  DEFAULT_WORK_PREFERENCES,
  LANGUAGE_OPTIONS,
} from "@/types/work-preferences";

interface WorkPreferencesSectionProps {
  candidateId: string;
  initialPreferences?: Partial<WorkPreferences>;
}

const DEBOUNCE_MS = 1000;

function Toggle({
  checked,
  onChange,
  label,
  note,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
  label: string;
  note?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-hum-charcoal">{label}</p>
        {note && <p className="text-xs text-hum-gray mt-0.5">{note}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:ring-offset-2 ${
          checked ? "bg-terra-clay" : "bg-hum-sand"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-hum-sm ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function LanguageSelector({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (languages: string[]) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-hum-charcoal mb-2">Languages</p>
      <div className="flex flex-wrap gap-2">
        {LANGUAGE_OPTIONS.map((lang) => {
          const isSelected = selected.includes(lang);
          return (
            <button
              key={lang}
              type="button"
              onClick={() => {
                if (isSelected) {
                  onChange(selected.filter((l) => l !== lang));
                } else {
                  onChange([...selected, lang]);
                }
              }}
              className={`text-xs font-medium rounded-full px-3.5 py-1.5 transition-colors ${
                isSelected
                  ? "bg-terra-clay text-white"
                  : "bg-hum-cream text-hum-charcoal hover:bg-hum-sand"
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SalaryInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: number | null;
  onChange: (val: number | null) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-hum-charcoal block mb-1.5">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-hum-gray">
          $
        </span>
        <input
          type="number"
          min={0}
          step={1}
          value={value ?? ""}
          onChange={(e) => {
            const raw = e.target.value;
            onChange(raw === "" ? null : Number(raw));
          }}
          placeholder={placeholder}
          className="w-full rounded-lg border border-hum-sand bg-hum-white pl-7 pr-12 py-2 text-sm text-hum-charcoal placeholder:text-hum-gray/50 focus:border-terra-clay focus:ring-1 focus:ring-terra-clay/30 focus:outline-none"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-hum-gray">
          /hr
        </span>
      </div>
    </div>
  );
}

export default function WorkPreferencesSection({
  candidateId,
  initialPreferences,
}: WorkPreferencesSectionProps) {
  const [prefs, setPrefs] = useState<WorkPreferences>({
    ...DEFAULT_WORK_PREFERENCES,
    ...initialPreferences,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, []);

  const savePreferences = useCallback(
    async (data: WorkPreferences) => {
      setSaving(true);
      setError(null);
      try {
        const res = await fetch("/api/candidate/work-preferences", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            candidate_id: candidateId,
            ...data,
          }),
        });
        if (!res.ok) throw new Error("Failed to save preferences");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      } finally {
        setSaving(false);
      }
    },
    [candidateId]
  );

  const debouncedSave = useCallback(
    (data: WorkPreferences) => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        savePreferences(data);
      }, DEBOUNCE_MS);
    },
    [savePreferences]
  );

  const updateField = useCallback(
    <K extends keyof WorkPreferences>(field: K, value: WorkPreferences[K]) => {
      setPrefs((prev) => {
        const updated = { ...prev, [field]: value };
        debouncedSave(updated);
        return updated;
      });
    },
    [debouncedSave]
  );

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-hum-charcoal font-display">
            Work Preferences
          </h2>
          <p className="text-xs text-hum-gray mt-0.5">
            Let families know what you&apos;re looking for.
          </p>
        </div>
        {saving && (
          <span className="text-xs text-hum-gray animate-pulse">
            Saving...
          </span>
        )}
      </div>

      {error && (
        <div className="mb-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Toggles */}
      <div className="divide-y divide-hum-sand/60">
        <Toggle
          label="Willing to travel"
          checked={prefs.willing_to_travel}
          onChange={(val) => updateField("willing_to_travel", val)}
        />
        <Toggle
          label="Comfortable with pets"
          checked={prefs.pet_comfortable}
          onChange={(val) => updateField("pet_comfortable", val)}
        />
        <Toggle
          label="Has driver's license"
          checked={prefs.has_drivers_license}
          onChange={(val) => updateField("has_drivers_license", val)}
        />
        <Toggle
          label="Has reliable vehicle"
          checked={prefs.has_reliable_vehicle}
          onChange={(val) => updateField("has_reliable_vehicle", val)}
        />
        <Toggle
          label="Background check clearable"
          checked={prefs.background_check_clearable ?? false}
          onChange={(val) => updateField("background_check_clearable", val)}
          note="HUM runs background checks as part of our process"
        />
      </div>

      {/* Languages */}
      <div className="mt-5 pt-5 border-t border-hum-sand/60">
        <LanguageSelector
          selected={prefs.languages}
          onChange={(langs) => updateField("languages", langs)}
        />
      </div>

      {/* Salary Range */}
      <div className="mt-5 pt-5 border-t border-hum-sand/60">
        <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider mb-3">
          Salary Expectations
        </p>
        <div className="grid grid-cols-2 gap-4">
          <SalaryInput
            label="Minimum"
            value={prefs.salary_min}
            onChange={(val) => updateField("salary_min", val)}
            placeholder="25"
          />
          <SalaryInput
            label="Maximum"
            value={prefs.salary_max}
            onChange={(val) => updateField("salary_max", val)}
            placeholder="45"
          />
        </div>
      </div>

      {/* Motivation Statement */}
      <div className="mt-5 pt-5 border-t border-hum-sand/60">
        <label className="block">
          <span className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider">
            What Drives Me
          </span>
          <p className="text-xs text-hum-gray mt-0.5 mb-2">
            Tell families what motivates you in this work.
          </p>
          <textarea
            rows={4}
            value={prefs.motivation_statement ?? ""}
            onChange={(e) =>
              updateField("motivation_statement", e.target.value)
            }
            placeholder="I love the feeling of a home running smoothly — when the family walks in and everything's handled..."
            className="w-full rounded-lg border border-hum-sand bg-hum-white px-3 py-2 text-sm text-hum-charcoal placeholder:text-hum-gray/50 focus:border-terra-clay focus:ring-1 focus:ring-terra-clay/30 focus:outline-none resize-y min-h-[100px]"
          />
        </label>
      </div>
    </section>
  );
}
