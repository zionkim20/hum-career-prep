'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function UnderstandRoleError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load the role guide"
      message="We're having trouble loading this page. Please try again."
      onRetry={reset}
    />
  )
}
