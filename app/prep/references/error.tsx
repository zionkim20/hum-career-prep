'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function ReferencesError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load your references"
      message="We couldn't load your reference data. Your saved references are safe — please try again."
      onRetry={reset}
    />
  )
}
