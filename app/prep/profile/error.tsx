'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function ProfileError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load your profile"
      message="We couldn't load your profile data. Your changes are safe — please try again."
      onRetry={reset}
    />
  )
}
