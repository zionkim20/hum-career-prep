'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function PrepError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load your career prep"
      message="We're having trouble loading your checklist. This could be a temporary connection issue — please try again."
      onRetry={reset}
    />
  )
}
