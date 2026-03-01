'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function MarketError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load market data"
      message="We couldn't fetch the latest market information. This may be a temporary issue — please try again."
      onRetry={reset}
    />
  )
}
