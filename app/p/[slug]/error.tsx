'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function PublicProfileError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load this profile"
      message="We're having trouble loading this profile. It may be a temporary issue — please try again."
      onRetry={reset}
    />
  )
}
