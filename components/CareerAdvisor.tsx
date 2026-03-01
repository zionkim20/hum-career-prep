'use client';

import Image from 'next/image';

const STEP_TIPS: Record<number, string> = {
  1: "Your profile is the first thing families see. A strong headline and clear photo make all the difference — let's make yours stand out.",
  2: "Understanding what a house manager actually does day-to-day will help you speak the language families expect. This is where most candidates get filtered out.",
  3: "You already have the skills — you just haven't framed them in house manager language yet. This step is your biggest unlock.",
  4: "Having references ready before you're asked puts you ahead of 90% of candidates. Families notice preparation.",
  5: "These are the real questions families and recruiters ask. Practicing them out loud — even once — makes a huge difference in confidence.",
  6: "87% of families Google candidates before the first interview. Let's make sure what they find works in your favor.",
  7: "Knowing what families actually pay — and what they value most — helps you negotiate with confidence, not guesswork.",
  8: "A driver's license and clear background check are non-negotiable. The rest? They set you apart from the pack.",
};

// Progress-aware messages that vary based on how far along the candidate is
function getProgressMessage(completedCount: number, firstName: string): string {
  if (completedCount === 0) {
    return `Welcome, ${firstName}! I'm here to guide you through every step. Each one is designed to make you stand out to the families who are hiring right now.`;
  }
  if (completedCount <= 3) {
    return `Great start, ${firstName}! You're building a strong foundation. Keep this momentum going — every step you complete puts you ahead of other candidates.`;
  }
  if (completedCount <= 6) {
    return `You're on a roll, ${firstName}! More than halfway there. The families I work with consistently choose candidates who've done this kind of preparation.`;
  }
  if (completedCount <= 7) {
    return `Almost there, ${firstName}! Just a couple more steps and you'll be fully prepped. You're already more prepared than most candidates I see.`;
  }
  return `${firstName}, you did it! Your prep is complete. You're ready for endorsement — I'll be keeping an eye out for the right family match for you.`;
}

interface CareerAdvisorProps {
  currentStep?: number;
  completedCount?: number;
  firstName?: string;
}

export default function CareerAdvisor({ currentStep, completedCount = 0, firstName = '' }: CareerAdvisorProps) {
  const tip = currentStep ? STEP_TIPS[currentStep] ?? getProgressMessage(completedCount, firstName) : getProgressMessage(completedCount, firstName);

  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden border-2 border-terra-clay/20 shadow-hum-sm">
        <Image
          src="/diana.jpeg"
          alt="Diana"
          width={40}
          height={40}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="min-w-0">
        <div className="mb-2">
          <p className="text-sm text-hum-charcoal font-semibold leading-tight">
            Diana
          </p>
          <p className="text-[11px] text-hum-gray">Your HUM career advisor</p>
        </div>
        <div className="ava-message bg-terra-clay/[0.06] border border-terra-clay/[0.12] rounded-xl px-6 py-5">
          <p className="text-[15px] text-hum-charcoal leading-[1.7] italic">
            &ldquo;{tip}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
