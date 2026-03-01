# HUM Career Prep — Product Requirements Document

**Version:** 1.0
**Date:** 2026-02-28
**Author:** Zion Kim
**Status:** Draft — MVP Spec

---

## 1. Product Overview

### What Is This?
A free career preparation tool for house managers that serves as HUM's supply-side inbound engine. Candidates get a professional profile, interview prep, market intelligence, and career guidance. HUM gets pre-profiled, structured candidate data flowing in automatically.

### The Core Insight
What candidates see: **"Everything you need to land a house manager job."**
What HUM sees: **"A self-service endorsement pipeline."**

Every checklist step either makes a candidate more endorsable or reveals a gap that prevents endorsement. By the time someone completes the checklist, HUM has everything needed to decide: can we endorse this person to families?

### Why Now?
- HUM's agency pipeline is manual — recruiters source, screen, and profile candidates by hand
- 6-7 rated candidates from Ava's screening have transferable skills but don't know how to position them
- No product exists for house managers the way LinkedIn serves corporate professionals
- Careerjet API confirms 22,000+ open house manager roles nationally across major markets
- The marketplace vision (Phase 3-4 of HUM's roadmap) needs a pre-built supply side

### Strategic Position

```
CAREER PREP TOOL                    →    AGENCY (Today)
──────────────                           ──────────────
Inbound candidate profiles          →    Feed directly into screening pipeline
Structured skills/preferences       →    Better matching to open roles
Growing talent pool                 →    Reduced sourcing time/cost
Checklist completion = pre-screened →    Recruiter gets a warm lead, not a cold one

CAREER PREP TOOL                    →    MARKETPLACE (Future)
──────────────                           ──────────────
Candidate profiles = supply side    →    Already built when marketplace launches
Profile URL = marketplace listing   →    Candidates are already "listed"
Career content = brand authority    →    Trust already established
```

---

## 2. Users & Entry Points

### Primary User: House Manager Candidates

**Persona A — The "6-7" (Test Cohort)**
- Already in Ava's pipeline, screened but not endorsed
- Has transferable skills (nanny, personal assistant, housekeeper) but no direct HM title
- Doesn't know how to articulate experience in house manager terms
- Biggest gap: can't describe "systems I built" because they've never framed it that way
- Entry: Personalized Ava outreach → Career Prep landing page

**Persona B — The Experienced HM**
- Has 3-10 years of private household experience
- Looking for better roles, higher pay, or better families
- Doesn't have a professional way to present themselves beyond a resume
- Entry: Organic search, referral from another HM, social media

**Persona C — The Career Changer**
- Coming from hospitality, event planning, retail management, or caregiving
- Interested in house management but doesn't know how to break in
- Entry: Content ("How to become a house manager"), social ads

### Entry Points

| Channel | Trigger | Landing Experience |
|---------|---------|-------------------|
| **Ava Outreach** (MVP) | Ava messages 6-7 rated candidates | Personalized: "Hi [Name], I noticed you have [X]..." |
| **Organic Search** (Post-MVP) | Google: "house manager jobs", "how to become a house manager" | Generic: "Your free career prep toolkit" |
| **Referral** (Post-MVP) | Existing user shares link | "Your friend [Name] invited you to HUM Career Prep" |
| **Social/Paid** (Post-MVP) | Instagram/TikTok ads targeting domestic workers | "The AI-proof career. Get started free." |

---

## 3. Product Structure

### The Checklist (Main Experience)

The product is a **guided career prep checklist**. Each step is independently valuable but together they build toward endorsement readiness.

**Steps (MVP — 8 items):**

| # | Step | Candidate Value | HUM Value |
|---|------|----------------|-----------|
| 1 | **Build Your Profile** | Shareable professional page (like LinkedIn for HMs) | Structured candidate data |
| 2 | **Understand the Role** | Learn what families expect; bridge skill gaps | Self-assessed role understanding |
| 3 | **Know Your Market** | Salary data, demand in their area, competitive positioning | Location, salary expectations |
| 4 | **Practice Your Interview** | AI mock interview with real HUM questions + feedback | Behavioral assessment, communication quality |
| 5 | **Prepare Your References** | Invite refs, show "3 references ready" | Reference network, validation signals |
| 6 | **Clean Up Your Online Presence** | What families Google; how to present professionally | Engagement signal (completed = serious) |
| 7 | **What Families Are Looking For** | Insider knowledge from 1,000+ placements | Content engagement |
| 8 | **Get Your Certifications Ready** | Which certs matter, where to get them, priority order | Certification status, readiness gaps |

### The Profile (Shareable Output)

A professional profile page at `hum.house/p/[name]` that the candidate owns and can share with anyone — not just HUM families. This is the "LinkedIn page for house managers."

**Profile sections:**
- Hero: Photo, name, headline, "HUM Prepped" badge (if checklist complete)
- Quick info: Location, years of experience, availability, schedule preference, license/car
- About: Narrative summary (AI-generated from interview or self-written)
- Experience: Past roles with descriptions
- Skills & Capabilities: Tags + capability highlights (maps to HUM's 9 categories)
- Motivation: Personal "why" statement
- Trust signals: References ready count, background check status, checklist progress
- Certifications: Verified badges
- Work preferences: Schedule, arrangement (live-in/out), travel, pets, languages, start date

**Profile data maps directly to HUM's internal candidate fields.** When a candidate builds their profile, they're filling out the same data the TA team would collect in a logistics call + cultural interview — but self-service.

### The Career Advisor (Diana)

A persistent help presence throughout the experience. Diana (TA Lead's photo and name) appears as a chat-style advisor offering tips, encouragement, and context at each step.

**Implementation:** Static content cards that feel conversational. NOT a live chat. Pre-written tips that appear contextually based on which step the user is on.

**Future:** Could become an actual AI chat (powered by the same models as Ava) for answering questions about the role, the process, or career advice.

---

## 4. Step-by-Step Requirements

### Step 1: Build Your Profile

**What the user does:**
- Upload a professional photo
- Enter name, headline, location
- Add experience entries (past roles, families, responsibilities)
- Select skills from HUM's capability categories (see Section 5)
- Write or generate an "About" narrative
- Set work preferences (schedule, arrangement, travel, pets, languages)
- Write a "What drives me" statement

**Two input modes:**
1. **Form-based** — Traditional fields with smart suggestions, progressive disclosure
2. **AI Interview** (Phase 2) — Voice conversation that extracts all profile data naturally. The AI asks HUM's actual interview questions and builds the profile from answers.

**Output:**
- Shareable profile URL: `hum.house/p/firstname-lastname`
- "HUM Profile" badge on their profile
- Profile completion percentage

**HUM data captured:**
- All fields map to candidate record in Supabase
- Skills selections map to HUM's 9-category framework (Section 5)
- Work preferences enable matching (location, schedule, salary range)

---

### Step 2: Understand the Role

**What the user does:**
- Review what a house manager actually does (vs. housekeeper, nanny, PA)
- Self-assess against HUM's role expectations
- Learn about the "end-to-end ownership" mindset families expect

**Content structure (drawn from TA scripts):**

**A. Role Breakdown**
Based on the Cultural B Interview Section A:
- What does a typical day look like? (morning, midday, evening flow)
- Weekly responsibilities vs. daily responsibilities vs. monthly responsibilities
- The difference between "task-following" and "role ownership"
- Key phrase to understand: **"The homeowner should not need to manage you"**

**B. The Five Domains of House Management**
Mapped from HUM's interview sections:
1. **Home resets & standards** — Hotel-level resets, what "five-star" means in practice
2. **Laundry & garment care** — Not just washing; sorting, care labels, specialty items, seasonal rotation
3. **Kitchen & meal management** — Grocery → storage → prep → cooking → cleanup → leftovers. Produce storage, fridge waste prevention, allergy management
4. **Vendor & maintenance coordination** — Being sole point of contact, scheduling, quality control, recurring vs. one-off
5. **Household systems** — Inventory tracking, supply management, scheduling, checklists

**C. The Ownership Mindset**
From TA training notes — the #1 differentiator:
- **Ownership language**: "I noticed…", "I created…", "I implemented…", "I tracked…"
- **Red flag language**: "I just did what I was told", "I waited for instructions", "They showed me"
- Self-assessment: "Would your past employer say you CREATED systems or FOLLOWED systems?"

**D. Transferable Skills Mapping (for Persona A & C)**
From TA Script "How to Adjust Questions for Transferable Candidates":

| If your background is... | Here's how it maps to house management |
|--------------------------|---------------------------------------|
| Nanny / Childcare | You already manage schedules, anticipate needs, maintain a home environment. Frame it as household operations. |
| Hotel / Hospitality | You know five-star resets, guest prep, turnover standards. Translate room → home. |
| Event Planning | You coordinate vendors, manage timelines, handle logistics under pressure. That IS household management at scale. |
| Personal Assistant | You prioritize, manage calendars, anticipate needs. Add physical space management = house manager. |
| Restaurant / Kitchen | You manage inventory, prep, food safety, team coordination. Apply to a private kitchen. |
| Retail Management | You managed inventory, staff, visual standards, customer experience. Map to home standards + vendor management. |

**Interactive element:** A self-assessment quiz where they rate themselves 1-5 on each domain. Results show strengths + gaps, and the rest of the checklist prioritizes accordingly.

**HUM data captured:**
- Self-assessment scores across 5 domains
- Background category (direct HM experience vs. transferable)
- Identified gaps (what they need to work on)

---

### Step 3: Know Your Market

**What the user does:**
- Enter their city/metro area
- See live job posting data for house manager roles in their market
- View salary ranges for their experience level
- Understand their competitive positioning

**Data sources:**
- **Careerjet API** (live): Job counts, salary ranges, posting freshness per market
  - API key: `c37044b92665ae603f109ba00afe7762`
  - Endpoint: `http://public.api.careerjet.net/search`
  - Params: `locale_code=en_US`, `location={city}`, `keywords=house+manager`, `affid={key}`
  - Returns: `hits` (count), `jobs[]` with `salary_min`, `salary_max`, `salary_type`, `title`, `locations`
  - Requires `Referer` header and `user_ip` + `user_agent` params
- **HUM internal data** (static for MVP, live later): Salary benchmarks from actual placements

**Market data snapshot (live from Careerjet, Feb 28 2026):**

| Market | Open Roles | Notes |
|--------|-----------|-------|
| New York, NY | 1,478 | Highest demand nationally |
| Chicago, IL | 281 | |
| Los Angeles, CA | 263 | |
| Houston, TX | 227 | |
| San Francisco, CA | 200 | |
| Atlanta, GA | 182 | |
| Dallas, TX | 174 | |
| Miami, FL | 140 | HUM's home market |
| Phoenix, AZ | 136 | |
| **National total** | **22,160** | Broad "house manager" keyword |

*Note: Broad "house manager" includes noise (group homes, restaurant front-of-house). "Private house manager" returns 2,511 nationally — more targeted but undercounts. Display the broad number for impact, filter job listings to private household roles.*

**Display format:**
- Hero stat: "[X] open roles in [Your Market]" with live count
- Salary range: "$[min]-$[max]/hr based on [X] postings in your area"
- Trend context: "House management is one of the fastest-growing domestic staffing categories"
- Competitive angle: "Only [Y]% of candidates have a professional profile — you're ahead of the curve"

**HUM data captured:**
- Target market/location
- Salary expectations (they'll input their target after seeing the range)
- Willingness to relocate (if they search multiple markets)

---

### Step 4: Practice Your Interview

**What the user does:**
- Read what families actually ask in interviews
- Practice answering with AI mock interview
- Receive feedback on their answers
- Get their "Interview Readiness Score"

**Content drawn from real HUM interview data:**

Two sources provide the question bank:
1. **TA Script — Cultural B Interview** (29 pages, 9 scored sections)
2. **Fathom recordings** (real interviews with Jasmine Canillo)

**Question categories (mapped to HUM's 45-point scorecard):**

**A. Role Ownership & Daily Flow** (Scorecard: Ownership)
- "Walk me through a typical day in your last household" — ALWAYS asked
- "What were your weekly responsibilities? Monthly?"
- "Who did you report to and how often?"
- "What decisions did you make independently?"

**B. Systems & Proactivity** (Scorecard: Systems Thinking + Proactivity)
- "What household systems have you personally created or improved?"
- "Tell me about a system you built from scratch" (vendor tracking, inventory, laundry workflow)
- "If you walk into a home that felt slightly chaotic, what would you prioritize first and why?"
- "If you had 14 days in this home, what would you improve or implement first?"
- "What's the first 10 things you'd do on Day 1?"
- "Give me a time you improved something without being asked"

**C. Standards & Quality** (Scorecard: Standards)
- "How do you define a hotel-level reset?"
- "Walk me through your five-star reset of a kitchen" (then bathroom, bedroom)
- "How do you ensure supplies are never out of stock?"
- "How do you ensure produce is stored correctly upon arrival?"
- "How do you prevent fridge waste?"

**D. Communication & Emotional Intelligence** (Scorecard: Communication + EQ)
- "How do you prefer to receive direction from a principal?"
- "How would you bring up a concern or suggest a change?"
- "How do you give updates without being asked?"
- "How would your past employers describe you in three words?"
- "How do you read the room and adjust?"

**E. Problem Solving & Initiative** (Scorecard: Problem Solving + Initiative)
- "How do you handle mistakes when operating independently?"
- "Give me a time your initiative didn't land well. What did you learn?"
- "The client is sick, the house is behind, and guests arrive tomorrow. Walk me through your plan."
- "You notice the laundry system is damaging delicate clothes. What do you do?"
- "The fridge is disorganized and you find expired items. Walk me through your response."

**F. End-to-End Ownership** (Scorecard: HM Depth)
- "What does end-to-end dinner ownership mean to you?"
- "Have you maintained a home where principals were away for extended periods?"
- "What does travel prep look like in your experience?"
- "Have you managed food allergies before?"

**G. Logistics** (From logistics call script)
- "Are you comfortable working independently without daily instruction?"
- "Are you confident handling detailed laundry and garment care?"
- "Are you comfortable being the sole point of contact for vendors?"
- "How much is your minimum hourly rate expectation?"
- "Are you looking for a long-term relationship with the family?"

**What "good" looks like (training content):**

For each question category, show candidates:
1. What the interviewer is really assessing (the scorecard dimension)
2. What a strong answer sounds like (uses ownership language, specific examples, systems thinking)
3. What a weak answer sounds like (vague, task-follower language, no specifics)
4. A framework for structuring their answer

Example for "Walk me through a typical day":
- **Strong**: "I'd arrive at 7am, start with a walkthrough to assess the home's state. Then tackle the kitchen — breakfast cleanup, prep for lunch, check inventory. By 9am I'm running laundry loads and doing room-by-room resets. I always kept a checklist but learned to read what needed attention that day..."
- **Weak**: "I would show up and do whatever needed to be done. Like cleaning, laundry, whatever they asked."
- **Framework**: Time-block your day (morning → midday → afternoon → close). Show INITIATIVE in each block, not just tasks.

**AI Mock Interview (Phase 2 — voice):**
- Uses the same question bank
- Asks 8-10 questions (sampling across categories)
- Evaluates against the same criteria the TA team uses
- Provides a feedback report: strengths, areas to improve, suggested practice answers
- Score maps to HUM's 45-point internal scorecard (but candidate sees a simplified version)

**HUM data captured:**
- Mock interview transcript and AI evaluation
- Interview readiness score (simplified 1-10)
- Specific strengths and gaps identified
- Communication style signals

---

### Step 5: Prepare Your References

**What the user does:**
- List 2-3 professional references (past families, employers)
- Send them a branded reference request via email/text
- Track which references have responded
- See "X references ready" badge on their profile

**Reference request flow:**
1. Candidate enters: Name, relationship ("Former employer — Family of 4 in Coral Gables"), email/phone
2. Reference receives a clean email: "[Name] listed you as a reference on their HUM profile. Would you be willing to confirm and share a brief statement?"
3. Reference clicks link → simple form: Confirm relationship, rate candidate 1-5, optional brief statement
4. Profile updates: "3 references ready" with green checkmark

**HUM data captured:**
- Reference contacts (for background check flow later)
- Reference confirmation status
- Any statements/ratings provided
- Speed of reference response (signal: if refs respond quickly, candidate has strong relationships)

---

### Step 6: Clean Up Your Online Presence

**What the user does:**
- Sub-checklist of 5-7 items:
  1. Google yourself — what comes up?
  2. Review Facebook/Instagram privacy settings
  3. Check what's visible on public profiles
  4. Remove or archive anything unprofessional
  5. Consider creating a LinkedIn profile (if they don't have one)
  6. Google your phone number — what's linked to it?
  7. Review your email address (firstname.lastname vs. partygirl2003)

**Content angle:**
- "87% of families Google candidates before the first interview"
- "Your online presence is your silent reference letter"
- Practical guides with screenshots (how to adjust Facebook privacy, etc.)

**HUM data captured:**
- Completion signal (did they do it — binary)
- Self-reported issues found (optional)

---

### Step 7: What Families Are Looking For

**What the user does:**
- Read/watch content drawn from HUM's placement data
- Interactive content: "Guess what families rank #1" (answer: proactive communication, not cleaning skills)
- Learn about household dynamics, working with high-net-worth families, confidentiality expectations

**Content topics:**
1. **The #1 trait families look for** — It's not experience, it's proactive ownership
2. **How to work with high-net-worth families** — Discretion, anticipation, emotional intelligence
3. **The difference between a great housekeeper and a house manager** — Systems thinking, end-to-end ownership, independent decision-making
4. **Confidentiality & trust** — What it means, how to demonstrate it, hard lines
5. **Travel prep & extended absences** — What to expect, how to manage a home when principals travel
6. **Working with other household staff** — Nannies, drivers, chefs, landscapers — coordination, not competition

**HUM data captured:**
- Content engagement (which articles read, time spent)
- Quiz responses (if applicable)

---

### Step 8: Get Your Certifications Ready

**What the user does:**
- Review certification priority list with context on each
- Check off what they have, bookmark what to get
- Get links to certification providers

**Three tiers (validated with Zion):**

**Tier 1 — Non-Negotiable**
- ✅ Valid driver's license — Most roles require driving (errands, school runs, dry cleaner)
- ✅ Background check clearable — Families require this before a paid trial begins. HUM runs background checks as part of the process.

**Tier 2 — Recommended**
- CPR & First Aid — Required for roles with children. Easy to get ($20-50, 2-4 hours). Red Cross or American Heart Association.

**Tier 3 — Role-Dependent**
- Food Safety / ServSafe — Required if the role includes cooking (many do). Shows you take food handling seriously.

**Tier 4 — Differentiator**
- Household Management Certification — Programs like Starkey, IAHSP, or the Estate Management Institute. Not required but signals serious career commitment.

**HUM data captured:**
- Current certification status
- Gaps (what they need to get)
- Timeline to get missing certs

---

## 5. Data Architecture

### HUM's 9-Category Capability Framework

This is the internal scorecard used by the TA team. The career prep tool maps to it without exposing the scoring system directly.

| Category | What It Measures | Checklist Steps That Capture It |
|----------|-----------------|-------------------------------|
| 1. Ownership | Takes full responsibility for domains, doesn't need managing | Step 2 (self-assess), Step 4 (interview), Profile (experience descriptions) |
| 2. Systems Thinking | Creates/improves systems proactively | Step 2 (self-assess), Step 4 (interview: "system you built") |
| 3. Proactivity | Acts before being asked, anticipates needs | Step 4 (interview: "Day 1 first 10 things", "14-day question") |
| 4. Communication | Clear, appropriate, adapts to principal's style | Step 4 (interview), Profile (About narrative writing quality) |
| 5. Emotional Intelligence | Reads the room, manages dynamics, discretion | Step 4 (interview: "3 words", "read the room"), Step 7 (content engagement) |
| 6. Standards | Maintains hotel-level quality consistently | Step 2 (self-assess), Step 4 (interview: "five-star reset") |
| 7. Problem Solving | Handles the unexpected, finds solutions independently | Step 4 (interview: scenarios), Step 2 (chaos prioritization) |
| 8. HM Depth | Breadth and depth of household management skills | Profile (skills/experience), Step 8 (certifications) |
| 9. Long-term Fit | Commitment to career, stability, growth mindset | Profile (motivation statement), Step 3 (market awareness), Step 5 (references) |

**Scoring (internal only):**
- Each category: 1-5 points
- Total: /45
- 40-45: True House Manager — endorse immediately
- 32-39: Strong — endorse with minor coaching
- 24-31: Task-based — needs development (this is where the tool adds the most value)
- <24: Not HUM level — the tool honestly redirects to related roles

### Candidate Record Structure

```
candidate {
  id, created_at, updated_at

  // Identity
  first_name, last_name, email, phone
  photo_url, profile_slug (for URL)

  // Profile data
  headline, about_narrative, motivation_statement
  location_city, location_state, location_metro
  years_experience, background_category (direct_hm | transferable | career_changer)

  // Experience entries[]
  experiences { role_title, family_description, duration, responsibilities[], achievements[] }

  // Skills & capabilities
  skills[] (tags from predefined list)
  capability_scores { ownership, systems, proactivity, communication, eq, standards, problem_solving, hm_depth, long_term_fit } // 1-5 each, from self-assess + AI

  // Work preferences
  schedule_preference (full_time | part_time | flexible)
  arrangement (live_in | live_out | either)
  willing_to_travel (boolean)
  pet_comfortable (boolean)
  languages[]
  salary_min, salary_max, salary_type (hourly | annual)
  start_availability (date)
  has_drivers_license (boolean)
  has_reliable_vehicle (boolean)

  // Certifications
  certifications[] { type, status (has | in_progress | planned), expiry_date }
  background_check_clearable (boolean)

  // References
  references[] { name, relationship, email, phone, status (invited | confirmed | statement_received), statement }

  // Checklist progress
  checklist_progress { step_1..step_8: completed | in_progress | not_started }
  checklist_completion_pct (0-100)

  // Interview data (Phase 2)
  mock_interview_transcript, interview_readiness_score (1-10)

  // HUM internal
  ava_score (if they came through screening pipeline)
  endorsement_readiness (ready | needs_work | not_ready)
  source (ava_outreach | organic | referral | social)
  referred_by (candidate_id)
}
```

---

## 6. Technical Architecture

### Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | Next.js 14 (App Router) | Same as HUM client portal — shared components, design system, auth patterns |
| Styling | Tailwind CSS + HUM design tokens | Consistent brand. Colors: terra clay, sage, forest. Fonts: DM Serif Display + DM Sans |
| Backend | Next.js API routes + Supabase | Candidate data, profiles, references, checklist state |
| Database | Supabase (PostgreSQL) | Same Supabase project as client portal, separate schema/tables |
| Auth | **Token-based (no login)** | Ava sends a personalized link with unique token (`?t=abc123`). Token maps to existing candidate record — zero signup friction. For organic visitors (future): email-only magic link. No passwords, no OAuth, no account creation. |
| File Storage | Supabase Storage | Profile photos, uploaded documents |
| AI | Claude API | Profile narrative generation, mock interview, transferable skills mapping |
| Job Data | Careerjet API | Live job counts and salary data per market |
| Hosting | Vercel | Same as client portal |
| Domain | `hum.house` (subdomain or path TBD) | `hum.house/p/[slug]` for profiles, `hum.house/prep` for checklist |

### Key Integrations

**Careerjet API → Market Intelligence (Step 3)**
```
GET http://public.api.careerjet.net/search
Headers: Referer: https://hum.house
Params: locale_code=en_US, location={city}, keywords=house+manager,
        affid=c37044b92665ae603f109ba00afe7762, user_ip={ip}, user_agent={ua}
Response: { hits: number, jobs: [{ title, salary, salary_min, salary_max, locations, date }] }
```
- Cache results per market (refresh daily)
- Filter out non-private-household roles by title keyword matching
- Extract salary ranges from `salary_min`/`salary_max` fields

**Ava Screening Pipeline → Candidate Bootstrap (No Login Required)**
- When Ava screens a candidate as 6-7, she generates a personalized outreach message
- Message includes a link with a unique token: `hum.house/prep?t=abc123`
- The token maps to their existing candidate record in Supabase — HUM already has their name, email, phone, and screening data from Ava's pipeline
- **No signup, no login, no account creation.** They click the link and they're in. The token IS the auth.
- Career Prep pre-fills what it can (name, location, background) and personalizes advisor messages based on Ava's assessment
- Return visits: candidate clicks the same link from their message history, or enters email on a "Send me my link" page
- After checklist completion, Ava can re-score the candidate with the new data

**Auth by entry point:**

| Entry Point | Auth Method | Data We Already Have |
|---|---|---|
| **Ava outreach (MVP)** | Unique token in URL — zero friction | Name, email, phone, Ava score, strengths, gaps |
| **Organic search (future)** | Email-only magic link — one field | Nothing — they build from scratch |
| **Referral (future)** | Referrer's link + email capture | Referrer's name only |
| **Return visit** | Same token link or "Send me my link" via email | Everything from prior session |

**Supabase → HUM Internal Pipeline**
- Career Prep candidate records are queryable by the TA team
- Dashboard view: candidates by checklist completion, endorsement readiness, market
- When a candidate hits "endorsement ready" threshold, TA team gets notified

---

## 7. Interview Question Bank (Complete Reference)

This is the master list of questions used across the product. Sources: TA Script (Logistics Call), TA Script (Cultural B Interview), Fathom recordings (Jasmine Canillo interviews).

### Logistics Questions (Step 4 — Part 1)
Used in quick-assessment mode. Maps to logistics call script.

1. Are you comfortable working independently without daily instruction?
2. Are you confident handling detailed laundry and garment care?
3. Are you comfortable being the sole point of contact for vendors?
4. Do you have a valid driver's license and reliable vehicle?
5. How soon can you start if considered?
6. What is your minimum hourly rate expectation?
7. Are you looking for a long-term relationship with a family?
8. Are you comfortable with a background check?
9. Have you worked in a private home before? (if yes → how many families, how long each)

### Deep-Dive Questions (Step 4 — Part 2)
Used in mock interview and content. Maps to Cultural B Interview scored sections.

**Section A: Role Breakdown (Ownership)**
1. Walk me through a typical day in your last household.
2. What were your weekly responsibilities?
3. What were your monthly responsibilities?
4. Who did you report to and how often did you check in?
5. What decisions did you make independently, without needing to ask?
6. Looking back, what's one thing you learned that changed how you manage a home?

**Section B: Proactivity & Problem Solving**
1. Imagine it's your first day in a new household. What are the first 10 things you'd do?
2. If everything feels urgent — laundry is backed up, the kitchen needs a reset, the pantry is low, and a vendor is late — how do you prioritize?
3. Tell me about a time you improved a system or process without being asked.
4. How do you balance being proactive with overstepping?
5. Have you ever entered a home that had no real structure? How did you create it?

**Section C: New Ideas & Initiative**
1. Give me two examples of new ideas you brought to a household.
2. Tell me about a time you noticed a potential problem before the family did and handled it.
3. If you had 7 days to add value before anyone evaluated your work, what would you focus on?

**Section D: Household Management Depth**
1. Walk me through your version of a five-star reset — start with the kitchen, then bathroom, then a bedroom.
2. What systems have you used or created for laundry, pantry, inventory, or vendors?
3. Describe a recurring issue you solved by putting a system in place.

**Section E: Communication Style**
1. How do you prefer to receive direction from a homeowner?
2. If you noticed something that could be improved, how would you bring it up?
3. How do you keep a homeowner informed without over-communicating?

**Section F: Initiative Under Constraints**
1. Tell me about a time your initiative didn't go over well. What happened and what did you learn?
2. Are there any tasks that are hard lines for you — things you wouldn't do?
3. How do you protect the family's confidentiality?

**Section G: Personality & Energy Match**
1. If I asked your past clients to describe you in three words, what would they say?
2. How do you read the room and adjust your energy to match the household?

**Section H: Scenario Questions (Weighted Heavily)**
1. The client is sick, the house is behind schedule, and guests arrive tomorrow evening. Walk me through your plan.
2. You notice the household's laundry system is damaging delicate garments. What do you do?
3. You open the fridge and it's disorganized, and you find expired items. Walk me through your approach.
4. Packages arrive at the home daily but there's no system for tracking. How do you fix this?

**Section I: Proof & Depth**
1. What do you think made you indispensable to a past employer?
2. What's a piece of feedback you received that you're really proud of?
3. What's a piece of feedback that was hard to hear but helped you grow?

### Transferable Skills Versions
For candidates without direct HM experience, questions are reframed:

| Category | HM Version | Transferable Version |
|----------|-----------|---------------------|
| Proactivity | "Tell me about a system you created as a House Manager" | "In your last role, was there anything you started organizing or structuring that made things run smoother?" |
| System Building | "What systems have you used for laundry, pantry, inventory?" | "Have you ever managed any form of inventory, stock, or supplies?" |
| Prioritization | "How do you prioritize when everything is behind?" | "Tell me about a time everything felt urgent. How did you decide what to do first?" |
| Vendor Coordination | "Have you managed vendors in a household?" | "Have you ever coordinated with outside providers — repair, delivery, cleaning?" |
| Ownership | "What were your independent responsibilities?" | "What parts of your job did you own completely without someone checking in?" |
| Five-Star Reset | "Walk me through your reset of a kitchen" | "If you were asked to clean and organize a space to make it look brand new, walk me through your approach" |
| Initiative | "How do you balance initiative with overstepping?" | "Tell me about a time you did something extra that no one asked for. How was it received?" |

---

## 8. Content Requirements (MVP)

### Static Content Pages

| Page | Title | Content Source | Priority |
|------|-------|---------------|----------|
| Role overview | "What Does a House Manager Actually Do?" | TA scripts + placement data | P0 — needed for Step 2 |
| Salary guide | "House Manager Salary Guide 2026" | Careerjet API data + HUM placement data | P0 — needed for Step 3 |
| Interview prep | "The 20 Questions Every House Manager Gets Asked" | TA scripts + Fathom recordings | P0 — needed for Step 4 |
| Online presence | "Your Digital First Impression: A Cleanup Guide" | General best practices | P1 |
| What families want | "Inside the Mind of a Family Hiring a House Manager" | HUM placement data | P1 |
| Certification guide | "Which Certifications Actually Matter?" | Internal knowledge | P1 |
| Career path | "From Nanny to Estate Manager: The Career Ladder" | Industry research | P2 |
| Transferable skills | "You're Already a House Manager — You Just Don't Know It Yet" | TA transferable skills framework | P1 |

### Dynamic/Personalized Content
- Advisor tips that change based on checklist progress and candidate background
- Market data card that updates per candidate's location (Careerjet API)
- Profile improvement suggestions based on completeness

---

## 9. Scoring & Endorsement Logic

### How Career Prep Maps to Endorsement

The career prep tool silently builds an endorsement readiness score. The candidate never sees the raw score — they see progress, tips, and encouragement. The TA team sees the readiness assessment.

**Signal sources:**

| Signal | Weight | Source |
|--------|--------|--------|
| Profile completeness | Medium | Step 1 — how much they filled out, quality of descriptions |
| Self-assessment scores | Low | Step 2 — self-reported, useful as directional signal only |
| Mock interview performance | High | Step 4 — AI evaluation of answers, ownership language detection |
| Reference readiness | Medium | Step 5 — did references respond? How quickly? |
| Checklist completion rate | Low | Overall — completing all steps shows commitment |
| Ava screening score | High | If candidate came through Ava pipeline |

**Endorsement readiness tiers:**

| Tier | Score Range | What Happens |
|------|------------|-------------|
| **Endorse Now** | 38-45 | Alert TA team — this candidate is ready for family interviews |
| **Strong — Light Coaching** | 30-37 | Flag for TA team — one conversation could make them endorsable |
| **Developing** | 22-29 | Stay in career prep — tool continues coaching. Re-assess after more steps completed |
| **Not Ready** | <22 | Honest redirect: "Here's what to work on" — keep in nurture pipeline |

### TA Team Dashboard View

When viewing Career Prep candidates:
- Filter by: endorsement readiness, market, checklist completion, source
- For each candidate: profile preview, capability radar chart, key interview answers, reference status
- One-click: "Schedule logistics call" → pre-populated with candidate's data
- One-click: "Move to active pipeline" → creates candidate record in main TA system

---

## 10. MVP Scope & Phasing

### Phase 1: Static MVP (Week 1-2)
**Goal:** Get the experience in front of 6-7 candidates and validate the concept.

**Build:**
- [ ] Checklist page (expand current `index.html` prototype into Next.js)
- [ ] Profile builder form (Step 1) — all fields, photo upload, preview
- [ ] Profile page (expand current `profile.html` mockup into dynamic page)
- [ ] Market data card (Step 3) — Careerjet API integration, cached per market
- [ ] Static content: Role overview (Step 2), Interview questions (Step 4), Certification guide (Step 8)
- [ ] Diana advisor cards — pre-written tips per step
- [ ] Supabase schema: candidates table, experiences, references, checklist_progress
- [ ] Token-based access (no login) — Ava link includes token, maps to candidate record
- [ ] Shareable profile URL: `hum.house/p/[slug]`

**Skip for now:**
- AI mock interview (Phase 2)
- Reference outreach system (Phase 2)
- Voice interview (Phase 2)
- Referral tracking (Phase 2)

**Validation criteria:**
- 20 candidates go through the checklist (Ava sends them)
- 10+ complete their profile
- 5+ profiles are good enough that TA team would want to talk to them
- Qualitative: candidates say "this actually helped me"

### Phase 2: AI + References (Week 3-4)
**Goal:** Add the high-value AI features and reference system.

- [ ] AI mock interview — 10-question practice session with feedback
- [ ] AI-generated profile narratives — from interview or form data
- [ ] Reference outreach — branded email/text to references
- [ ] Reference tracking — status updates on profile
- [ ] Transferable skills mapper — AI analyzes non-HM experience and maps to HM competencies
- [ ] Ava re-scoring — after checklist completion, update candidate score with new data

### Phase 3: Growth (Week 5-8)
**Goal:** Organic acquisition channels, retention hooks.

- [ ] SEO content pages (salary guide, career path, interview prep articles)
- [ ] Referral mechanic — "Invite a friend" with tracking
- [ ] Job board card — show relevant Careerjet listings in their market
- [ ] Community launch — WhatsApp or Discord group for HUM candidates
- [ ] TA dashboard — searchable candidate database from Career Prep data

### Phase 4: Marketplace Seed (Month 3+)
- [ ] Employer-side browse — families can search/filter profiles
- [ ] "Request introduction" flow → HUM placement pipeline
- [ ] Skills verification badges
- [ ] Training program partnerships

---

## 11. Design System

### Already Established (from prototypes)

**Colors:**
- Terra clay: `#A67C64` (primary actions, active states)
- Forest: `#1A3635` (headers, emphasis)
- Sage: `#687E75` (secondary text, icons) / Light: `#C8D5C8` / Dark: `#4A5E55`
- Charcoal: `#2C2C2C` (headings) / Body: `#454545` / Gray: `#5A5A5A`
- Sand: `#E8E2DB` / Cream: `#F8F6F3` / White: `#FEFDFB`
- Success: `#5A8A6A` (completions, green checks)
- Warning: `#C4944A` (attention items)
- Background: `#FAF8F5`

**Typography:**
- Display/headings: DM Serif Display (serif)
- Body/UI: DM Sans (sans-serif)

**Shadows:**
- sm: `0 1px 3px rgba(44, 44, 44, 0.04)`
- md: `0 4px 12px rgba(44, 44, 44, 0.06)`
- lg: `0 8px 24px rgba(44, 44, 44, 0.08)`
- xl: `0 12px 32px rgba(44, 44, 44, 0.10)`

**Prototype files:**
- Checklist: `hum-career-prep/index.html`
- Profile: `hum-career-prep/profile.html`

---

## 12. Success Metrics

### North Star Metric
**Checklist completion rate** — % of candidates who start the checklist and complete all 8 steps.
Target: 30%+ (based on completion rate research for guided checklists)

### Leading Indicators

| Metric | Target (30-day) | Why It Matters |
|--------|----------------|---------------|
| Profiles created | 100+ | Top of funnel — are candidates arriving? |
| Profiles completed (>80% fields) | 50+ | Quality — is the form working? |
| Checklist steps completed (avg) | 5+ out of 8 | Engagement — is the journey compelling? |
| Time to profile completion | <15 min | Friction — is it too long? |
| Profile shares (shareable link clicks) | 20+ | Organic virality signal |
| TA team "want to talk to" rate | 10%+ of completions | Quality — is the data useful? |
| Candidate NPS / qualitative feedback | "This actually helped" | Product-market fit signal |

### Lagging Indicators

| Metric | Target (90-day) | Why It Matters |
|--------|----------------|---------------|
| Candidates placed from Career Prep | 5+ | Revenue validation |
| Referral-sourced candidates | 20%+ of new | Organic growth loop |
| Organic search traffic | 100+ visitors/mo | SEO content working |
| 6-7 → 8+ score upgrades | 15+ | Candidate development pipeline |
| Cost per candidate acquired | <$5 | Better than paid sourcing channels |

---

## 13. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Candidates don't finish the checklist | Low data quality, wasted effort | Each step is independently valuable. Even Step 1 alone (profile) is useful. Prioritize profile completion over full checklist. |
| Profile data is too shallow | Can't feed agency pipeline | AI-assisted narrative generation fills gaps. Mock interview extracts deeper signals. |
| Careerjet data includes noise (non-private HM roles) | Misleading market stats | Filter by title keywords. Use conservative phrasing ("120+ roles" not "140 roles"). Cross-reference with HUM's own data. |
| Candidates expect jobs from HUM | Disappointment, brand risk | Clear messaging: "Career prep tools, not job placement." BUT: "If HUM has roles in your market, we'll let you know." No false promises. |
| TA team doesn't adopt the dashboard | Data collected but unused | Involve Diana from day 1. Design dashboard with TA team input. Make it save them time, not create work. |
| Low adoption from 6-7 candidates | Can't validate concept | Test multiple outreach messages. A/B test Ava's tone. Consider offering something tangible (free mock interview, salary report) as hook. |

---

## 14. Open Questions

1. **Domain/URL**: `hum.house/prep` (path on main domain) vs `prep.hum.house` (subdomain) vs separate domain? Recommendation: path on main domain for SEO.
2. **Ava integration depth**: How personalized should the first-touch message be? Full screening data → personalized checklist, or lighter touch?
3. **Should profiles be public by default?** Or opt-in to visibility? Recommendation: public by default with option to hide (maximizes organic discovery).
4. **Background check integration**: Do we run checks through the tool, or keep that in the existing TA process? Recommendation: keep in TA process for now, Career Prep just asks "are you comfortable with a background check?"
5. **How do we handle candidates who complete everything but aren't endorsable?** Need an honest, supportive "here's what to keep working on" flow — not ghosting.

---

## 15. Appendix

### A. Asset Inventory (What We Already Have)

| Asset | Location | Status |
|-------|----------|--------|
| Checklist UI prototype (v7) | `hum-career-prep/index.html` | Built — needs conversion to Next.js |
| Profile page mockup | `hum-career-prep/profile.html` | Built — needs conversion to Next.js |
| TA Script — Logistics Call | `~/Downloads/TA Script LOGISTICS CALL.pdf` | ✅ Analyzed, questions extracted |
| TA Script — Cultural B Interview | `~/Downloads/TA Script - Logistics and Cultural B Interview.pdf` | ✅ Analyzed, all 9 sections extracted |
| Fathom interview recordings | Fathom API (5 recordings analyzed) | ✅ Transcripts pulled, questions extracted |
| Extracted interview questions | `hum-career-prep/extracted-interview-questions.md` | ✅ Compiled from Fathom |
| Diana's headshot | `hum-career-prep/diana.jpeg` | ✅ Ready |
| HUM design system | Client portal codebase | ✅ Colors, fonts, components |
| Careerjet API key | `c37044b92665ae603f109ba00afe7762` | ✅ Tested, working |
| Ava screening pipeline | `hum-eng/agents/resume-screening-agent/` | Existing — needs integration point |
| 9-category scorecard | TA Script Cultural B Interview | ✅ Extracted, mapped to checklist steps |
| Decision doc | `~/zion-os/chief-of-staff/decisions/2026-02-28-hm-profile-builder-supply-engine.md` | ✅ Written |
| Job board API research | `hum-career-prep/job-board-api-research.md` | ✅ Done |

### B. Careerjet API Reference

```
Endpoint: http://public.api.careerjet.net/search
Method: GET
Required headers: Referer: https://hum.house

Required params:
  locale_code: en_US
  affid: c37044b92665ae603f109ba00afe7762
  user_ip: {client_ip}
  user_agent: {client_ua}
  keywords: house+manager (or private+house+manager for precision)
  location: {City, State}

Optional params:
  pagesize: 1-99 (default 20)
  page: 1-N
  sort: relevance | date | salary
  contracttype: p (permanent) | c (contract)
  radius: miles from location center

Response:
  hits: total result count
  pages: total pages
  jobs[]: { title, description, company, locations, date, salary, salary_min, salary_max, salary_type, salary_currency_code, url }
```

### C. Market Data Snapshot (Feb 28, 2026)

| Market | "house manager" | Notes |
|--------|----------------|-------|
| National | 22,160 | Includes noise (group homes, restaurant) |
| National ("private house manager") | 2,511 | Cleaner but undercounts |
| New York, NY | 1,478 | |
| Chicago, IL | 281 | |
| Los Angeles, CA | 263 | |
| Houston, TX | 227 | |
| San Francisco, CA | 200 | |
| Atlanta, GA | 182 | |
| Dallas, TX | 174 | |
| Miami, FL | 140 | HUM's home market |
| Phoenix, AZ | 136 | |
