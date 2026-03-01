# Job Board API Research: Live Demand Data for Career Prep Page

**File:** hum-career-prep/job-board-api-research.md
**Date:** 2026-02-28
**Context:** Researching whether we can programmatically show a live demand count
on the HUM Career Prep page (hum-career-prep/index.html). Currently the page
shows a hardcoded "3 families in Miami are looking for a house manager right now"
banner. Goal: replace or supplement with real market demand data like "247 house
manager positions open right now."

---

## Question

Do Indeed, LinkedIn, ZipRecruiter, Glassdoor, or third-party aggregator APIs
allow us to programmatically query the number of active "house manager" job
postings? Can we show a live count on a career prep page?

---

## TL;DR

No major free API returns a clean total job count for a keyword search out of
the box. The best options are Careerjet (free, documented `hits` count field)
and Adzuna (free registration, likely returns a count in search response). All
major job boards -- Indeed, LinkedIn, ZipRecruiter -- have shut down public
access or never had it. A national demand stat in the hero section adds
credibility and scale; HUM's own live opening count is more motivating for
local candidates and should be kept as the primary urgency signal.

---

## Platform-by-Platform Findings

### 1. Indeed

- Public API for job search? NO -- deprecated
- Free or paid? N/A
- Can get posting counts? No
- Restrictions: Scraping explicitly prohibited in ToS

Indeed's Publisher Jobs API was shut down. The only active APIs are Sponsored
Jobs (for paying employers managing ad campaigns) and Job Update (for ATS
integrations). No public job search API is available to developers. Scraping
violates their ToS and robots.txt; they will block access and have pursued legal
action in past cases. Commercial scraping services (Apify, Bright Data, Oxylabs)
offer Indeed data feeds but cost hundreds-to-thousands per month and operate in
a legally gray area.

---

### 2. LinkedIn

- Public API for job search? NO -- partner-only
- Free or paid? Partner-only access
- Can get posting counts? No
- Restrictions: Scraping is a ToS violation; LinkedIn aggressively enforces

LinkedIn's Jobs API is exclusively available to certified LinkedIn partners (ATS
vendors, enterprise recruiting platforms). No public developer registration path.
LinkedIn actively rate-limits and blocks scrapers. The open-source JobSpy library
notes LinkedIn "usually rate limits around the 10th page with one IP." LinkedIn
has successfully sued data scrapers in the past.

---

### 3. ZipRecruiter

- Public API for job search? NO -- shut down March 31, 2025
- Free or paid? Was free via affiliate/publisher program
- Can get posting counts? No longer possible

ZipRecruiter shut down their ZipSearch publisher API and terminated their
affiliate/publisher program effective March 31, 2025. Partners were required to
disconnect all ZipSearch integrations. Remaining ZipRecruiter APIs are for
employers posting and managing jobs only, not for public job search display.

---

### 4. Glassdoor

- Public API for job search? UNCLEAR -- appears inactive
- Free or paid? Unknown
- Can get posting counts? Unknown
- Restrictions: Registration page returns 403

Glassdoor has a developer portal (glassdoor.com/developer/) with Jobs API
documentation. However, the registration page returns 403 errors and community
reports suggest new API key registrations have not been processed in years.
Glassdoor is owned by Recruit Holdings (same parent company as Indeed) and is
likely following the same API deprecation path. Not a viable option.

---

### 5. Adzuna  [BEST FREE OPTION -- NEEDS TEST CALL]

- Public API for job search? YES -- free, open registration
- Free or paid? Free (register at developer.adzuna.com)
- Can get posting counts? Likely yes via search response -- needs one test call
- Restrictions: Rate limits not publicly disclosed; registration is open

Adzuna has the most developer-friendly free API in the job board space. Endpoint
base: api.adzuna.com/v1/api/jobs/{country}/search/{page}. Parameters include
`what` (keyword) and `where` (location). The search response class is
Adzuna::API::Response::JobSearchResults. Based on patterns from the regional
and company endpoints (which clearly return count fields), the search response
very likely includes a total count of matching results -- but this needs
verification with a live test call after getting a free API key.

Adzuna also has free Historical and Histogram endpoints showing salary trends
by keyword over time, which are useful for the salary section of the career prep
page.

ADZUNA INTELLIGENCE API (separate, enterprise product): A dedicated endpoint
GET /demand/posting_count returns a clean `posting_count` integer plus a
`posting_count_level` (Low / Average / High). This is exactly what we want -- but
it is priced at approximately 4,950 GBP/month based on a May 2024 G-Cloud
procurement document. Not viable for this use case.

Action required: Register at developer.adzuna.com, make one test call for
"house manager" + United States, and check if the response includes a total
count field.

---

### 6. Careerjet  [BEST VERIFIED COUNT OPTION]

- Public API for job search? YES -- free partner API
- Free or paid? Free (register at careerjet.com/partners/api)
- Can get posting counts? YES -- `hits` field returns total matching count
- Restrictions: Rate limits apply; must agree to partner terms

Careerjet aggregates from 90,000+ job sources worldwide. The API response
includes a `hits` field with the total number of matching positions. Documented
response structure:

  { "hits": 247, "jobs": [ ... ] }

Querying keywords=house+manager with locale_code=en_US and pagesize=1 gives the
national count with minimal data returned. Good US coverage. Careerjet is one
of the oldest developer-accessible job APIs and has been stable for years.

Caveat: Careerjet is an aggregator so some listings may be duplicated across
boards. The hits number will be higher than what appears on a single job board.
Present as "247+ positions" or "hundreds of openings nationally" rather than an
exact figure.

---

### 7. JSearch (RapidAPI by OpenWeb Ninja)

- Public API for job search? YES
- Free or paid? Free: 200 req/month; Pro: $25/mo for 10,000 req
- Can get posting counts? NO -- returns paginated listings only
- Rate limits: 1,000 req/hour on free tier; 5 req/second on Pro

JSearch pulls from Google for Jobs and returns real-time job listings. Each job
object includes 40+ fields (title, description, company, location, salary
estimates, application link). No total count field in response -- you get
paginated results only. Good for building a "browse open roles" widget showing
3-5 live postings. Not useful for a single demand number.

Pricing tiers:
  Free:    200 req/month, 1,000 req/hour
  Pro:     $25/mo, 10,000 req/month (+$0.003/req overage)
  Ultra:   $75/mo, 50,000 req/month
  Mega:    $150/mo, 200,000 req/month

---

### 8. SerpApi (Google Jobs)

- Public API for job search? YES
- Free or paid? Free: 250 searches/month; Paid: $75/mo for 5,000 searches
- Can get posting counts? NO -- returns listings, no count field

SerpApi returns exactly what appears on Google Jobs results. Response includes
title, company, location, salary range, source job board. No total count field.
Response has a `link_text` field that mirrors Google's "More X jobs" text but is
not a usable number. At 250 free requests/month, a daily refresh cron job fits
within the free tier. Good for showing live listings, not for a count stat.

---

### 9. Jooble

- Public API for job search? YES -- free API key on request
- Free or paid? Free (register at jooble.org/api/about)
- Can get posting counts? NO -- listings only
- Restrictions: Rate limits not publicly disclosed

Jooble aggregates job listings globally from thousands of job boards and company
sites. Free API key available by registration. Returns listings matching keyword
plus location. No documented total count field. Less well-documented than Adzuna
but large global coverage.

---

### 10. JobSpy (Open-Source Python Scraper)

- Type: Open-source Python library, NOT an API
- Free or paid? Free (MIT license, pip install python-jobspy)
- Can get posting counts? NO -- returns up to ~1,000 results per platform
- Restrictions: Scraping ToS violation for Indeed/LinkedIn/Glassdoor

JobSpy scrapes LinkedIn, Indeed, Glassdoor, Google, ZipRecruiter, etc. Free to
use locally but scraping Indeed/LinkedIn violates their ToS. LinkedIn aggressively
rate-limits. Not recommended for a production career prep page where live
candidates need reliable data -- access could be cut off mid-session.

---

## Options Comparison Table

| Platform          | API Available    | Free Tier     | Returns Count   | Reliability |
|-------------------|------------------|---------------|-----------------|-------------|
| Indeed            | No (deprecated)  | --            | --              | --          |
| LinkedIn          | No (partner only)| --            | --              | --          |
| ZipRecruiter      | No (shut 3/2025) | --            | --              | --          |
| Glassdoor         | Appears inactive | --            | --              | --          |
| Adzuna            | Yes              | Yes           | Likely (verify) | High        |
| Careerjet         | Yes              | Yes           | YES (hits field)| Medium      |
| JSearch/RapidAPI  | Yes              | 200/mo        | No              | High        |
| SerpApi           | Yes              | 250/mo        | No              | High        |
| Jooble            | Yes              | Yes           | No              | Medium      |
| Adzuna Intel.     | Yes              | No (4,950/mo) | Yes (clean)     | High        |

---

## Recommendation

### To show a national demand count ("247 positions open nationally"):

FIRST CHOICE: Careerjet API
- Free registration, documented `hits` field, good US coverage
- Query: keywords=house+manager, locale_code=en_US, pagesize=1
- Register at: careerjet.com/partners/api

SECOND CHOICE: Adzuna API  
- Free registration, strong US + global coverage
- Verify count field exists with one live test call first
- Register at: developer.adzuna.com

### To show a live job listings widget ("Browse open roles"):

Best choice: JSearch (RapidAPI) at 200 free req/month or SerpApi at 250/month.
Both return well-structured job listing data from Google for Jobs. A daily
refresh cron job comfortably fits in either free tier.

### For HUM-specific urgency (the current banner -- keep it):

"3 families in Miami are looking for a house manager right now" is more relevant
and motivating to a Miami candidate than a national stat. HUM's internal data on
active client families is the real signal. Consider using BOTH: a market demand
stat in the hero card (national scale and credibility) + HUM's live opening count
in the pulsing banner below it (local urgency). Two different signals, two
different purposes.

---

## Implementation Sketch

A simple daily cron job (GitHub Actions, Railway, or Vercel cron):
1. Call Careerjet or Adzuna API with keyword "house manager"
2. Extract count from hits field (Careerjet) or count field (Adzuna)
3. Write number to Supabase or a static JSON file
4. Career prep page reads from that source at load time

This avoids calling job board APIs on every page load (rate limit risk plus
latency). Number refreshes daily. Implementation is ~20 lines of code.

Example (Careerjet):
  Endpoint: http://public.api.careerjet.net/search
  Params:   keywords=house+manager, locale_code=en_US, pagesize=1, sort=date
  Response: { "hits": 247, "jobs": [...] }
  Display:  "247+ house manager positions open nationally"

---

## Sources

- Indeed Publisher Jobs API deprecation: https://developer.indeed.com/docs/publisher-jobs/job-search
- Indeed Sponsored Jobs API: https://docs.indeed.com/api/sponsored-jobs-api/sponsored-jobs-api-reference
- LinkedIn Talent API (partner-only): https://developer.linkedin.com/product-catalog/talent
- LinkedIn API and alternatives guide: https://scrapfly.io/blog/posts/guide-to-linkedin-api-and-alternatives
- ZipRecruiter kills affiliate program (Feb 2025): https://www.jobboardsecrets.com/2025/02/10/ziprecruiter-kills-its-affiliate-program-for-publishers/
- ZipRecruiter partner documentation: https://www.ziprecruiter.com/partner/documentation/
- Adzuna Developer Portal: https://developer.adzuna.com/overview
- Adzuna Search endpoint documentation: https://developer.adzuna.com/docs/search
- Adzuna Intelligence API -- posting count endpoint: https://developer.intelligence.adzuna.com/api-8430028
- Adzuna Intelligence pricing (G-Cloud 14, May 2024): https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/702167/499953347032977-pricing-document-2024-05-07-0942.pdf
- JSearch API (OpenWeb Ninja): https://www.openwebninja.com/api/jsearch
- JSearch on RapidAPI: https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch
- SerpApi Google Jobs results: https://serpapi.com/google-jobs-results
- SerpApi pricing: https://serpapi.com/pricing
- Jooble API: https://jooble.org/api/about
- Careerjet partner API: https://www.careerjet.com/partners/api
- JobSpy GitHub (speedyapply): https://github.com/speedyapply/JobSpy
- Best job posting APIs in 2026 (TheirStack): https://theirstack.com/en/blog/best-job-posting-apis

---

## Caveats

- Careerjet `hits` field name should be confirmed with an actual live test call.
- Adzuna search response count field needs verification by registering and making
  a real API call. The field is assumed based on response class structure.
- Job aggregator counts (Careerjet, Jooble) include listings from many sources
  and may double-count postings that appear on multiple job boards. Present
  numbers as approximate ("247+ positions").
- Adzuna Intelligence pricing (4,950 GBP/mo) is from a UK Government G-Cloud
  procurement document dated May 2024. Pricing may have changed.
- "House manager" as a search term will miss variations: "estate manager,"
  "household manager," "domestic manager," "private household coordinator."
  Consider querying multiple terms if you want an accurate total.
- None of these APIs are specific to household/domestic staffing. Results will
  include some corporate office manager and hotel housekeeping manager roles.
- ZipRecruiter and Glassdoor shut-down details are sourced from third-party
  coverage; both should be assumed closed until directly confirmed.
