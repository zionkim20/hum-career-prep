-- Migration: Create career_prep_candidates table
-- Description: Main candidate record for HUM Career Prep tool

CREATE TABLE career_prep_candidates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    -- Auth: token-in-URL (no login)
    access_token TEXT UNIQUE NOT NULL,

    -- Personal info
    email TEXT,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    photo_url TEXT,

    -- Profile
    profile_slug TEXT UNIQUE,
    headline TEXT,
    about_narrative TEXT,
    motivation_statement TEXT,

    -- Location
    location_city TEXT,
    location_state TEXT,

    -- Professional background
    years_experience INTEGER,
    background_category TEXT CHECK (background_category IN ('direct_hm', 'transferable', 'career_changer')),

    -- Work preferences
    schedule_preference TEXT,
    arrangement TEXT,
    willing_to_travel BOOLEAN DEFAULT false,
    pet_comfortable BOOLEAN DEFAULT false,
    languages TEXT[],

    -- Compensation
    salary_min NUMERIC,
    salary_max NUMERIC,
    salary_type TEXT DEFAULT 'hourly',

    -- Availability & logistics
    start_availability DATE,
    has_drivers_license BOOLEAN DEFAULT false,
    has_reliable_vehicle BOOLEAN DEFAULT false,
    background_check_clearable BOOLEAN,

    -- Pipeline
    source TEXT CHECK (source IN ('ava_outreach', 'organic', 'referral')),
    ava_score NUMERIC,

    -- Progress tracking
    checklist_progress JSONB DEFAULT '{}',
    self_assessment_scores JSONB DEFAULT '{}',
    endorsement_readiness TEXT DEFAULT 'not_assessed'
);

-- Indexes for common lookups
CREATE INDEX idx_career_prep_candidates_access_token ON career_prep_candidates (access_token);
CREATE INDEX idx_career_prep_candidates_profile_slug ON career_prep_candidates (profile_slug);
CREATE INDEX idx_career_prep_candidates_email ON career_prep_candidates (email);

-- Auto-update updated_at on row changes
CREATE OR REPLACE FUNCTION update_career_prep_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_career_prep_candidates_updated_at
    BEFORE UPDATE ON career_prep_candidates
    FOR EACH ROW
    EXECUTE FUNCTION update_career_prep_updated_at();
