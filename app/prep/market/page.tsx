'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { CareerjetJob } from '@/app/api/market-data/route'

// HUM benchmark salary data (fallback when Careerjet doesn't return salary info)
const HUM_BENCHMARKS: Record<string, { min: number; max: number }> = {
  'new york': { min: 30, max: 65 },
  'los angeles': { min: 28, max: 60 },
  'miami': { min: 25, max: 55 },
  'chicago': { min: 25, max: 50 },
  'san francisco': { min: 32, max: 70 },
  'houston': { min: 22, max: 45 },
  'dallas': { min: 22, max: 45 },
  'atlanta': { min: 22, max: 48 },
  'phoenix': { min: 20, max: 42 },
  default: { min: 22, max: 50 },
}

// Top 10 markets from PRD (Careerjet data, Feb 2026)
const TOP_MARKETS = [
  { rank: 1, city: 'New York', state: 'NY', roles: 1478 },
  { rank: 2, city: 'Chicago', state: 'IL', roles: 281 },
  { rank: 3, city: 'Los Angeles', state: 'CA', roles: 263 },
  { rank: 4, city: 'Houston', state: 'TX', roles: 227 },
  { rank: 5, city: 'San Francisco', state: 'CA', roles: 200 },
  { rank: 6, city: 'Atlanta', state: 'GA', roles: 182 },
  { rank: 7, city: 'Dallas', state: 'TX', roles: 174 },
  { rank: 8, city: 'Miami', state: 'FL', roles: 140 },
  { rank: 9, city: 'Phoenix', state: 'AZ', roles: 136 },
  { rank: 10, city: 'Denver', state: 'CO', roles: 118 },
]

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
]

interface MarketData {
  hits: number
  city: string
  jobs: CareerjetJob[]
  salary_min: number | null
  salary_max: number | null
}

function getBenchmarkSalary(city: string): { min: number; max: number } {
  const key = city.toLowerCase().trim()
  for (const [benchCity, range] of Object.entries(HUM_BENCHMARKS)) {
    if (benchCity !== 'default' && key.includes(benchCity)) return range
  }
  return HUM_BENCHMARKS.default
}

function formatSalary(amount: number): string {
  return `$${Math.round(amount)}`
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    const now = new Date()
    const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
    if (diff === 0) return 'Today'
    if (diff === 1) return '1 day ago'
    if (diff < 7) return `${diff} days ago`
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  } catch {
    return dateStr
  }
}

export default function MarketPage() {
  const searchParams = useSearchParams()
  // Determine which step we're completing: step 3 (skills/market) or step 7 (know your worth)
  const activeStep = searchParams.get('step') === '7' ? 7 : 3

  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [editCity, setEditCity] = useState('')
  const [editState, setEditState] = useState('')
  const [marketData, setMarketData] = useState<MarketData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [saving, setSaving] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [stepCompleted, setStepCompleted] = useState(false)
  const [confirmingMarket, setConfirmingMarket] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load candidate's current location on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch('/api/market-update', { method: 'GET' }).catch(() => null)
        // If we can't fetch profile, just start with empty state
        if (!res || !res.ok) {
          setLoading(false)
          setIsEditing(true)
          return
        }
        const data = await res.json()
        if (data.location_city) {
          setCity(data.location_city)
          setState(data.location_state || '')
          setEditCity(data.location_city)
          setEditState(data.location_state || '')
        } else {
          setIsEditing(true)
        }
        // Check if the relevant step was already completed
        const stepKey = `step_${activeStep}`
        if (data.checklist_progress?.[stepKey] === 'completed') {
          setStepCompleted(true)
        }
      } catch {
        setIsEditing(true)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStep])

  // Fetch market data whenever city changes
  const fetchMarketData = useCallback(async (searchCity: string, searchState: string) => {
    if (!searchCity) return

    setSearching(true)
    setError(null)
    try {
      const location = searchState ? `${searchCity}, ${searchState}` : searchCity
      const res = await fetch(`/api/market-data?city=${encodeURIComponent(location)}`)
      if (!res.ok) throw new Error('Failed to fetch market data')
      const data: MarketData = await res.json()
      setMarketData(data)
    } catch {
      setError('Could not load market data. Please try again.')
    } finally {
      setSearching(false)
    }
  }, [])

  useEffect(() => {
    if (city) {
      fetchMarketData(city, state)
    }
  }, [city, state, fetchMarketData])

  const handleSaveMarket = async () => {
    if (!editCity.trim()) {
      setError('Please enter a city.')
      return
    }

    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/market-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location_city: editCity.trim(),
          location_state: editState.trim() || null,
        }),
      })
      if (!res.ok) throw new Error('Failed to save')

      setCity(editCity.trim())
      setState(editState.trim())
      setIsEditing(false)
    } catch {
      setError('Could not save your market. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleConfirmMarket = async () => {
    setConfirmingMarket(true)
    try {
      const res = await fetch('/api/checklist/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: activeStep }),
      })
      if (res.ok) {
        setStepCompleted(true)
      }
    } catch {
      // Non-critical — don't block the UX
    } finally {
      setConfirmingMarket(false)
    }
  }

  // Determine salary display
  const salaryDisplay = (() => {
    if (marketData?.salary_min && marketData?.salary_max) {
      return {
        min: formatSalary(marketData.salary_min),
        max: formatSalary(marketData.salary_max),
        source: 'Careerjet postings',
      }
    }
    const benchmark = getBenchmarkSalary(city)
    return {
      min: formatSalary(benchmark.min),
      max: formatSalary(benchmark.max),
      source: 'HUM placement data',
    }
  })()

  if (loading) {
    return (
      <div className="min-h-screen bg-hum-bg flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-terra-clay/30 border-t-terra-clay rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-hum-bg">
      {/* Header */}
      <div className="bg-hum-white border-b border-hum-sand/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <a
            href="/prep"
            className="inline-flex items-center text-sm text-hum-gray hover:text-terra-clay transition-colors"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to checklist
          </a>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Title */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold ${stepCompleted ? 'bg-success' : 'bg-terra-clay'}`}>
              {stepCompleted ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                String(activeStep)
              )}
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl text-forest">
                {activeStep === 7 ? 'Know Your Worth' : 'Know Your Market'}
              </h1>
            </div>
          </div>
          <p className="text-hum-body leading-relaxed ml-[52px]">
            Understand demand, salary ranges, and competition in your target market.
            Knowledge is leverage in salary negotiations.
          </p>
        </div>

        {/* Target Market Input */}
        {isEditing ? (
          <Card className="border border-terra-clay/20 mb-8">
            <h2 className="font-display text-xl text-forest mb-1">
              {city ? 'Update Your Target Market' : 'Set Your Target Market'}
            </h2>
            <p className="text-sm text-hum-gray mb-5">
              Enter the city where you want to work as a house manager.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_120px] gap-4 mb-5">
              <div>
                <label htmlFor="market-city" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  City <span className="text-terra-clay">*</span>
                </label>
                <input
                  id="market-city"
                  type="text"
                  value={editCity}
                  onChange={e => setEditCity(e.target.value)}
                  placeholder="e.g., Miami"
                  className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal placeholder:text-hum-gray/50 focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                />
              </div>
              <div>
                <label htmlFor="market-state" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                  State
                </label>
                <select
                  id="market-state"
                  value={editState}
                  onChange={e => setEditState(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                >
                  <option value="">--</option>
                  {US_STATES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 mb-4">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <Button onClick={handleSaveMarket} disabled={saving || !editCity.trim()}>
                {saving ? 'Saving...' : 'Search Market'}
              </Button>
              {city && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setEditCity(city)
                    setEditState(state)
                    setIsEditing(false)
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </Card>
        ) : (
          /* Current market display with edit button */
          <div className="flex items-center justify-between mb-8 p-4 rounded-xl bg-hum-white border border-hum-sand/60 shadow-hum-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-terra-light flex items-center justify-center">
                <svg className="w-4 h-4 text-terra-clay" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-hum-gray">Your target market</p>
                <p className="font-semibold text-hum-charcoal">
                  {city}{state ? `, ${state}` : ''}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setEditCity(city)
                setEditState(state)
                setIsEditing(true)
              }}
              className="text-sm text-terra-clay hover:text-terra-hover font-medium transition-colors"
            >
              Change
            </button>
          </div>
        )}

        {/* Market Data Section */}
        {city && !isEditing && (
          <>
            {searching ? (
              <div className="flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-terra-clay/30 border-t-terra-clay rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-hum-gray">Analyzing the {city} market...</p>
                </div>
              </div>
            ) : marketData ? (
              <div className="space-y-6">
                {/* Hero Stat Card — Open Roles */}
                <Card className="border border-success/20 bg-gradient-to-br from-hum-white to-sage-mist/30">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-success/10 flex items-center justify-center flex-shrink-0">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-success" />
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-sage-dark uppercase tracking-wide mb-1">
                        Live Market Data
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl text-forest mb-1">
                        {marketData.hits.toLocaleString()} open house manager roles
                      </h2>
                      <p className="text-hum-body">
                        in {city}{state ? `, ${state}` : ''} right now
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Salary Range Card */}
                <Card className="border border-warning/20">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-warning/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-sage-dark uppercase tracking-wide mb-1">
                        Salary Range
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl text-forest mb-1">
                        House managers in {city} earn {salaryDisplay.min}–{salaryDisplay.max}/hr
                      </h2>
                      <p className="text-sm text-hum-gray">
                        Based on {salaryDisplay.source}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Recent Job Postings */}
                {marketData.jobs.length > 0 && (
                  <div>
                    <h2 className="font-display text-xl text-forest mb-4">
                      Recent Postings in Your Area
                    </h2>
                    <div className="space-y-3">
                      {marketData.jobs.map((job, i) => (
                        <a
                          key={i}
                          href={job.url || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <Card className="border border-hum-sand/40 hover:border-terra-clay/30 hover:shadow-hum-lg transition-all duration-200 cursor-pointer">
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-hum-charcoal mb-1 truncate">
                                  {job.title}
                                </h3>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-hum-gray">
                                  {job.company && (
                                    <span className="flex items-center gap-1">
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                      </svg>
                                      {job.company}
                                    </span>
                                  )}
                                  {job.locations && (
                                    <span className="flex items-center gap-1">
                                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                      </svg>
                                      {job.locations}
                                    </span>
                                  )}
                                  {job.date && (
                                    <span>{formatDate(job.date)}</span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0">
                                {job.salary && (
                                  <Badge variant="success">{job.salary}</Badge>
                                )}
                                <svg className="w-4 h-4 text-hum-gray/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </div>
                            </div>
                          </Card>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* National Context */}
                <div className="mt-10">
                  <Card className="border border-forest/10 bg-gradient-to-br from-hum-white to-hum-cream/50">
                    <div className="mb-6">
                      <p className="text-sm font-medium text-sage-dark uppercase tracking-wide mb-1">
                        National Context
                      </p>
                      <h2 className="font-display text-2xl text-forest mb-2">
                        22,000+ house manager roles open nationally
                      </h2>
                      <p className="text-hum-body text-sm leading-relaxed">
                        House management is one of the fastest-growing domestic staffing categories.
                        Demand continues to grow as high-net-worth households increasingly seek
                        professional property and lifestyle management.
                      </p>
                    </div>

                    <h3 className="font-semibold text-sm text-hum-charcoal uppercase tracking-wide mb-3">
                      Top 10 Markets
                    </h3>
                    <div className="overflow-x-auto -mx-6 px-6">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-hum-sand/60">
                            <th className="text-left py-2.5 pr-4 font-semibold text-hum-charcoal">#</th>
                            <th className="text-left py-2.5 pr-4 font-semibold text-hum-charcoal">Market</th>
                            <th className="text-right py-2.5 font-semibold text-hum-charcoal">Open Roles</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TOP_MARKETS.map((market) => {
                            const isCurrentMarket = city.toLowerCase().includes(market.city.toLowerCase())
                            return (
                              <tr
                                key={market.rank}
                                className={`border-b border-hum-sand/30 ${isCurrentMarket ? 'bg-terra-light' : ''}`}
                              >
                                <td className="py-2.5 pr-4 text-hum-gray">{market.rank}</td>
                                <td className="py-2.5 pr-4">
                                  <span className={isCurrentMarket ? 'font-semibold text-terra-clay' : 'text-hum-body'}>
                                    {market.city}, {market.state}
                                  </span>
                                  {isCurrentMarket && (
                                    <Badge variant="terra" className="ml-2">Your Market</Badge>
                                  )}
                                </td>
                                <td className="py-2.5 text-right font-medium text-hum-charcoal">
                                  {market.roles.toLocaleString()}
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                        <tfoot>
                          <tr className="border-t-2 border-hum-sand">
                            <td className="py-2.5 pr-4" />
                            <td className="py-2.5 pr-4 font-semibold text-forest">National Total</td>
                            <td className="py-2.5 text-right font-bold text-forest">22,160</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </Card>
                </div>

                {/* Competitive Positioning Tip */}
                <div className="p-5 rounded-2xl bg-sage-mist border border-sage-light/60">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-sage-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-forest mb-1">Tip from Diana</h3>
                      <p className="text-sm text-hum-body leading-relaxed">
                        Only a small percentage of house manager candidates have a professional profile.
                        By completing your HUM Career Prep, you&apos;re already ahead of the curve.
                        Use this salary data when families ask about your rate expectations —
                        it shows you&apos;ve done your research.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Confirm Market / Complete Step */}
                {!stepCompleted ? (
                  <div className="text-center pt-4">
                    <Button
                      size="lg"
                      onClick={handleConfirmMarket}
                      disabled={confirmingMarket}
                    >
                      {confirmingMarket
                        ? 'Confirming...'
                        : activeStep === 7
                          ? 'I\'ve reviewed salary data — mark complete'
                          : 'I\'ve reviewed my market — mark complete'}
                    </Button>
                    <p className="text-xs text-hum-gray mt-2">
                      This will mark Step {activeStep} as complete on your checklist.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-green-50 border border-green-200">
                    <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-sm font-medium text-success">
                      {activeStep === 7 ? 'Step complete! You know your worth.' : 'Step complete! You know your market.'}
                    </p>
                  </div>
                )}
              </div>
            ) : error ? (
              <div className="flex items-start gap-2 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
