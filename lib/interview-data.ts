export interface AnswerGuidance {
  strong: string;
  avoid: string;
}

export interface Question {
  text: string;
  isMostAsked?: boolean;
  guidance?: AnswerGuidance;
}

export interface QuestionCategory {
  id: string;
  letter: string;
  title: string;
  scorecard: string;
  description: string;
  questions: Question[];
}

export const interviewCategories: QuestionCategory[] = [
  {
    id: "role-ownership",
    letter: "A",
    title: "Role Ownership & Daily Flow",
    scorecard: "Ownership",
    description:
      "Interviewers want to see that you own your role — not just follow instructions. They're looking for candidates who can describe a structured day without needing someone to tell them what to do.",
    questions: [
      {
        text: "Walk me through a typical day in your last household.",
        isMostAsked: true,
        guidance: {
          strong:
            "\"I'd arrive at 7am and start with a walkthrough to assess the home's state. Then tackle the kitchen — breakfast cleanup, prep for lunch, check inventory. By 9am I'm running laundry loads and doing room-by-room resets. I always kept a checklist but learned to read what needed attention that day. Afternoons were for deep projects — closet organization, vendor coordination, grocery runs. Before I left, I'd do a final walkthrough and leave a note if anything needed the family's attention.\"",
          avoid:
            "\"I would show up and do whatever needed to be done. Like cleaning, laundry, whatever they asked.\" This answer is vague, reactive, and shows no structure or initiative. Interviewers want time-blocked specifics, not a list of tasks you waited to be assigned.",
        },
      },
      {
        text: "What were your weekly responsibilities? Monthly?",
        guidance: {
          strong:
            "\"Weekly, I handled deep cleaning of all bathrooms, linen rotation, and fridge inventory. Monthly, I managed seasonal wardrobe transitions, pantry audits, and coordinated with the landscaping and pool vendors. I kept a calendar that tracked all recurring tasks so nothing slipped.\"",
          avoid:
            "\"I just did whatever came up each week.\" Without showing you track recurring responsibilities on a schedule, you sound like you wait for problems rather than preventing them.",
        },
      },
      {
        text: "Who did you report to and how often did you check in?",
      },
      {
        text: "What decisions did you make independently, without needing to ask?",
      },
      {
        text: "Looking back, what's one thing you learned that changed how you manage a home?",
      },
    ],
  },
  {
    id: "systems-proactivity",
    letter: "B",
    title: "Systems & Proactivity",
    scorecard: "Systems Thinking + Proactivity",
    description:
      "This is where strong candidates separate themselves. Families and recruiters want to hear that you CREATE systems, not just follow ones that already exist.",
    questions: [
      {
        text: "What household systems have you personally created or improved?",
        guidance: {
          strong:
            "\"In my last home, I built a vendor tracking spreadsheet that logged every service provider, their schedule, cost, and quality rating. I also created a laundry system with labeled bins for different fabric types and care instructions posted inside the closet door. For the pantry, I implemented a first-in-first-out system with expiry date labels.\"",
          avoid:
            "\"I followed the system they already had in place.\" This tells the interviewer you're a task-follower, not an operator. Even if you inherited good systems, talk about how you improved them.",
        },
      },
      {
        text: "If you walk into a home that felt slightly chaotic, what would you prioritize first and why?",
        guidance: {
          strong:
            "\"I'd start with the kitchen — it's the heart of the home and the first place families notice. A clean, organized kitchen sets the tone. Then I'd assess laundry backlog, because that compounds fast. From there, I'd do a room-by-room walkthrough and make a priority list. Within the first week, I'd establish daily, weekly, and monthly routines.\"",
          avoid:
            "\"I'd just start cleaning.\" Without showing prioritization logic, you signal that you react to messes rather than building systems to prevent them.",
        },
      },
      {
        text: "If you had 14 days in this home, what would you improve or implement first?",
      },
      {
        text: "What's the first 10 things you'd do on Day 1?",
      },
      {
        text: "Give me a time you improved something without being asked.",
      },
    ],
  },
  {
    id: "standards-quality",
    letter: "C",
    title: "Standards & Quality",
    scorecard: "Standards",
    description:
      "Families hiring through HUM expect hotel-level quality. These questions test whether you understand what \"five-star\" means in a private home — and whether you can maintain it consistently.",
    questions: [
      {
        text: "Walk me through your five-star reset of a kitchen — then a bathroom, then a bedroom.",
        guidance: {
          strong:
            "\"Kitchen: I start top-down — wipe cabinet faces, clean all countertops and appliances, sanitize sink and faucet, check fridge for expired items, organize pantry, mop floors. Everything gets put back in its place. For the bathroom: fresh towels folded hotel-style, mirrors streak-free, fixtures polished, products organized and restocked, grout inspected. Bedroom: bed made with hospital corners, pillows fluffed, nightstands cleared and wiped, closet doors closed, carpet vacuumed in lines.\"",
          avoid:
            "\"I'd clean everything really well.\" Without specific steps and an order of operations, you don't demonstrate that you know what five-star actually looks like in practice.",
        },
      },
      {
        text: "How do you ensure supplies are never out of stock?",
        guidance: {
          strong:
            "\"I keep a running inventory list with par levels for every household staple — cleaning supplies, toiletries, pantry essentials. When something hits 25% remaining, it goes on the shopping list. I do a full inventory check every two weeks and adjust for seasonal changes. I also keep backstock organized in a designated area so I always know what we have.\"",
          avoid:
            "\"I just buy more when we run out.\" Reactive replenishment means the family notices gaps. Proactive inventory management means they never do.",
        },
      },
      {
        text: "How do you define a hotel-level reset?",
      },
      {
        text: "How do you ensure produce is stored correctly upon arrival?",
      },
      {
        text: "How do you prevent fridge waste?",
      },
    ],
  },
  {
    id: "communication-eq",
    letter: "D",
    title: "Communication & Emotional Intelligence",
    scorecard: "Communication + Emotional Intelligence",
    description:
      "Private household work is deeply personal. These questions assess whether you can navigate the delicate balance of being present but not intrusive, proactive but not overstepping.",
    questions: [
      {
        text: "How would your past employers describe you in three words?",
        guidance: {
          strong:
            "\"Reliable, detail-oriented, and anticipatory. One family told me they never had to ask for anything twice — I'd already handled it. Another said I made their home feel like a hotel without making it feel impersonal.\" Back up your words with a quick example — it makes the answer memorable.",
          avoid:
            "\"I'm hardworking, friendly, and a good cleaner.\" Generic traits without evidence don't differentiate you. And \"good cleaner\" positions you as a housekeeper, not a house manager.",
        },
      },
      {
        text: "How do you read the room and adjust your energy to match the household?",
        guidance: {
          strong:
            "\"I pay attention to cues — if the family is having a quiet morning, I keep noise down and work in other areas. If they're entertaining, I shift into hospitality mode and make sure everything is guest-ready. I've learned to sense when a principal needs space versus when they want to chat. It's about being attuned without being asked.\"",
          avoid:
            "\"I just do my job regardless.\" This signals low emotional intelligence. Families want someone who can adapt to the rhythm of the home, not someone who operates on autopilot.",
        },
      },
      {
        text: "How do you prefer to receive direction from a principal?",
      },
      {
        text: "How would you bring up a concern or suggest a change?",
      },
      {
        text: "How do you give updates without being asked?",
      },
    ],
  },
  {
    id: "problem-solving",
    letter: "E",
    title: "Problem Solving & Initiative",
    scorecard: "Problem Solving + Initiative",
    description:
      "These scenario-based questions are weighted heavily in HUM's scoring. They reveal how you think under pressure and whether you solve problems independently.",
    questions: [
      {
        text: "The client is sick, the house is behind schedule, and guests arrive tomorrow evening. Walk me through your plan.",
        guidance: {
          strong:
            "\"First, I'd check on the client and see if they need anything — medicine, tea, a quiet environment. Then I'd triage: guest bedroom and bathroom are priority one — fresh linens, full reset, welcome touches. Next, common areas get a deep clean. I'd prep a simple but impressive meal plan. If I need help, I'd call in a backup cleaner for the day. Timeline matters, so I'd work backwards from the guests' arrival time.\"",
          avoid:
            "\"I'd try to clean as much as possible.\" No prioritization, no triage, no backup plan. Interviewers want to see you think like a project manager under pressure, not just work harder.",
        },
      },
      {
        text: "How do you handle mistakes when operating independently?",
        guidance: {
          strong:
            "\"I own it immediately. If I damage something, I tell the principal right away and present a solution — whether that's getting it repaired, replaced, or adjusted. I also document what happened so I learn from it. In one home, I accidentally shrank a cashmere sweater. I told the family that day, researched the best replacement, and adjusted my laundry system to prevent it happening again.\"",
          avoid:
            "\"I try not to make mistakes.\" Everyone makes mistakes. This answer dodges the question and suggests you might hide problems rather than address them.",
        },
      },
      {
        text: "Give me a time your initiative didn't land well. What did you learn?",
      },
      {
        text: "You notice the laundry system is damaging delicate garments. What do you do?",
      },
      {
        text: "The fridge is disorganized and you find expired items. Walk me through your response.",
      },
    ],
  },
  {
    id: "end-to-end",
    letter: "F",
    title: "End-to-End Ownership",
    scorecard: "House Management Depth",
    description:
      "\"End-to-end\" means you own the entire process — not just one step. These questions test whether you understand that dinner ownership means meal planning through leftovers, not just cooking.",
    questions: [
      {
        text: "What does end-to-end dinner ownership mean to you?",
        guidance: {
          strong:
            "\"It means I own the whole chain: meal planning for the week based on the family's preferences and dietary needs, creating the grocery list, shopping or coordinating delivery, proper produce storage, prep, cooking, plating, serving, cleanup, and handling leftovers — labeling, storing, or repurposing them. It also means tracking what the family liked and adjusting the rotation.\"",
          avoid:
            "\"I cook dinner for the family.\" This only covers one step of a multi-step process. It signals you see cooking as a task, not a system you own.",
        },
      },
      {
        text: "Have you maintained a home where the principals were away for extended periods?",
        guidance: {
          strong:
            "\"Yes — one family traveled 3-4 months a year. When they were away, I maintained the home at full standard: weekly resets, mail and package management, vendor oversight, plant care, and security checks. I'd send a weekly photo update and flag anything that needed their attention. When they returned, the home was move-in ready within hours.\"",
          avoid:
            "\"I just kept things clean while they were gone.\" This misses the scope of what's expected — security, vendor management, communication, and maintaining standards as if they were home.",
        },
      },
      {
        text: "What does travel prep look like in your experience?",
      },
      {
        text: "Have you managed food allergies before?",
      },
    ],
  },
  {
    id: "logistics",
    letter: "G",
    title: "Logistics & Fit",
    scorecard: "Logistics Readiness",
    description:
      "These practical questions come up in every screening call. They're straightforward, but your answers signal how serious and prepared you are.",
    questions: [
      {
        text: "Are you comfortable working independently without daily instruction?",
        guidance: {
          strong:
            "\"Absolutely — that's how I work best. In my last role, I checked in with the principal once a week via a brief text update. Day-to-day, I managed my own schedule and priorities. I'm self-directed and prefer to bring solutions, not questions.\"",
          avoid:
            "\"I think so, but I'd want someone to show me what to do first.\" This signals dependency. Families hiring a house manager expect someone who can run the home, not someone who needs managing.",
        },
      },
      {
        text: "How much is your minimum hourly rate expectation?",
        guidance: {
          strong:
            "\"Based on my experience and the market in [city], I'm looking for $[X]-$[Y] per hour. I'm open to discussing based on the full scope of the role and any benefits included.\" Know your market rate before the interview — Step 3 of this checklist helps with that.",
          avoid:
            "\"I don't know, what do you pay?\" or quoting a rate wildly outside the market range. Both signal that you haven't done your research. Use the salary data from your Market Intelligence step.",
        },
      },
      {
        text: "Are you confident handling detailed laundry and garment care?",
      },
      {
        text: "Are you comfortable being the sole point of contact for vendors?",
      },
      {
        text: "Are you looking for a long-term relationship with the family?",
      },
    ],
  },
];
