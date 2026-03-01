'use client'

import { useState, useEffect, useCallback } from 'react'
import type { ChecklistProgress, StepNumber, StepStatus } from '@/types/database'

interface ChecklistState {
  progress: ChecklistProgress
  percentage: number
  completedCount: number
  stepStates: Record<StepNumber, 'completed' | 'active' | 'upcoming'>
  loading: boolean
  error: string | null
}

/**
 * Client-side hook for reading and updating checklist progress.
 * Calls the /api/checklist endpoint.
 */
export function useChecklistProgress(candidateId: string | null) {
  const [state, setState] = useState<ChecklistState>({
    progress: {},
    percentage: 0,
    completedCount: 0,
    stepStates: {
      1: 'active',
      2: 'upcoming',
      3: 'upcoming',
      4: 'upcoming',
      5: 'upcoming',
      6: 'upcoming',
      7: 'upcoming',
      8: 'upcoming',
    },
    loading: true,
    error: null,
  })

  const fetchProgress = useCallback(async () => {
    if (!candidateId) return
    setState((prev) => ({ ...prev, loading: true, error: null }))

    try {
      const res = await fetch(`/api/checklist?candidateId=${encodeURIComponent(candidateId)}`)
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to fetch progress')
      }
      const data = await res.json()
      setState({
        progress: data.progress,
        percentage: data.percentage,
        completedCount: data.completedCount,
        stepStates: data.stepStates,
        loading: false,
        error: null,
      })
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }))
    }
  }, [candidateId])

  useEffect(() => {
    fetchProgress()
  }, [fetchProgress])

  const updateStep = useCallback(
    async (stepNumber: StepNumber, status: StepStatus) => {
      if (!candidateId) return

      try {
        const res = await fetch('/api/checklist', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ candidateId, stepNumber, status }),
        })
        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || 'Failed to update progress')
        }
        const data = await res.json()
        setState({
          progress: data.progress,
          percentage: data.percentage,
          completedCount: data.completedCount,
          stepStates: data.stepStates,
          loading: false,
          error: null,
        })
      } catch (err) {
        setState((prev) => ({
          ...prev,
          error: err instanceof Error ? err.message : 'Unknown error',
        }))
      }
    },
    [candidateId]
  )

  return {
    ...state,
    updateStep,
    refetch: fetchProgress,
  }
}
