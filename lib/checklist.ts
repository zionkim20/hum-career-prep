export interface ChecklistStep {
  number: number;
  title: string;
  description: string;
  estimatedTime: string;
  href: string;
  ctaLabel: string;
  insiderTag?: string;
  isWarning?: boolean;
  isHighImpact?: boolean;
}

export const CHECKLIST_STEPS: ChecklistStep[] = [
  {
    number: 1,
    title: "Build Your Professional Profile",
    description:
      "Your shareable profile is live — send it with every application.",
    estimatedTime: "15 min",
    href: "/prep/profile",
    ctaLabel: "Edit Profile",
  },
  {
    number: 2,
    title: "Understand the Role",
    description:
      "The job AI can't replace — and what it actually looks like day-to-day.",
    estimatedTime: "10 min",
    href: "/prep/understand-role",
    ctaLabel: "Start Learning",
  },
  {
    number: 3,
    title: "Discover Your Transferable Skills",
    description:
      "You already have the skills — let's translate them into house manager language.",
    estimatedTime: "10 min",
    href: "/prep/market",
    ctaLabel: "Map My Full Skill Set",
    insiderTag: "Your biggest unlock",
  },
  {
    number: 4,
    title: "Prepare Your References",
    description:
      "Having refs ready before you're asked makes you look more prepared than 90% of candidates.",
    estimatedTime: "10 min",
    href: "/prep/references",
    ctaLabel: "Invite Your References",
  },
  {
    number: 5,
    title: "Practice Your Interview",
    description:
      "Practice with our AI — it asks the questions real families ask, then tells you exactly how to improve.",
    estimatedTime: "20 min",
    href: "/prep/interview-prep",
    ctaLabel: "Start Practice Interview",
    isHighImpact: true,
  },
  {
    number: 6,
    title: "Clean Up Your Online Presence",
    description:
      "87% of families Google candidates before the interview. Here's exactly what they check.",
    estimatedTime: "10 min",
    href: "/prep/online-presence",
    ctaLabel: "Review My Presence",
    isWarning: true,
  },
  {
    number: 7,
    title: "Know Your Worth",
    description:
      "What to ask for based on your actual experience — pricing yourself right is how you get callbacks.",
    estimatedTime: "5 min",
    href: "/prep/market",
    ctaLabel: "See My Market",
  },
  {
    number: 8,
    title: "Get Your Certifications Ready",
    description:
      "What families actually require — and what gives you an edge.",
    estimatedTime: "10 min",
    href: "/prep/certifications",
    ctaLabel: "Check My Certs",
  },
];

export type StepStatus = "completed" | "in_progress" | "not_started";

export function getStepStatus(
  stepNumber: number,
  checklistProgress: Record<string, string>
): StepStatus {
  const key = `step_${stepNumber}`;
  const status = checklistProgress[key];
  if (status === "completed") return "completed";
  if (status === "in_progress") return "in_progress";
  return "not_started";
}

export function getCompletedCount(
  checklistProgress: Record<string, string>
): number {
  return Object.values(checklistProgress).filter(
    (v) => v === "completed"
  ).length;
}

export function getFirstIncompleteStep(
  checklistProgress: Record<string, string>
): number | null {
  for (let i = 1; i <= CHECKLIST_STEPS.length; i++) {
    if (checklistProgress[`step_${i}`] !== "completed") {
      return i;
    }
  }
  return null;
}

export async function updateStepProgress(
  candidateId: string,
  stepNumber: number,
  status: "completed" | "in_progress" | "not_started"
): Promise<void> {
  const { createClient } = await import("./supabase");
  const supabase = createClient();
  const key = `step_${stepNumber}`;

  const { data: candidate } = await supabase
    .from("career_prep_candidates")
    .select("checklist_progress")
    .eq("id", candidateId)
    .single();

  const progress = (candidate?.checklist_progress as Record<string, string>) || {};
  progress[key] = status;

  await supabase
    .from("career_prep_candidates")
    .update({ checklist_progress: progress, updated_at: new Date().toISOString() })
    .eq("id", candidateId);
}
