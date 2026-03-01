'use client'

import type { StepNumber } from '@/types/database'
import { STEP_DETAILS } from '@/types/database'

interface ChecklistItemProps {
  stepNumber: StepNumber
  state: 'completed' | 'active' | 'upcoming'
  animationDelay: string
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg className="w-4 h-4 text-hum-sand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export function ChecklistItem({ stepNumber, state, animationDelay }: ChecklistItemProps) {
  const details = STEP_DETAILS[stepNumber]

  const circleClasses = {
    completed: 'step-circle-completed',
    active: 'step-circle-active',
    upcoming: 'border-hum-sand',
  }

  const borderClasses = {
    completed: 'border-hum-sand/80',
    active: 'border-2 border-terra-clay/40',
    upcoming: 'border-hum-sand/80',
  }

  const shadowClasses = {
    completed: 'shadow-hum-sm hover:shadow-hum-md',
    active: 'shadow-hum-lg',
    upcoming: 'shadow-hum-sm hover:shadow-hum-md',
  }

  return (
    <div
      className={`checklist-item animate-entrance ${animationDelay}`}
    >
      <div
        className={`bg-hum-white ${borderClasses[state]} rounded-xl px-6 py-5 ${shadowClasses[state]} transition-shadow`}
      >
        <div className="flex items-start gap-4">
          {/* Step circle */}
          <div
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${circleClasses[state]}`}
          >
            {state === 'completed' ? (
              <CheckIcon />
            ) : (
              <span
                className={`text-sm font-semibold ${
                  state === 'active' ? 'text-white' : 'text-hum-gray'
                }`}
              >
                {stepNumber}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-hum-charcoal">{details.title}</h3>
              <div className="flex items-center gap-2">
                {state === 'completed' && (
                  <span className="text-xs font-medium text-success bg-success/10 px-2.5 py-1 rounded-full">
                    Complete
                  </span>
                )}
                {state === 'active' && (
                  <span className="text-xs font-medium text-terra-clay bg-terra-light px-2.5 py-1 rounded-full">
                    In Progress
                  </span>
                )}
                <ChevronIcon />
              </div>
            </div>
            <p className="text-sm text-hum-gray mt-1">{details.description}</p>
            {/* Time estimates shown on checklist page instead */}
          </div>
        </div>

        {/* CTA for active step */}
        {state === 'active' && (
          <div className="mt-4 ml-12">
            <a
              href={`/prep/steps/${stepNumber}`}
              className="inline-block w-full text-center bg-terra-clay hover:bg-terra-hover text-hum-white font-semibold text-sm py-3.5 rounded-full transition-colors shadow-hum-md"
            >
              Continue
            </a>
          </div>
        )}

        {/* Link for upcoming steps */}
        {state === 'upcoming' && (
          <div className="mt-4 ml-12">
            <a
              href={`/prep/steps/${stepNumber}`}
              className="inline-block w-full text-center bg-hum-charcoal hover:bg-hum-charcoal/90 text-hum-white font-medium text-sm py-3 rounded-full transition-colors"
            >
              Start Step {stepNumber}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
