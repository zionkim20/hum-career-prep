'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Reference, ReferenceFormData, ReferenceStatus } from '@/lib/types'

const MAX_REFERENCES = 5
const STEP_COMPLETE_THRESHOLD = 2

const emptyForm: ReferenceFormData = {
  name: '',
  relationship: '',
  email: '',
  phone: '',
}

const statusConfig: Record<ReferenceStatus, { label: string; variant: 'pending' | 'warning' | 'success' | 'terra' }> = {
  pending: { label: 'Pending', variant: 'pending' },
  invited: { label: 'Invited', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'success' },
  statement_received: { label: 'Statement Received', variant: 'success' },
}

export default function ReferencesPage() {
  const [references, setReferences] = useState<Reference[]>([])
  const [form, setForm] = useState<ReferenceFormData>(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fetchReferences = useCallback(async () => {
    try {
      const res = await fetch('/api/references')
      if (!res.ok) throw new Error('Failed to load references')
      const data = await res.json()
      setReferences(data.references)
    } catch {
      setError('Could not load your references. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchReferences()
  }, [fetchReferences])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)

    if (!form.name.trim()) {
      setError('Please enter a name for your reference.')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/references', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to add reference')
      }

      const data = await res.json()
      setReferences(prev => [...prev, data.reference])
      setForm(emptyForm)

      const newCount = references.length + 1
      if (newCount >= STEP_COMPLETE_THRESHOLD) {
        setSuccessMessage('Step complete! You have 2+ references listed.')
        // Persist step 4 completion to server
        fetch('/api/checklist/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ step: 4 }),
        }).catch(() => {
          // Non-critical — don't block the UX
        })
      } else {
        setSuccessMessage('Reference added successfully.')
      }

      setTimeout(() => setSuccessMessage(null), 4000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add reference')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    setError(null)
    try {
      const res = await fetch(`/api/references/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to remove reference')
      setReferences(prev => prev.filter(r => r.id !== id))
    } catch {
      setError('Could not remove reference. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const isStepComplete = references.length >= STEP_COMPLETE_THRESHOLD
  const canAddMore = references.length < MAX_REFERENCES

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
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold ${isStepComplete ? 'bg-success' : 'bg-terra-clay'}`}>
              {isStepComplete ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                '5'
              )}
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl text-forest">
                Prepare Your References
              </h1>
            </div>
          </div>
          <p className="text-hum-body leading-relaxed ml-[52px]">
            List 2-3 professional references — past families or employers who can speak to your
            work. Strong references respond quickly and highlight your reliability and initiative.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-hum-gray">
              {references.length} of {MAX_REFERENCES} references added
            </span>
            {isStepComplete && (
              <Badge variant="success">Step Complete</Badge>
            )}
          </div>
          <div className="h-2 bg-hum-sand/50 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${(references.length / MAX_REFERENCES) * 100}%`,
                backgroundColor: isStepComplete ? '#5A8A6A' : '#A67C64',
              }}
            />
          </div>
          {!isStepComplete && references.length > 0 && (
            <p className="text-xs text-hum-gray mt-1.5">
              Add {STEP_COMPLETE_THRESHOLD - references.length} more to complete this step
            </p>
          )}
        </div>

        {/* Existing references */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-terra-clay/30 border-t-terra-clay rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {references.length > 0 && (
              <div className="space-y-4 mb-8">
                <h2 className="text-sm font-semibold text-hum-charcoal uppercase tracking-wide">
                  Your References
                </h2>
                {references.map((ref) => (
                  <ReferenceCard
                    key={ref.id}
                    reference={ref}
                    onDelete={handleDelete}
                    deleting={deletingId === ref.id}
                  />
                ))}
              </div>
            )}

            {/* Add reference form */}
            {canAddMore ? (
              <Card className="border border-hum-sand/60">
                <h2 className="font-display text-xl text-forest mb-1">
                  {references.length === 0 ? 'Add Your First Reference' : 'Add Another Reference'}
                </h2>
                <p className="text-sm text-hum-gray mb-6">
                  Include people who can vouch for your work ethic, reliability, and household management skills.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="ref-name" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                      Full Name <span className="text-terra-clay">*</span>
                    </label>
                    <input
                      id="ref-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal placeholder:text-hum-gray/50 focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="ref-relationship" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                      Relationship
                    </label>
                    <input
                      id="ref-relationship"
                      type="text"
                      value={form.relationship}
                      onChange={e => setForm(prev => ({ ...prev, relationship: e.target.value }))}
                      placeholder="e.g., Former employer — Family of 4 in Coral Gables"
                      className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal placeholder:text-hum-gray/50 focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ref-email" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                        Email
                      </label>
                      <input
                        id="ref-email"
                        type="email"
                        value={form.email}
                        onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="jane@email.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal placeholder:text-hum-gray/50 focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="ref-phone" className="block text-sm font-medium text-hum-charcoal mb-1.5">
                        Phone
                      </label>
                      <input
                        id="ref-phone"
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="(305) 555-0123"
                        className="w-full px-4 py-2.5 rounded-xl border border-hum-sand bg-hum-white text-hum-charcoal placeholder:text-hum-gray/50 focus:outline-none focus:ring-2 focus:ring-terra-clay/30 focus:border-terra-clay transition-colors"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {error}
                    </div>
                  )}

                  {successMessage && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-sm text-success">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {successMessage}
                    </div>
                  )}

                  <div className="pt-2">
                    <Button type="submit" disabled={saving || !form.name.trim()}>
                      {saving ? 'Adding...' : 'Add Reference'}
                    </Button>
                  </div>
                </form>
              </Card>
            ) : (
              <Card className="border border-hum-sand/60 text-center py-4">
                <p className="text-sm text-hum-gray">
                  You&apos;ve reached the maximum of {MAX_REFERENCES} references.
                </p>
              </Card>
            )}

            {/* Tip card */}
            <div className="mt-8 p-5 rounded-2xl bg-sage-mist border border-sage-light/60">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-sage-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-forest mb-1">Tip from Diana</h3>
                  <p className="text-sm text-hum-body leading-relaxed">
                    The best references are past families or employers who can speak specifically about your reliability,
                    initiative, and household management. If a reference responds quickly, it signals strong professional
                    relationships — families notice this.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ReferenceCard({
  reference,
  onDelete,
  deleting,
}: {
  reference: Reference
  onDelete: (id: string) => void
  deleting: boolean
}) {
  const [showTooltip, setShowTooltip] = useState(false)
  const status = statusConfig[reference.status] || statusConfig.pending

  return (
    <Card className="border border-hum-sand/40 relative group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-terra-light flex items-center justify-center flex-shrink-0">
            <span className="text-terra-clay font-semibold text-sm">
              {reference.name
                .split(' ')
                .map(n => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-hum-charcoal">{reference.name}</h3>
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
            {reference.relationship && (
              <p className="text-sm text-hum-gray mt-0.5">{reference.relationship}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-hum-gray">
              {reference.email && (
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {reference.email}
                </span>
              )}
              {reference.phone && (
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {reference.phone}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Send invite - disabled for MVP */}
          <div
            className="relative"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <Button
              variant="ghost"
              size="sm"
              disabled
              onFocus={() => setShowTooltip(true)}
              onBlur={() => setShowTooltip(false)}
              aria-describedby={`tooltip-${reference.id}`}
            >
              Send Invite
            </Button>
            {showTooltip && (
              <div
                id={`tooltip-${reference.id}`}
                role="tooltip"
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-hum-charcoal text-white text-xs rounded-lg whitespace-nowrap shadow-hum-lg z-10"
              >
                Coming soon — email invites launching next week.
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-hum-charcoal rotate-45" />
              </div>
            )}
          </div>

          {/* Delete */}
          <button
            onClick={() => onDelete(reference.id)}
            disabled={deleting}
            className="p-1.5 rounded-lg text-hum-gray/60 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
            aria-label={`Remove ${reference.name}`}
          >
            {deleting ? (
              <div className="w-4 h-4 border-2 border-hum-gray/30 border-t-hum-gray rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </Card>
  )
}
