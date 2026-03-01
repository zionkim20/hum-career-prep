-- Career Prep Certifications table
-- Tracks certification status for house manager candidates

CREATE TABLE career_prep_certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID NOT NULL REFERENCES career_prep_candidates(id) ON DELETE CASCADE,
  cert_type TEXT NOT NULL CHECK (cert_type IN (
    'drivers_license',
    'background_check',
    'cpr_first_aid',
    'food_safety',
    'hm_certification'
  )),
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN (
    'has',
    'in_progress',
    'planned',
    'not_started'
  )),
  expiry_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_certifications_candidate_id ON career_prep_certifications(candidate_id);
