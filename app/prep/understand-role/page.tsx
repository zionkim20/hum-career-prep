import { cookies } from "next/headers";
import { getCandidate } from "@/lib/auth";
import type { Metadata } from "next";
import { SelfAssessment } from "./self-assessment";

export const metadata: Metadata = {
  title: "Understand the Role | HUM Career Prep",
  description:
    "Learn what a house manager actually does — the five domains, daily responsibilities, and the ownership mindset families expect.",
};

export default async function UnderstandRolePage() {
  const cookieStore = cookies();
  const token = cookieStore.get("hum_token")?.value;

  let candidateId: string | null = null;
  let existingScores: Record<string, number> = {};
  let stepCompleted = false;

  if (token) {
    try {
      const candidate = await getCandidate(token);
      if (candidate) {
        candidateId = candidate.id;
        existingScores = candidate.self_assessment_scores ?? {};
        stepCompleted = candidate.checklist_progress?.step_2 === "completed";
      }
    } catch {
      // Supabase not configured — continue without data
    }
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="border-b border-hum-sand/60 bg-hum-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="/prep"
            className="text-sm text-hum-gray hover:text-terra-clay transition-colors flex items-center gap-1.5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to Checklist
          </a>
          <span className="text-xs font-medium text-sage uppercase tracking-wider">
            Step 2 of 8
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-10">
        {/* Page Title */}
        <div className="animate-entrance">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terra-clay bg-terra-light px-3 py-1 rounded-full">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              10 min read
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-forest leading-tight mb-3">
            Understand the Role
          </h1>
          <p className="text-lg text-hum-gray leading-relaxed max-w-2xl">
            House management is the career AI can&apos;t replace. Here&apos;s what the role
            actually looks like — and what separates someone who fills a position
            from someone families fight to keep.
          </p>
        </div>

        <div className="mt-10 border-t border-hum-sand/40" />

        {/* Section A: Role Breakdown */}
        <section className="mt-10 animate-entrance delay-1">
          <h2 className="font-display text-2xl text-forest mb-6">
            A Day in the Life
          </h2>
          <p className="text-hum-body leading-relaxed mb-6">
            House managers don&apos;t have a static job description — every day is
            different. But there&apos;s a rhythm. Here&apos;s what a typical flow looks
            like:
          </p>

          {/* Timeline */}
          <div className="space-y-4 mb-8">
            <TimelineBlock
              time="7:00 – 9:00 AM"
              label="Morning Reset"
              items={[
                "Walk the house: check every room, note anything out of place",
                "Kitchen reset: clean surfaces, start coffee/breakfast prep",
                "Review the day's schedule — family appointments, vendor visits, deliveries",
                "Start laundry loads, begin any time-sensitive tasks",
              ]}
            />
            <TimelineBlock
              time="9:00 AM – 12:00 PM"
              label="Core Operations"
              items={[
                "Deep cleaning rotations (bathrooms, guest rooms, common areas)",
                "Grocery run or pantry inventory check",
                "Coordinate with vendors — landscaping, pool, HVAC, housekeeping team",
                "Handle family requests as they come in",
              ]}
            />
            <TimelineBlock
              time="12:00 – 3:00 PM"
              label="Afternoon Wrap"
              items={[
                "Meal prep or lunch service, kitchen cleanup",
                "Finish laundry: fold, press, put away",
                "Final house walk: everything reset before family returns",
                "Update household logs, flag anything for tomorrow",
              ]}
            />
          </div>

          {/* Responsibility cadence */}
          <h3 className="font-display text-xl text-forest mb-4">
            Daily vs. Weekly vs. Monthly
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <CadenceCard
              label="Daily"
              color="terra"
              items={[
                "Full house reset",
                "Laundry cycles",
                "Kitchen & meals",
                "Mail & packages",
              ]}
            />
            <CadenceCard
              label="Weekly"
              color="sage"
              items={[
                "Deep clean rotations",
                "Grocery & supply runs",
                "Vendor check-ins",
                "Linen rotation",
              ]}
            />
            <CadenceCard
              label="Monthly"
              color="forest"
              items={[
                "Inventory audit",
                "Maintenance schedule review",
                "Seasonal wardrobe rotation",
                "Budget reconciliation",
              ]}
            />
          </div>

          {/* Callout */}
          <div className="bg-forest/5 border border-forest/10 rounded-xl p-6 mb-2">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center mt-0.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A3635" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <p className="font-display text-lg text-forest mb-1">
                  &ldquo;The homeowner should not need to manage you.&rdquo;
                </p>
                <p className="text-sm text-hum-gray leading-relaxed">
                  This is the single most important concept in house management.
                  You&apos;re not waiting for a task list — you ARE the task list.
                  The best house managers see what needs to happen before anyone
                  asks. Families hire you so they don&apos;t have to think about the
                  house. If they&apos;re managing you, they still are.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10 border-t border-hum-sand/40" />

        {/* Section B: Five Domains */}
        <section className="mt-10 animate-entrance delay-2">
          <h2 className="font-display text-2xl text-forest mb-3">
            The Five Domains of House Management
          </h2>
          <p className="text-hum-body leading-relaxed mb-8">
            Every house manager role covers these five areas. Some homes
            emphasize certain domains more than others, but you&apos;ll need
            baseline competency in all five.
          </p>

          <div className="space-y-4">
            <DomainCard
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              }
              title="Home Resets & Standards"
              description="Hotel-level resets — what 'five-star' means in a private home."
              items={[
                "Full-house walk-throughs: every room checked, every surface reset",
                "Knowing the family's standards — pillow placement, towel folds, product positioning",
                "Guest-ready at all times: the home should look showroom-perfect on short notice",
                "Seasonal deep cleans: window treatments, baseboards, outdoor furniture rotation",
              ]}
            />
            <DomainCard
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M8 2v4M16 2v4M2 10h20" />
                </svg>
              }
              title="Laundry & Garment Care"
              description="Not just washing — sorting, care labels, specialty items, seasonal rotation."
              items={[
                "Sorting by fabric, color, and care instruction — no guessing",
                "Specialty item handling: cashmere, silk, delicates, dry-clean-only",
                "Ironing and pressing to professional standards (shirts, linens, tablecloths)",
                "Seasonal wardrobe rotation: packing, labeling, climate-controlled storage",
              ]}
            />
            <DomainCard
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 8h1a4 4 0 010 8h-1" />
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
                  <line x1="6" y1="1" x2="6" y2="4" />
                  <line x1="10" y1="1" x2="10" y2="4" />
                  <line x1="14" y1="1" x2="14" y2="4" />
                </svg>
              }
              title="Kitchen & Meal Management"
              description="Grocery → storage → prep → cooking → cleanup → leftovers. The full cycle."
              items={[
                "Produce storage know-how: what goes where, ripeness tracking, waste prevention",
                "Meal planning and prep aligned to family preferences and dietary needs",
                "Fridge and pantry organization: FIFO rotation, allergy separation, labeling",
                "Full kitchen resets after every use — spotless at all times",
              ]}
            />
            <DomainCard
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
              }
              title="Vendor & Maintenance Coordination"
              description="Being the sole point of contact for every service provider."
              items={[
                "Scheduling and managing recurring vendors: landscaping, pool, pest control",
                "Quality control: inspecting vendor work before signing off",
                "Coordinating one-off projects: repairs, installations, renovations",
                "Maintaining a vendor contact list with ratings, notes, and backup options",
              ]}
            />
            <DomainCard
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              }
              title="Household Systems"
              description="Inventory tracking, supply management, scheduling, checklists."
              items={[
                "Building and maintaining daily/weekly/monthly task checklists",
                "Inventory systems for cleaning supplies, pantry staples, household goods",
                "Scheduling: coordinating family calendars, vendor visits, maintenance windows",
                "Documentation: household manuals, emergency contacts, appliance guides",
              ]}
            />
          </div>
        </section>

        <div className="mt-10 border-t border-hum-sand/40" />

        {/* Section C: Ownership Mindset */}
        <section className="mt-10 animate-entrance delay-3">
          <h2 className="font-display text-2xl text-forest mb-3">
            The Ownership Mindset
          </h2>
          <p className="text-hum-body leading-relaxed mb-6">
            This is the #1 differentiator between house managers who get hired
            and those who don&apos;t. Families can teach you their systems — they
            can&apos;t teach you to think like an owner.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {/* Green flags */}
            <div className="bg-hum-white border border-success/20 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5A8A6A" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-success uppercase tracking-wider">
                  Ownership Language
                </span>
              </div>
              <ul className="space-y-3">
                <LanguageExample text="&ldquo;I noticed the grout was discoloring, so I researched solutions and scheduled a deep clean.&rdquo;" />
                <LanguageExample text="&ldquo;I created a rotating cleaning schedule that covers every room on a 2-week cycle.&rdquo;" />
                <LanguageExample text="&ldquo;I implemented an inventory tracking system so we never run out of essentials.&rdquo;" />
                <LanguageExample text="&ldquo;I tracked which vendors were consistently late and found better replacements.&rdquo;" />
              </ul>
            </div>

            {/* Red flags */}
            <div className="bg-hum-white border border-warning/20 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-warning/10 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4944A" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-warning uppercase tracking-wider">
                  Red Flag Language
                </span>
              </div>
              <ul className="space-y-3">
                <LanguageExample text="&ldquo;I just did what I was told.&rdquo;" warning />
                <LanguageExample text="&ldquo;I waited for instructions before starting anything new.&rdquo;" warning />
                <LanguageExample text="&ldquo;They showed me how to do everything.&rdquo;" warning />
                <LanguageExample text="&ldquo;That wasn't really my responsibility.&rdquo;" warning />
              </ul>
            </div>
          </div>

          <div className="bg-terra-light/60 border border-terra-clay/10 rounded-xl p-5">
            <p className="text-sm text-hum-body leading-relaxed">
              <span className="font-semibold text-terra-clay">Ask yourself:</span>{" "}
              Would your past employer say you <em>created</em> systems or{" "}
              <em>followed</em> systems? The answer to this question tells a
              family everything they need to know about how you&apos;ll manage their
              home.
            </p>
          </div>
        </section>

        <div className="mt-10 border-t border-hum-sand/40" />

        {/* Section D: Transferable Skills */}
        <section className="mt-10 animate-entrance delay-4">
          <h2 className="font-display text-2xl text-forest mb-3">
            Transferable Skills Mapping
          </h2>
          <p className="text-hum-body leading-relaxed mb-6">
            You don&apos;t need &ldquo;house manager&rdquo; on your resume to be a great house
            manager. Here&apos;s how experience from other fields translates
            directly:
          </p>

          <div className="space-y-3">
            <TransferRow
              background="Nanny / Childcare"
              mapping="You already manage schedules, anticipate needs, maintain a home environment. Frame it as household operations."
              emoji="👶"
            />
            <TransferRow
              background="Hotel / Hospitality"
              mapping="You know five-star resets, guest prep, turnover standards. Translate room → home."
              emoji="🏨"
            />
            <TransferRow
              background="Event Planning"
              mapping="You coordinate vendors, manage timelines, handle logistics under pressure. That IS household management at scale."
              emoji="🎪"
            />
            <TransferRow
              background="Personal Assistant"
              mapping="You prioritize, manage calendars, anticipate needs. Add physical space management = house manager."
              emoji="📋"
            />
            <TransferRow
              background="Restaurant / Kitchen"
              mapping="You manage inventory, prep, food safety, team coordination. Apply to a private kitchen."
              emoji="🍳"
            />
            <TransferRow
              background="Retail Management"
              mapping="You managed inventory, staff, visual standards, customer experience. Map to home standards + vendor management."
              emoji="🏪"
            />
          </div>
        </section>

        <div className="mt-12 border-t border-hum-sand/40" />

        {/* Section E: Self-Assessment */}
        <section className="mt-10 animate-entrance delay-5">
          <h2 className="font-display text-2xl text-forest mb-3">
            Rate Yourself
          </h2>
          <p className="text-hum-body leading-relaxed mb-8">
            Be honest — this isn&apos;t a test. Your self-assessment helps you see
            where you&apos;re strong and where to focus your prep. Rate your
            confidence in each domain from 1 (just starting) to 5 (I could teach
            this).
          </p>

          <SelfAssessment
            candidateId={candidateId}
            existingScores={existingScores}
            stepCompleted={stepCompleted}
          />
        </section>
      </main>
    </div>
  );
}

/* ── Helper Components ── */

function TimelineBlock({
  time,
  label,
  items,
}: {
  time: string;
  label: string;
  items: string[];
}) {
  return (
    <div className="bg-hum-white border border-hum-sand/80 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-semibold text-terra-clay bg-terra-light px-2.5 py-1 rounded-full whitespace-nowrap">
          {time}
        </span>
        <span className="text-sm font-semibold text-forest">{label}</span>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-hum-body leading-relaxed">
            <span className="text-sage mt-0.5 flex-shrink-0">&#8226;</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CadenceCard({
  label,
  color,
  items,
}: {
  label: string;
  color: "terra" | "sage" | "forest";
  items: string[];
}) {
  const colorMap = {
    terra: {
      border: "border-terra-clay/20",
      bg: "bg-terra-light/40",
      text: "text-terra-clay",
      dot: "bg-terra-clay",
    },
    sage: {
      border: "border-sage/20",
      bg: "bg-sage-mist/40",
      text: "text-sage-dark",
      dot: "bg-sage",
    },
    forest: {
      border: "border-forest/20",
      bg: "bg-forest/5",
      text: "text-forest",
      dot: "bg-forest",
    },
  };
  const c = colorMap[color];

  return (
    <div className={`bg-hum-white border ${c.border} rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-2 h-2 rounded-full ${c.dot}`} />
        <span className={`text-sm font-semibold ${c.text} uppercase tracking-wider`}>
          {label}
        </span>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-hum-body leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DomainCard({
  icon,
  title,
  description,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  items: string[];
}) {
  return (
    <div className="bg-hum-white border border-hum-sand/80 rounded-xl p-6 shadow-hum-sm hover:shadow-hum-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-terra-light flex items-center justify-center text-terra-clay">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg text-forest mb-1">{title}</h3>
          <p className="text-sm text-sage mb-3">{description}</p>
          <ul className="space-y-1.5">
            {items.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-hum-body leading-relaxed">
                <span className="text-terra-clay mt-0.5 flex-shrink-0">&#8226;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function LanguageExample({
  text,
  warning,
}: {
  text: string;
  warning?: boolean;
}) {
  return (
    <li className="flex gap-2 text-sm leading-relaxed">
      <span
        className={`mt-0.5 flex-shrink-0 ${warning ? "text-warning" : "text-success"}`}
      >
        {warning ? "✕" : "✓"}
      </span>
      <span
        className={warning ? "text-hum-gray" : "text-hum-body"}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </li>
  );
}

function TransferRow({
  background,
  mapping,
  emoji,
}: {
  background: string;
  mapping: string;
  emoji: string;
}) {
  return (
    <div className="bg-hum-white border border-hum-sand/80 rounded-xl p-5 hover:shadow-hum-sm transition-shadow">
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0 mt-0.5">{emoji}</span>
        <div>
          <p className="text-sm font-semibold text-forest mb-1">{background}</p>
          <p className="text-sm text-hum-body leading-relaxed">{mapping}</p>
        </div>
      </div>
    </div>
  );
}
