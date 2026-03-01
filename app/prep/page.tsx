import { cookies } from "next/headers";
import { getCandidate } from "@/lib/auth";
import {
  CHECKLIST_STEPS,
  getStepStatus,
  getCompletedCount,
  getFirstIncompleteStep,
} from "@/lib/checklist";
import { ChecklistClient } from "./checklist-client";

export default async function PrepPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("hum_token")?.value;

  let candidate = null;

  if (token) {
    try {
      candidate = await getCandidate(token);
    } catch {
      // Supabase not configured yet — use demo data
    }
  }

  // Fallback demo data when no candidate or no Supabase
  const firstName = candidate?.first_name ?? "Maria";
  const lastName = candidate?.last_name ?? "Rodriguez";
  const initials = `${(firstName?.[0] ?? "M").toUpperCase()}${(lastName?.[0] ?? "R").toUpperCase()}`;
  const profileSlug = candidate?.profile_slug ?? "maria-rodriguez";
  const locationCity = candidate?.location_city ?? "Miami";
  const locationState = candidate?.location_state ?? "FL";
  const checklistProgress = candidate?.checklist_progress ?? {};
  const backgroundCategory = candidate?.background_category ?? "transferable";
  const yearsExperience = candidate?.years_experience ?? 4;

  const completedCount = getCompletedCount(checklistProgress);
  const firstIncomplete = getFirstIncompleteStep(checklistProgress);
  const progressPercent = Math.round((completedCount / 8) * 100);

  const steps = CHECKLIST_STEPS.map((step) => ({
    ...step,
    status: getStepStatus(step.number, checklistProgress),
    isActive: step.number === firstIncomplete,
  }));

  return (
    <ChecklistClient
      firstName={firstName}
      initials={initials}
      profileSlug={profileSlug}
      locationCity={locationCity}
      locationState={locationState}
      completedCount={completedCount}
      progressPercent={progressPercent}
      steps={steps}
      backgroundCategory={backgroundCategory}
      yearsExperience={yearsExperience}
    />
  );
}
