import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { EMAIL_PATTERN, submitDispatchSubscription } from '@/lib/insightCms'

interface DispatchSignupFormProps {
  source: string
  tone?: 'dark' | 'light'
  idPrefix?: string
}

/**
 * Reusable Forge Dispatch signup form backed by Firestore `subscriptions`
 * with automatic Formspree fallback when Firebase env vars are absent.
 */
export default function DispatchSignupForm({
  source,
  tone = 'dark',
  idPrefix = 'dispatch',
}: DispatchSignupFormProps) {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [succeeded, setSucceeded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isDark = tone === 'dark'

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await submitDispatchSubscription(trimmed, source)
      setSucceeded(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not complete your subscription right now. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (succeeded) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-xl border px-5 py-4 text-sm flex items-start gap-3 ${
          isDark
            ? 'border-white/20 bg-white/10 text-white'
            : 'border-forge-blue/25 bg-forge-blue-soft/60 text-forge-ink'
        }`}
      >
        <ForgeIcon
          name="check"
          className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-forge-blue-soft' : 'text-forge-blue'}`}
        />
        <div>
          <p className="font-semibold">You&apos;re subscribed to Forge Dispatch.</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-white/75' : 'text-forge-secondary'}`}>
            New essays, perspectives, and developments will be sent to {email}.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor={`${idPrefix}-email`} className="sr-only">
          Email address for Forge Dispatch
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError(null)
          }}
          placeholder="founder@company.com"
          className={`flex-1 px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
            isDark
              ? 'bg-white/10 text-white placeholder:text-white/50 border-white/20 focus:border-forge-blue focus:ring-forge-blue/30'
              : 'bg-forge-canvas text-forge-ink placeholder:text-forge-muted border-forge-border focus:border-forge-blue focus:ring-forge-blue/15'
          }`}
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={submitting}
          className="shrink-0 whitespace-nowrap"
        >
          {submitting ? 'Subscribing...' : 'Subscribe ↗'}
        </Button>
      </div>

      {error && (
        <p className={`text-xs ${isDark ? 'text-red-300' : 'text-red-600'}`} role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
