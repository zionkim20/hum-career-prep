import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase'
import { updateStepProgress } from '@/lib/checklist'
import type { ReferenceFormData } from '@/lib/types'

const TOKEN_COOKIE = 'hum_token'
const MAX_REFERENCES = 5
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

export async function GET() {
  const candidateId = await getCandidateId()
  if (!candidateId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()
  const { data, error } = await supabase
    .from('career_prep_references')
    .select('*')
    .eq('candidate_id', candidateId)
    .order('created_at', { ascending: true })

  if (error) {
    return NextResponse.json({ error: 'Failed to fetch references' }, { status: 500 })
  }

  return NextResponse.json({ references: data })
}

export async function POST(request: NextRequest) {
  const candidateId = await getCandidateId()
  if (!candidateId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()

  // Check existing count
  const { count } = await supabase
    .from('career_prep_references')
    .select('*', { count: 'exact', head: true })
    .eq('candidate_id', candidateId)

  if ((count ?? 0) >= MAX_REFERENCES) {
    return NextResponse.json(
      { error: `Maximum of ${MAX_REFERENCES} references allowed` },
      { status: 400 }
    )
  }

  const body: ReferenceFormData = await request.json()

  if (!body.name?.trim()) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('career_prep_references')
    .insert({
      candidate_id: candidateId,
      name: body.name.trim(),
      relationship: body.relationship?.trim() || null,
      email: body.email?.trim() || null,
      phone: body.phone?.trim() || null,
      status: 'pending',
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: 'Failed to add reference' }, { status: 500 })
  }

  // Check if step 5 should be marked complete (2+ references)
  const newCount = (count ?? 0) + 1
  if (newCount >= STEP_COMPLETE_THRESHOLD) {
    await updateStepProgress(candidateId, 5, 'completed')
  } else {
    await updateStepProgress(candidateId, 5, 'in_progress')
  }

  return NextResponse.json({ reference: data }, { status: 201 })
}
