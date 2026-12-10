import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import {
  MAX_AUTHOR_NAME,
  MAX_AUTHOR_ROLE,
  MAX_COMMENT_BODY,
  MIN_AUTHOR_NAME,
  MIN_COMMENT_BODY,
  type InsightCommentRecord,
} from '@/lib/insightsEngagement'

// ─── Shared Editorial Icons ───────────────────────────────────────────────────
export function HeartIcon({ filled = false, className = 'w-4 h-4' }: { filled?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export function CommentBubbleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

// ─── InsightLikeButton ────────────────────────────────────────────────────────
interface InsightLikeButtonProps {
  likesCount: number
  hasLiked: boolean
  loading?: boolean
  pending?: boolean
  onToggle: () => void
  variant?: 'compact' | 'prominent'
}

export function InsightLikeButton({
  likesCount,
  hasLiked,
  loading = false,
  pending = false,
  onToggle,
  variant = 'compact',
}: InsightLikeButtonProps) {
  const isProminent = variant === 'prominent'
  const countText = loading ? '—' : String(likesCount)

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={loading || pending}
      aria-pressed={hasLiked}
      aria-label={hasLiked ? `Remove appreciation (${likesCount} likes)` : `Appreciate this essay (${likesCount} likes)`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold transition-all duration-fast whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue disabled:opacity-60 disabled:cursor-not-allowed ${
        isProminent ? 'px-5 py-2.5 text-sm' : 'px-3.5 py-2 text-xs sm:text-sm'
      } ${
        hasLiked
          ? 'bg-forge-blue/10 border-forge-blue/35 text-forge-blue'
          : 'bg-forge-canvas border-forge-border text-forge-ink hover:border-forge-ink/35 hover:text-forge-blue'
      }`}
    >
      <HeartIcon filled={hasLiked} className={isProminent ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
      {isProminent ? (
        <>
          <span>{hasLiked ? 'Appreciated' : 'Appreciate Essay'}</span>
          <span className="text-forge-muted font-mono text-xs tabular-nums" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-xs tabular-nums">{countText}</span>
        </>
      ) : (
        <>
          <span className="tabular-nums">{countText}</span>
          <span>{likesCount === 1 ? 'Like' : 'Likes'}</span>
        </>
      )}
    </button>
  )
}

// ─── InsightEngagementMeta (Quiet inline summary on Archive / Featured cards) ─
export function InsightEngagementMeta({
  likesCount,
  commentsCount,
}: {
  likesCount: number
  commentsCount: number
}) {
  return (
    <span className="inline-flex items-center gap-3 text-xs text-forge-muted tabular-nums whitespace-nowrap">
      <span className="inline-flex items-center gap-1" title={`${likesCount} Likes`}>
        <HeartIcon className="w-3.5 h-3.5" />
        <span>{likesCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`${commentsCount} Comments`}>
        <CommentBubbleIcon className="w-3.5 h-3.5" />
        <span>{commentsCount}</span>
      </span>
    </span>
  )
}

// ─── InsightAppreciationBar ───────────────────────────────────────────────────
export function InsightAppreciationBar({
  likesCount,
  commentsCount,
  hasLiked,
  loading,
  pending,
  onToggleLike,
}: {
  likesCount: number
  commentsCount: number
  hasLiked: boolean
  loading: boolean
  pending: boolean
  onToggleLike: () => void
}) {
  const scrollToDiscussion = () => {
    document.getElementById('discussion')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="mt-12 pt-8 border-t border-forge-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="font-display font-bold text-base text-forge-ink">
          Found this perspective useful?
        </p>
        <p className="text-xs sm:text-sm text-forge-muted mt-0.5">
          Leave an appreciation or add your observation to the reader dialogue below.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <InsightLikeButton
          likesCount={likesCount}
          hasLiked={hasLiked}
          loading={loading}
          pending={pending}
          onToggle={onToggleLike}
          variant="prominent"
        />

        <button
          type="button"
          onClick={scrollToDiscussion}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-forge-border bg-forge-canvas text-xs sm:text-sm font-semibold text-forge-ink hover:border-forge-ink/35 hover:text-forge-blue transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue"
        >
          <CommentBubbleIcon className="w-4 h-4" />
          <span>Discuss</span>
          <span className="font-mono text-xs text-forge-muted tabular-nums">
            ({loading ? '—' : commentsCount})
          </span>
        </button>
      </div>
    </div>
  )
}

// ─── Comment Date Formatter & Monogram Helper ─────────────────────────────────
function formatCommentTimestamp(ms: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000))
  if (diffSec < 60) return 'Just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  return new Date(ms).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function getAuthorInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'R'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

// ─── InsightDiscussion ────────────────────────────────────────────────────────
interface InsightDiscussionProps {
  comments: InsightCommentRecord[]
  likesCount: number
  loading: boolean
  errorMessage: string | null
  onRetry: () => void
  onSubmitComment: (payload: {
    authorName: string
    authorRole: string
    body: string
  }) => Promise<void>
}

export function InsightDiscussion({
  comments,
  likesCount,
  loading,
  errorMessage,
  onRetry,
  onSubmitComment,
}: InsightDiscussionProps) {
  const [authorName, setAuthorName] = useState('')
  const [authorRole, setAuthorRole] = useState('')
  const [body, setBody] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitSuccess(false)

    const cleanName = authorName.trim()
    const cleanRole = authorRole.trim()
    const cleanBody = body.trim()

    if (cleanName.length < MIN_AUTHOR_NAME || cleanName.length > MAX_AUTHOR_NAME) {
      setValidationError(
        `Please enter your name (${MIN_AUTHOR_NAME}–${MAX_AUTHOR_NAME} characters).`
      )
      return
    }
    if (cleanRole.length > MAX_AUTHOR_ROLE) {
      setValidationError(`Role or company must be under ${MAX_AUTHOR_ROLE} characters.`)
      return
    }
    if (cleanBody.length < MIN_COMMENT_BODY || cleanBody.length > MAX_COMMENT_BODY) {
      setValidationError(
        `Please write a comment between ${MIN_COMMENT_BODY} and ${MAX_COMMENT_BODY} characters.`
      )
      return
    }

    setValidationError(null)
    setSubmitting(true)
    try {
      await onSubmitComment({
        authorName: cleanName,
        authorRole: cleanRole,
        body: cleanBody,
      })
      setBody('')
      setSubmitSuccess(true)
    } catch (err) {
      setValidationError(
        err instanceof Error
          ? err.message
          : 'Unable to publish your comment right now. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="discussion" className="max-w-[680px] mx-auto scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <SectionEyebrow tone="blue" className="mb-2.5">
            READER DISCUSSION
          </SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]">
            Perspectives &amp; Dialogue
          </h2>
        </div>

        <p className="text-xs font-mono uppercase tracking-wider text-forge-muted tabular-nums whitespace-nowrap">
          {loading
            ? 'Syncing...'
            : `${likesCount} ${likesCount === 1 ? 'Like' : 'Likes'} · ${comments.length} ${comments.length === 1 ? 'Comment' : 'Comments'}`}
        </p>
      </div>

      {/* Sync / Network Error State */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-red-200 bg-red-50/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p className="text-sm text-red-800 leading-relaxed">{errorMessage}</p>
          <button
            type="button"
            onClick={onRetry}
            className="text-xs font-semibold text-red-900 underline underline-offset-4 hover:text-red-700 self-start sm:self-auto whitespace-nowrap shrink-0 min-h-[36px]"
          >
            Retry Sync
          </button>
        </div>
      )}

      {/* Comment Composer */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-forge-border bg-forge-surface p-6 sm:p-8 shadow-card mb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label
              htmlFor="comment-author-name"
              className="block text-xs font-semibold text-forge-ink mb-1.5"
            >
              Your Name <span className="text-forge-blue">*</span>
            </label>
            <input
              id="comment-author-name"
              type="text"
              required
              maxLength={MAX_AUTHOR_NAME}
              value={authorName}
              onChange={(e) => {
                setAuthorName(e.target.value)
                if (validationError) setValidationError(null)
              }}
              placeholder="e.g. Tunde Adebayo"
              className="w-full px-3.5 py-2.5 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-xl border border-forge-border text-sm focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/15"
            />
          </div>

          <div>
            <label
              htmlFor="comment-author-role"
              className="block text-xs font-semibold text-forge-ink mb-1.5"
            >
              Role or Company <span className="text-forge-muted font-normal">(Optional)</span>
            </label>
            <input
              id="comment-author-role"
              type="text"
              maxLength={MAX_AUTHOR_ROLE}
              value={authorRole}
              onChange={(e) => {
                setAuthorRole(e.target.value)
                if (validationError) setValidationError(null)
              }}
              placeholder="e.g. Founder, Klinara"
              className="w-full px-3.5 py-2.5 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-xl border border-forge-border text-sm focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/15"
            />
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="comment-body"
              className="block text-xs font-semibold text-forge-ink"
            >
              Your Perspective <span className="text-forge-blue">*</span>
            </label>
            <span className="text-[11px] font-mono text-forge-muted tabular-nums">
              {body.length}/{MAX_COMMENT_BODY}
            </span>
          </div>
          <textarea
            id="comment-body"
            required
            rows={4}
            maxLength={MAX_COMMENT_BODY}
            value={body}
            onChange={(e) => {
              setBody(e.target.value)
              if (validationError) setValidationError(null)
              if (submitSuccess) setSubmitSuccess(false)
            }}
            placeholder="Share a sharp observation, counter-point, or how this shows up inside your business..."
            className="w-full px-3.5 py-3 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-xl border border-forge-border text-sm leading-relaxed focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/15 resize-y"
          />
        </div>

        {validationError && (
          <p role="alert" className="text-xs text-red-600 mb-4">
            {validationError}
          </p>
        )}

        {submitSuccess && (
          <p role="status" className="text-xs font-medium text-forge-blue mb-4">
            Your perspective has been published to the thread.
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs text-forge-muted">
            Public dialogue — no account required.
          </p>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={submitting}
            className="whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {submitting ? 'Publishing...' : 'Post Perspective ↗'}
          </Button>
        </div>
      </form>

      {/* Comment Thread */}
      {loading ? (
        <div className="space-y-4" aria-label="Loading comments">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-forge-border bg-forge-surface p-6 animate-pulse"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-forge-container" />
                <div className="space-y-2 flex-1">
                  <div className="h-3.5 w-36 bg-forge-container rounded" />
                  <div className="h-2.5 w-24 bg-forge-container rounded" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3.5 w-full bg-forge-container rounded" />
                <div className="h-3.5 w-4/5 bg-forge-container rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length > 0 ? (
        <div className="rounded-2xl border border-forge-border bg-forge-surface divide-y divide-forge-border shadow-card">
          {comments.map((comment) => (
            <article key={comment.id} className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-full bg-forge-container border border-forge-border text-xs font-display font-bold text-forge-ink flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {getAuthorInitials(comment.authorName)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-forge-ink truncate">
                      {comment.authorName}
                    </p>
                    {comment.authorRole && (
                      <p className="text-xs text-forge-muted truncate">{comment.authorRole}</p>
                    )}
                  </div>
                </div>

                <time
                  dateTime={new Date(comment.createdAtMs).toISOString()}
                  className="text-xs text-forge-muted tabular-nums whitespace-nowrap shrink-0"
                >
                  {formatCommentTimestamp(comment.createdAtMs)}
                </time>
              </div>

              <p className="text-sm sm:text-[15px] text-forge-secondary leading-relaxed whitespace-pre-line pl-12">
                {comment.body}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-forge-border bg-forge-surface p-8 text-center">
          <p className="text-sm font-semibold text-forge-ink mb-1">
            No reader perspectives yet.
          </p>
          <p className="text-xs text-forge-muted">
            Be the first founder or operator to add your take to this essay.
          </p>
        </div>
      )}
    </div>
  )
}
