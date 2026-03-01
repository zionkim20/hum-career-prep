import { NextRequest, NextResponse } from 'next/server'
import { getCandidate } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token } = body

    if (!token || typeof token !== 'string') {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 400 }
      )
    }

    const candidate = await getCandidate(token)

    if (!candidate) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    // Only return safe fields — never expose access_token, ava_score, or internal data
    const { access_token, ava_score, self_assessment_scores, endorsement_readiness, ...safeCandidate } = candidate
    return NextResponse.json({ candidate: safeCandidate })
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
