import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase'
import { updateStepProgress } from '@/lib/checklist'

const TOKEN_COOKIE = 'hum_token'
const STEP_COMPLETE_THRESHOLD = 2

async function getCandidateId(): Promise<string | null> {
  const token = cookies().get(TOKEN_COOKIE)?.value
  if (!token) return null

  const supabase = createClient()
  const { data } = await supabase
    .from('career_prep_candidates')
    .select('id')
    .eq('access_token', token)
    .single()

  return data?.id ?? null
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const candidateId = await getCandidateId()
  if (!candidateId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()

  // Verify the reference belongs to this candidate
  const { data: existing } = await supabase
    .from('career_prep_references')
    .select('id')
    .eq('id', params.id)
    .eq('candidate_id', candidateId)
    .single()

  if (!existing) {
    return NextResponse.json({ error: 'Reference not found' }, { status: 404 })
  }

  const { error } = await supabase
    .from('career_prep_references')
    .delete()
    .eq('id', params.id)
    .eq('candidate_id', candidateId)

  if (error) {
    return NextResponse.json({ error: 'Failed to delete reference' }, { status: 500 })
  }

  // Re-check count for step progress
  const { count } = await supabase
    .from('career_prep_references')
    .select('*', { count: 'exact', head: true })
    .eq('candidate_id', candidateId)

  const remaining = count ?? 0
  if (remaining >= STEP_COMPLETE_THRESHOLD) {
    await updateStepProgress(candidateId, 5, 'completed')
  } else if (remaining > 0) {
    await updateStepProgress(candidateId, 5, 'in_progress')
  } else {
    await updateStepProgress(candidateId, 5, 'not_started')
  }

  return NextResponse.json({ success: true })
}
