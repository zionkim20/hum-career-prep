export type CertType =
  | "drivers_license"
  | "background_check"
  | "cpr_first_aid"
  | "food_safety"
  | "hm_certification";

export type CertStatus = "has" | "in_progress" | "planned" | "not_started";

export interface Certification {
  id: string;
  candidate_id: string;
  cert_type: CertType;
  status: CertStatus;
  expiry_date: string | null;
  created_at: string;
}

export interface ChecklistProgress {
  [key: string]: "completed" | "in_progress" | "not_started";
}

export type ReferenceStatus = "pending" | "invited" | "confirmed" | "statement_received";

export interface Reference {
  id: string;
  candidate_id: string;
  name: string;
  relationship: string;
  email: string | null;
  phone: string | null;
  status: ReferenceStatus;
  statement: string | null;
  rating: number | null;
  invited_at: string | null;
  responded_at: string | null;
}

export interface ReferenceFormData {
  name: string;
  relationship: string;
  email: string;
  phone: string;
}

export interface Skill {
  id: string;
  candidate_id: string;
  skill_name: string;
  category: SkillCategory;
}

export type SkillCategory =
  | "ownership"
  | "systems"
  | "proactivity"
  | "communication"
  | "eq"
  | "standards"
  | "problem_solving"
  | "hm_depth"
  | "long_term_fit";

export interface SkillCategoryConfig {
  key: SkillCategory;
  label: string;
  description: string;
  skills: string[];
}

export interface Candidate {
  id: string;
  access_token: string;
  first_name: string;
  last_name: string;
  email: string | null;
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
  checklist_progress: ChecklistProgress | null;
  self_assessment_scores: Record<string, number> | null;
  endorsement_readiness: string;
}

export interface Experience {
  id: string;
  candidate_id: string;
  role_title: string;
  family_description: string | null;
  duration: string | null;
  responsibilities: string[];
  achievements: string[];
  sort_order: number;
  created_at: string;
}

export interface WorkPreferences {
  willing_to_travel: boolean;
  pet_comfortable: boolean;
  languages: string[];
  salary_min: number | null;
  salary_max: number | null;
  has_drivers_license: boolean;
  has_reliable_vehicle: boolean;
  background_check_clearable: boolean | null;
  motivation_statement: string | null;
}
