'use client'

import { useState, useCallback, useRef } from 'react'
import type { StepNumber } from '@/types/database'

interface UseStepCompletionOptions {
  candidateId: string | null
  stepNumber: StepNumber
  /** Called after the step is successfully marked as completed */
  onCompleted?: () => void
}

/**
 * Hook for step pages to mark themselves as completed.
 * Call `markCompleted()` when the step's completion condition is met.
 * Call `markInProgress()` when the user begins working on the step.
 */
export function useStepCompletion({
  candidateId,
  stepNumber,
  onCompleted,
}: UseStepCompletionOptions) {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const hasMarkedInProgress = useRef(false)

  const updateStatus = useCallback(
    async (status: 'in_progress' | 'completed') => {
      if (!candidateId) return
      setIsUpdating(true)
      setError(null)

      try {
        const res = await fetch('/api/checklist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ step: stepNumber, status }),
        })

        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || 'Failed to update step')
        }

        if (status === 'completed') {
          setIsCompleted(true)
          onCompleted?.()
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setIsUpdating(false)
      }
    },
    [candidateId, stepNumber, onCompleted]
  )

  const markInProgress = useCallback(async () => {
    if (hasMarkedInProgress.current) return
    hasMarkedInProgress.current = true
    await updateStatus('in_progress')
  }, [updateStatus])

  const markCompleted = useCallback(async () => {
    await updateStatus('completed')
  }, [updateStatus])

  return {
    markInProgress,
    markCompleted,
    isUpdating,
    isCompleted,
    error,
  }
}
