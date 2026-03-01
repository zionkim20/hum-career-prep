export type { Candidate, ChecklistProgress, Certification, Reference, Experience } from "@/lib/types";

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

export type StepStatus = "completed" | "in_progress" | "not_started";
export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export const TOTAL_STEPS = 8;

export const STEP_DETAILS: Record<number, { title: string; description: string; href: string }> = {
  1: { title: "Build Your Professional Profile", description: "Your shareable profile", href: "/prep/profile" },
  2: { title: "Understand the Role", description: "What it looks like day-to-day", href: "/prep/understand-role" },
  3: { title: "Discover Your Transferable Skills", description: "Translate your skills", href: "/prep/market" },
  4: { title: "Prepare Your References", description: "Get refs ready early", href: "/prep/references" },
  5: { title: "Practice Your Interview", description: "Real questions, real prep", href: "/prep/interview-prep" },
  6: { title: "Clean Up Your Online Presence", description: "What families Google", href: "/prep/online-presence" },
  7: { title: "Know Your Worth", description: "Price yourself right", href: "/prep/market" },
  8: { title: "Get Your Certifications Ready", description: "What gives you an edge", href: "/prep/certifications" },
};
