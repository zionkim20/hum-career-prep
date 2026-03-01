'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Something went wrong"
      message="We hit an unexpected error. Please try again."
      onRetry={reset}
    />
  )
}
