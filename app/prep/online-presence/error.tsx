'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function OnlinePresenceError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load the checklist"
      message="We're having trouble loading your online presence checklist. Please try again."
      onRetry={reset}
    />
  )
}
