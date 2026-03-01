'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function InterviewPrepError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load interview prep"
      message="We're having trouble loading the interview questions. Please try again."
      onRetry={reset}
    />
  )
}
