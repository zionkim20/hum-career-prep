# HUM Career Prep — Project Instructions

## What This Is
A free career preparation tool for house manager candidates. Candidates get a professional profile, interview prep, market intelligence, and career guidance. HUM gets pre-profiled, structured candidate data flowing into the agency pipeline.

**Full strategy & requirements:** `PRD.md`
**Build tasks:** `ralphy-tasks.md`

## Tech Stack
- **Framework:** Next.js 14 (App Router), TypeScript
- **Styling:** Tailwind CSS with HUM design tokens
- **Database:** Supabase (PostgreSQL)
- **Auth:** Token-based (no login — URL token maps to candidate record)
- **Job Data:** Careerjet API
- **Port:** 3013

## Design System (MUST MATCH)
Two HTML prototypes define the visual language — match them exactly:
- `index.html` — Checklist page design (8-step career prep)
- `profile.html` — Shareable candidate profile page

**Colors:**
- Terra clay: `#A67C64` (primary actions, active states, CTAs)
- Forest: `#1A3635` (headers, emphasis)
- Sage: `#687E75` / Light: `#C8D5C8` / Dark: `#4A5E55`
- Charcoal: `#2C2C2C` / Body: `#454545` / Gray: `#5A5A5A`
- Sand: `#E8E2DB` / Cream: `#F8F6F3` / White: `#FEFDFB`
- Success: `#5A8A6A` / Warning: `#C4944A`
- Background: `#FAF8F5`

**Fonts:**
- Display headings: DM Serif Display (serif)
- Body/UI: DM Sans (sans-serif)

**Shadows:**
- sm: `0 1px 3px rgba(44, 44, 44, 0.04)`
- md: `0 4px 12px rgba(44, 44, 44, 0.06)`
- lg: `0 8px 24px rgba(44, 44, 44, 0.08)`
- xl: `0 12px 32px rgba(44, 44, 44, 0.10)`

## Key Architecture Decisions

### Auth: Token-in-URL (No Login)
- Ava sends candidates a link: `hum.house/prep?t=abc123`
- The `access_token` column in `career_prep_candidates` maps to this token
- Middleware reads `?t=` param, sets a cookie, redirects without the param
- Subsequent requests use the cookie to identify the candidate
- No passwords, no OAuth, no account creation
- "Send me my link" page for return visits (looks up by email)

### Profile Slugs
- Auto-generated from name: `maria-rodriguez`
- Deduplicated with suffix: `maria-rodriguez-2`
- Public profile URL: `/p/[slug]` (no auth needed — public page)

### Checklist Progress
- Stored as JSONB on candidate record: `{ "step_1": "completed", "step_2": "in_progress", ... }`
- Each step page defines its own completion condition
- Main checklist page reads this to show progress

### Careerjet API
- Endpoint: `http://public.api.careerjet.net/search`
- Requires: `Referer: https://hum.house` header
- Params: `locale_code=en_US`, `location={city}`, `keywords=house+manager`, `affid={env.CAREERJET_AFFID}`, `user_ip`, `user_agent`
- Returns: `{ hits, jobs[] }` where jobs have `title`, `salary_min`, `salary_max`, `salary_type`
- Cache results per market for 24 hours
- ALWAYS call from server-side (API route), never client-side

## Database Tables
All tables prefixed with `career_prep_` to namespace within shared Supabase project:
- `career_prep_candidates` — Main candidate record (see PRD Section 5 for full schema)
- `career_prep_experiences` — Past roles/positions
- `career_prep_skills` — Selected skills mapped to HUM's 9 categories
- `career_prep_references` — Reference contacts and status
- `career_prep_certifications` — Cert status tracking

## Content Sources
Interview questions and content are drawn from real HUM data:
- `extracted-interview-questions.md` — Questions from Fathom recordings
- `PRD.md` Section 7 — Complete interview question bank (from TA scripts)
- `PRD.md` Section 4 — Step-by-step content requirements

## Files to Preserve
- `PRD.md` — Strategy document, do not modify
- `index.html` — Design reference prototype, do not modify
- `profile.html` — Design reference prototype, do not modify
- `diana.jpeg` — Diana's headshot, copy to public/ for use
- `extracted-interview-questions.md` — Source content, do not modify
