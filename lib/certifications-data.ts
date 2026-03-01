import { CertType } from "./types";

export interface CertificationInfo {
  certType: CertType;
  name: string;
  tier: 1 | 2 | 3 | 4;
  whyItMatters: string;
  howToGet: string;
  providers: { name: string; url: string }[];
  costEstimate: string;
  timeEstimate: string;
}

export const TIER_LABELS: Record<number, { label: string; description: string }> = {
  1: {
    label: "Non-Negotiable",
    description: "Required for virtually all house manager positions",
  },
  2: {
    label: "Recommended",
    description: "Expected for most roles, especially with children",
  },
  3: {
    label: "Role-Dependent",
    description: "Required if the role includes cooking or food service",
  },
  4: {
    label: "Differentiator",
    description: "Not required but signals serious career commitment",
  },
};

export const CERTIFICATIONS: CertificationInfo[] = [
  {
    certType: "drivers_license",
    name: "Valid Driver's License",
    tier: 1,
    whyItMatters:
      "Most house manager roles require driving — errands, school runs, dry cleaner pickups, and more. Families expect you to be mobile and reliable.",
    howToGet:
      "Visit your state's DMV website to apply or renew. If you need to reinstate, check your state's specific requirements.",
    providers: [
      { name: "DMV.org (State Lookup)", url: "https://www.dmv.org" },
    ],
    costEstimate: "$30–$90 (varies by state)",
    timeEstimate: "Same day (renewal) to 2–4 weeks (new license)",
  },
  {
    certType: "background_check",
    name: "Background Check Clearable",
    tier: 1,
    whyItMatters:
      "Families require a clean background check before a paid trial begins. HUM runs background checks as part of the endorsement process.",
    howToGet:
      "HUM handles the background check during endorsement. You can also run a self-check ahead of time to ensure there are no surprises.",
    providers: [
      { name: "Checkr (Self-Check)", url: "https://checkr.com" },
      { name: "GoodHire", url: "https://www.goodhire.com" },
    ],
    costEstimate: "$20–$50 (self-check)",
    timeEstimate: "1–3 business days",
  },
  {
    certType: "cpr_first_aid",
    name: "CPR & First Aid",
    tier: 2,
    whyItMatters:
      "Required for any role involving children and strongly preferred for all positions. Shows families you can handle emergencies confidently.",
    howToGet:
      "Take an in-person or blended (online + in-person skills check) course through the Red Cross or American Heart Association. Certification is valid for 2 years.",
    providers: [
      {
        name: "American Red Cross",
        url: "https://www.redcross.org/take-a-class/cpr",
      },
      {
        name: "American Heart Association",
        url: "https://cpr.heart.org/en/cpr-courses-and-kits",
      },
    ],
    costEstimate: "$20–$50",
    timeEstimate: "2–4 hours (one session)",
  },
  {
    certType: "food_safety",
    name: "Food Safety / ServSafe",
    tier: 3,
    whyItMatters:
      "Required if the role includes cooking or meal preparation — and many house manager roles do. Shows you take food handling seriously and understand allergen safety.",
    howToGet:
      "Complete the ServSafe Food Handler online course and exam. Some states accept alternative food handler programs.",
    providers: [
      { name: "ServSafe", url: "https://www.servsafe.com" },
      {
        name: "StateFoodSafety",
        url: "https://www.statefoodsafety.com",
      },
    ],
    costEstimate: "$15–$40",
    timeEstimate: "2–4 hours (online, self-paced)",
  },
  {
    certType: "hm_certification",
    name: "Household Management Certification",
    tier: 4,
    whyItMatters:
      "Not required, but completing a formal program signals serious career commitment and sets you apart from other candidates. Families notice this on profiles.",
    howToGet:
      "Enroll in a household management training program. Options range from short online courses to comprehensive multi-week programs.",
    providers: [
      { name: "Starkey International", url: "https://starkeyintl.com" },
      { name: "IAHSP", url: "https://www.iahsp.com" },
      {
        name: "Estate Management Institute",
        url: "https://www.estatemanagementinstitute.com",
      },
    ],
    costEstimate: "$500–$5,000+ (varies by program)",
    timeEstimate: "1 week to 3 months (varies by program)",
  },
];

export const TIER_1_CERT_TYPES: CertType[] = ["drivers_license", "background_check"];

export function areTier1Complete(
  statuses: Record<CertType, string>
): boolean {
  return TIER_1_CERT_TYPES.every(
    (ct) => statuses[ct] === "has" || statuses[ct] === "in_progress"
  );
}
