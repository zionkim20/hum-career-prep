import { createClient } from "./supabase";
import { randomBytes } from "crypto";

export interface Candidate {
  id: string;
  created_at: string;
  updated_at: string;
  access_token: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  photo_url: string | null;
  profile_slug: string | null;
  headline: string | null;
  about_narrative: string | null;
  motivation_statement: string | null;
  location_city: string | null;
  location_state: string | null;
  years_experience: number | null;
  background_category: string | null;
  schedule_preference: string | null;
  arrangement: string | null;
  willing_to_travel: boolean;
  pet_comfortable: boolean;
  languages: string[] | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_type: string;
  start_availability: string | null;
  has_drivers_license: boolean;
  has_reliable_vehicle: boolean;
  background_check_clearable: boolean | null;
  source: string | null;
  ava_score: number | null;
  checklist_progress: Record<string, string>;
  self_assessment_scores: Record<string, number>;
  endorsement_readiness: string;
}

export async function getCandidate(
  token: string
): Promise<Candidate | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("career_prep_candidates")
    .select("*")
    .eq("access_token", token)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Candidate;
}

export function generateToken(): string {
  return randomBytes(12).toString("hex");
}

export async function getCandidateByEmail(
  email: string
): Promise<Candidate | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("career_prep_candidates")
    .select("*")
    .eq("email", email.toLowerCase().trim())
    .single();

  if (error || !data) return null;
  return data as Candidate;
}

export function buildAccessUrl(token: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3013";
  return `${baseUrl}/prep?t=${token}`;
}
