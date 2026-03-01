'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function CertificationsError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load certifications"
      message="We couldn't load your certification data. Your saved progress is safe — please try again."
      onRetry={reset}
    />
  )
}
