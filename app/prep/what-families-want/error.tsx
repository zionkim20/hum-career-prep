'use client'

import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function WhatFamiliesWantError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <ErrorDisplay
      title="Unable to load insights"
      message="We're having trouble loading this page. Please try again."
      onRetry={reset}
    />
  )
}
