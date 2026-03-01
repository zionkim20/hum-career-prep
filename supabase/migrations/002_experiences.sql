-- Migration: 002_experiences
-- Creates career_prep_experiences, career_prep_skills, and career_prep_references tables

-- ============================================================
-- career_prep_experiences
-- ============================================================
CREATE TABLE career_prep_experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID NOT NULL REFERENCES career_prep_candidates(id) ON DELETE CASCADE,
  role_title TEXT,
  family_description TEXT,
  duration TEXT,
  responsibilities TEXT[],
  achievements TEXT[],
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_experiences_candidate_id ON career_prep_experiences(candidate_id);

-- ============================================================
-- career_prep_skills
-- ============================================================
CREATE TABLE career_prep_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID NOT NULL REFERENCES career_prep_candidates(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'ownership',
    'systems',
    'proactivity',
    'communication',
    'eq',
    'standards',
    'problem_solving',
    'hm_depth',
    'long_term_fit'
  )),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_skills_candidate_id ON career_prep_skills(candidate_id);

-- ============================================================
-- career_prep_references
-- ============================================================
CREATE TABLE career_prep_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID NOT NULL REFERENCES career_prep_candidates(id) ON DELETE CASCADE,
  name TEXT,
  relationship TEXT,
  email TEXT,
  phone TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN (
    'pending',
    'invited',
    'confirmed',
    'statement_received'
  )),
  statement TEXT,
  rating INTEGER,
  invited_at TIMESTAMPTZ,
  responded_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_references_candidate_id ON career_prep_references(candidate_id);
