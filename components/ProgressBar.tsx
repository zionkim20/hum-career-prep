'use client'

import { TOTAL_STEPS } from '@/types/database'

interface ProgressBarProps {
  percentage: number
  completedCount: number
}

export function ProgressBar({ percentage, completedCount }: ProgressBarProps) {
  // Gradient shifts from terra-clay toward success green as completion increases
  const gradientFrom = percentage >= 100 ? '#5A8A6A' : '#A67C64'
  const gradientTo = percentage >= 100 ? '#4A7A5A' : percentage >= 50 ? '#7A8A6A' : '#956E58'

  // Glow intensifies with progress
  const glowOpacity = Math.min(0.1 + (percentage / 100) * 0.3, 0.4)
  const glowColor = percentage >= 100
    ? `rgba(90, 138, 106, ${glowOpacity})`
    : `rgba(166, 124, 100, ${glowOpacity})`

  return (
    <div className="mt-6 animate-entrance delay-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-terra-clay">
            {completedCount} of {TOTAL_STEPS} complete
          </span>
          <span className="text-xs text-hum-gray font-medium">
            {percentage}%
          </span>
        </div>
      </div>
      <div className="h-2.5 bg-hum-sand/60 rounded-full overflow-hidden">
        <div
          className="progress-glow h-full rounded-full relative"
          style={{
            width: `${percentage}%`,
            background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
            boxShadow: percentage > 0 ? `0 0 12px ${glowColor}, 0 0 4px ${glowColor}` : 'none',
          }}
        />
      </div>
    </div>
  )
}
