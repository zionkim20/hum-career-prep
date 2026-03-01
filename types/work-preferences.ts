export type { WorkPreferences } from "@/lib/types";

export const LANGUAGE_OPTIONS = [
  "English",
  "Spanish",
  "Portuguese",
  "French",
  "Tagalog",
  "Mandarin",
  "Other",
] as const;

export const DEFAULT_WORK_PREFERENCES = {
  willing_to_travel: false,
  pet_comfortable: false,
  languages: [] as string[],
  salary_min: null as number | null,
  salary_max: null as number | null,
  has_drivers_license: false,
  has_reliable_vehicle: false,
  background_check_clearable: null as boolean | null,
  motivation_statement: null as string | null,
};
