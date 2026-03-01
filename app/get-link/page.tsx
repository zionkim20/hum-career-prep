'use client'

import { useState, FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function GetLinkPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [devLink, setDevLink] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')
    setDevLink(null)

    try {
      const res = await fetch('/api/auth/send-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setErrorMessage(data.error || 'Something went wrong. Please try again.')
        return
      }

      setStatus('success')
      if (data._dev_link) {
        setDevLink(data._dev_link)
      }
    } catch {
      setStatus('error')
      setErrorMessage('Unable to connect. Please check your connection and try again.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* HUM Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-9 h-9 rounded-full bg-forest flex items-center justify-center">
            <span className="text-white text-sm font-semibold tracking-wide">H</span>
          </div>
          <span className="font-display text-hum-charcoal text-xl">HUM</span>
        </div>

        {/* Card */}
        <div className="bg-hum-white border border-hum-sand/80 rounded-2xl px-8 py-10 shadow-hum-md">
          <h1 className="font-display text-2xl text-forest text-center mb-2">
            Access your Career Prep
          </h1>
          <p className="text-sm text-hum-gray text-center mb-8">
            Enter your email and we&apos;ll send you your personalized link.
          </p>

          {status === 'success' ? (
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm font-medium text-hum-charcoal mb-1">
                Your link has been sent to your email
              </p>
              <p className="text-xs text-hum-gray">
                Check your inbox for your personalized Career Prep link.
              </p>

              {/* MVP: Show link directly */}
              {devLink && (
                <div className="mt-6 p-4 bg-terra-light border border-terra-clay/20 rounded-xl">
                  <p className="text-[11px] font-medium text-terra-clay uppercase tracking-wider mb-2">
                    Dev Mode — Your Link
                  </p>
                  <a
                    href={devLink}
                    className="text-sm text-terra-clay hover:text-terra-hover underline break-all"
                  >
                    {devLink}
                  </a>
                </div>
              )}

              <button
                onClick={() => {
                  setStatus('idle')
                  setEmail('')
                  setDevLink(null)
                }}
                className="mt-6 text-sm text-hum-gray hover:text-hum-charcoal transition-colors"
              >
                Try a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="email" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 text-sm text-hum-charcoal bg-hum-cream border border-hum-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay placeholder:text-hum-gray/50 transition-colors"
              />

              {status === 'error' && (
                <p className="mt-2 text-sm text-red-600">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full mt-5 bg-terra-clay hover:bg-terra-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm py-3.5 rounded-full transition-colors shadow-hum-md"
              >
                {status === 'loading' ? 'Sending...' : 'Send me my link'}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-hum-gray mt-6">
          Don&apos;t have an account?{' '}
          <a href="https://hum.house" className="text-terra-clay hover:text-terra-hover transition-colors">
            Learn about HUM
          </a>
        </p>
      </div>
    </div>
  )
}
