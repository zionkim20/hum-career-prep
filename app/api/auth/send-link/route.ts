import { NextRequest, NextResponse } from 'next/server'
import { getCandidateByEmail, buildAccessUrl } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    const candidate = await getCandidateByEmail(email)

    if (!candidate) {
      // Return a generic success message even if not found (prevents email enumeration)
      return NextResponse.json({
        message: 'If an account exists with this email, a link has been sent.',
      })
    }

    const accessUrl = buildAccessUrl(candidate.access_token)

    // Phase 2: Send actual email here
    // For MVP, return the link directly
    return NextResponse.json({
      message: 'If an account exists with this email, a link has been sent.',
      // MVP only: include link for display (remove when email sending is implemented)
      _dev_link: accessUrl,
    })
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
