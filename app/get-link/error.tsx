'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function GetLinkError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to look up your link"
      message="We're having trouble connecting. Please check your internet connection and try again."
      onRetry={reset}
    />
  )
}
