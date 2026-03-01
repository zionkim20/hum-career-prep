import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase'

const TOKEN_COOKIE = 'hum_token'

export async function GET() {
  const token = cookies().get(TOKEN_COOKIE)?.value
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()

  const { data: candidate } = await supabase
    .from('career_prep_candidates')
    .select('location_city, location_state, checklist_progress')
    .eq('access_token', token)
    .single()

  if (!candidate) {
    return NextResponse.json({ error: 'Candidate not found' }, { status: 404 })
  }

  return NextResponse.json({
    location_city: candidate.location_city,
    location_state: candidate.location_state,
    checklist_progress: candidate.checklist_progress,
  })
}

export async function POST(request: NextRequest) {
  const token = cookies().get(TOKEN_COOKIE)?.value
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createClient()

  const { data: candidate } = await supabase
    .from('career_prep_candidates')
    .select('id')
    .eq('access_token', token)
    .single()

  if (!candidate) {
    return NextResponse.json({ error: 'Candidate not found' }, { status: 404 })
  }

  const body = await request.json()
  const { location_city, location_state } = body

  if (!location_city || typeof location_city !== 'string') {
    return NextResponse.json({ error: 'City is required' }, { status: 400 })
  }

  const { error } = await supabase
    .from('career_prep_candidates')
    .update({
      location_city: location_city.trim(),
      location_state: location_state?.trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', candidate.id)

  if (error) {
    return NextResponse.json({ error: 'Failed to update market' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
