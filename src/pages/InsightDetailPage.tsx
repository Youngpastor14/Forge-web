import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Insight } from '@/types/content'
import { insights } from '@/data/insights'
import { FOUNDER } from '@/data/brand'
import { isFirebaseConfigured } from '@/lib/firebase'
import {
  fetchInsightEngagement,
  submitInsightComment,
  toggleInsightLike,
  type InsightCommentRecord,
} from '@/lib/insightsEngagement'
import SectionContainer from '@/components/ui/SectionContainer'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import {
  CommentBubbleIcon,
  InsightAppreciationBar,
  InsightDiscussion,
  InsightLikeButton,
} from '@/components/ui/InsightEngagement'

// ─── InsightDetailPage — Article Reading Experience ───────────────────────────
// Route: /insights/:slug
// Architectural parity with WorkDetailPage (clean return action, container-standard,
// GPU scroll progress bar, rich prose-forge body, author card, related essays).
// ──────────────────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = insights.find((i) => i.id === slug)

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-forge-surface px-6 text-center py-20">
        <SectionEyebrow center tone="blue">404</SectionEyebrow>
        <h1 className="font-display text-3xl font-bold text-forge-ink mb-3 tracking-[-0.025em]">
          Article not found.
        </h1>
        <p className="text-forge-muted max-w-xs mb-8 text-sm leading-relaxed">
          This essay hasn&apos;t been published yet, or the URL may be incorrect.
        </p>
        <ButtonLink to="/insights" variant="inverse">
          ← Back to Insights
        </ButtonLink>
      </div>
    )
  }

  return <InsightDetailContent key={article.id} article={article} />
}

function InsightDetailContent({ article }: { article: Insight }) {
  const [readProgress, setReadProgress] = useState(0)
  const [likesCount, setLikesCount] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)
  const [comments, setComments] = useState<InsightCommentRecord[]>([])
  const [engagementLoading, setEngagementLoading] = useState(isFirebaseConfigured)
  const [likePending, setLikePending] = useState(false)
  const [engagementError, setEngagementError] = useState<string | null>(null)

  const loadEngagement = useCallback(async () => {
    if (!isFirebaseConfigured) return
    setEngagementLoading(true)
    setEngagementError(null)
    try {
      const data = await fetchInsightEngagement(article.id)
      setLikesCount(data.likesCount)
      setHasLiked(data.hasLiked)
      setComments(data.comments)
    } catch {
      setEngagementError('Could not load reader likes and comments right now. Please retry.')
    } finally {
      setEngagementLoading(false)
    }
  }, [article.id])

  useEffect(() => {
    document.title = `${article.title} | Fortex Forge Insights`
    window.scrollTo(0, 0)
  }, [article.title])

  useEffect(() => {
    if (!isFirebaseConfigured) return
    let active = true

    fetchInsightEngagement(article.id)
      .then((data) => {
        if (!active) return
        setLikesCount(data.likesCount)
        setHasLiked(data.hasLiked)
        setComments(data.comments)
      })
      .catch(() => {
        if (!active) return
        setEngagementError('Could not load reader likes and comments right now. Please retry.')
      })
      .finally(() => {
        if (active) setEngagementLoading(false)
      })

    return () => {
      active = false
    }
  }, [article.id])

  const handleToggleLike = async () => {
    if (likePending || engagementLoading) return
    const prevLiked = hasLiked
    const prevCount = likesCount
    const nextLiked = !prevLiked

    setHasLiked(nextLiked)
    setLikesCount(Math.max(0, prevCount + (nextLiked ? 1 : -1)))
    setLikePending(true)
    setEngagementError(null)

    try {
      const confirmedLiked = await toggleInsightLike(article.id, prevLiked)
      setHasLiked(confirmedLiked)
    } catch {
      setHasLiked(prevLiked)
      setLikesCount(prevCount)
      setEngagementError('Unable to update appreciation right now. Please check your connection and try again.')
    } finally {
      setLikePending(false)
    }
  }

  const handleSubmitComment = async (payload: {
    authorName: string
    authorRole: string
    body: string
  }) => {
    const created = await submitInsightComment({
      articleId: article.id,
      ...payload,
    })
    setComments((prev) => [created, ...prev])
    setEngagementError(null)
  }

  useEffect(() => {
    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setReadProgress(0)
        return
      }
      setReadProgress(Math.min(1, Math.max(0, scrollTop / docHeight)))
    }
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    updateProgress()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [article.id])

  const relatedArticles =
    article.relatedArticles
      ? insights.filter(
          (i) => article.relatedArticles!.includes(i.id) && i.id !== article.id
        )
      : insights
          .filter((i) => i.id !== article.id && i.category === article.category)
          .slice(0, 2)

  const hasBody = Boolean(article.content)
  const hasRelated = relatedArticles.length > 0

  return (
    <>
      {/* GPU-composited reading progress hairline beneath fixed 72px header */}
      <div
        aria-hidden="true"
        className="fixed top-[72px] inset-x-0 z-40 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-forge-blue origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* ══ ARTICLE HERO ══ */}
      <SectionContainer
        bg="surface"
        width="standard"
        spacing="none"
        border="bottom"
        aria-labelledby="article-title"
      >
        <div className="pt-10 sm:pt-12 pb-10">
          <div className="mb-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold text-forge-muted hover:text-forge-blue transition-colors"
            >
              <span aria-hidden="true">←</span> Back to All Insights
            </Link>
          </div>

          <div className="hero-enter-1">
            <SectionEyebrow tone="blue" className="mb-3">
              {article.categoryLabel}
            </SectionEyebrow>
          </div>

          <h1
            id="article-title"
            className="hero-enter-2 font-display text-3xl sm:text-4xl lg:text-[3rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] max-w-4xl mb-5"
          >
            {article.title}
          </h1>

          <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl mb-8">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-6 border-t border-forge-border">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatarSrc ?? FOUNDER.portraitSrc}
                alt={article.author.name}
                className="w-10 h-10 rounded-full object-cover object-top border border-forge-border shrink-0"
              />
              <div>
                <div className="text-sm font-semibold text-forge-ink">{article.author.name}</div>
                <div className="text-xs text-forge-muted">{article.author.role}</div>
              </div>
            </div>

            <span className="w-px h-8 bg-forge-border hidden sm:block" aria-hidden="true" />

            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">
                Published
              </span>
              <time dateTime={article.publishedAt} className="text-sm font-medium text-forge-ink">
                {formatDate(article.publishedAt)}
              </time>
            </div>

            {article.readTime && (
              <>
                <span className="w-px h-8 bg-forge-border hidden sm:block" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">
                    Reading Time
                  </span>
                  <span className="text-sm font-medium text-forge-ink tabular-nums">
                    {article.readTime}
                  </span>
                </div>
              </>
            )}

            {isFirebaseConfigured && (
              <div className="w-full sm:w-auto sm:ml-auto flex flex-wrap items-center gap-2.5 pt-2 sm:pt-0">
                <InsightLikeButton
                  likesCount={likesCount}
                  hasLiked={hasLiked}
                  loading={engagementLoading}
                  pending={likePending}
                  onToggle={handleToggleLike}
                  variant="compact"
                />
                <a
                  href="#discussion"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-forge-border bg-forge-canvas text-xs sm:text-sm font-semibold text-forge-ink hover:border-forge-ink/35 hover:text-forge-blue transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <CommentBubbleIcon className="w-3.5 h-3.5" />
                  <span className="tabular-nums">{engagementLoading ? '—' : comments.length}</span>
                  <span>{comments.length === 1 ? 'Comment' : 'Comments'}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="pb-12">
          <div className="rounded-2xl overflow-hidden border border-forge-border shadow-elevated aspect-[16/9] lg:aspect-[21/9] bg-forge-container">
            <img
              src={article.coverImage}
              alt={`Cover artwork for "${article.title}"`}
              className="w-full h-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </SectionContainer>

      {/* ══ ARTICLE BODY ══ */}
      {hasBody ? (
        <SectionContainer bg="canvas" width="editorial" spacing="md" aria-label="Article body">
          <div className="max-w-[680px] mx-auto">
            <div
              className="prose-forge"
              dangerouslySetInnerHTML={{ __html: article.content! }}
            />

            {isFirebaseConfigured && (
              <InsightAppreciationBar
                likesCount={likesCount}
                commentsCount={comments.length}
                hasLiked={hasLiked}
                loading={engagementLoading}
                pending={likePending}
                onToggleLike={handleToggleLike}
              />
            )}

            {/* End-of-essay author card */}
            <div className={`${isFirebaseConfigured ? 'mt-8' : 'mt-14'} pt-8 border-t border-forge-border`}>
              <div className="rounded-2xl border border-forge-border bg-forge-surface p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <img
                    src={article.author.avatarSrc ?? FOUNDER.portraitSrc}
                    alt={article.author.name}
                    className="w-12 h-12 rounded-full object-cover object-top border border-forge-border shrink-0"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-forge-blue mb-0.5">
                      Written by
                    </p>
                    <p className="font-display font-bold text-base text-forge-ink">
                      {article.author.name}
                    </p>
                    <p className="text-xs text-forge-muted">
                      {article.author.role}, {FOUNDER.studio}
                    </p>
                  </div>
                </div>

                <ButtonLink to="/contact" variant="ghost" size="sm" className="shrink-0">
                  Discuss Your Brand <span aria-hidden="true">↗</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </SectionContainer>
      ) : (
        <SectionContainer bg="canvas" width="editorial" spacing="md" border="bottom" aria-label="Article coming soon">
          <div className="max-w-md mx-auto text-center">
            <div className="w-12 h-12 rounded-xl bg-forge-surface border border-forge-border flex items-center justify-center mx-auto mb-6 text-forge-blue">
              <ForgeIcon name="pen" className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-forge-ink mb-3">
              Full essay coming soon.
            </h2>
            <p className="text-forge-muted text-sm leading-relaxed">
              This essay is currently being finalized for publication.
            </p>
          </div>
        </SectionContainer>
      )}

      {/* ══ READER DISCUSSION (LIKES & COMMENTS) ══ */}
      {isFirebaseConfigured && (
        <SectionContainer bg="canvas" width="editorial" spacing="md" border="top" aria-label="Reader discussion">
          <InsightDiscussion
            comments={comments}
            likesCount={likesCount}
            loading={engagementLoading}
            errorMessage={engagementError}
            onRetry={loadEngagement}
            onSubmitComment={handleSubmitComment}
          />
        </SectionContainer>
      )}

      {/* ══ RELATED INSIGHTS ══ */}
      {hasRelated && (
        <SectionContainer bg="surface" width="standard" spacing="md" border="top" aria-labelledby="related-heading">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <SectionEyebrow tone="blue" className="mb-2">
                CONTINUE READING
              </SectionEyebrow>
              <h2 id="related-heading" className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]">
                Related Insights
              </h2>
            </div>
            <Link
              to="/insights"
              className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
            >
              All Essays ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {relatedArticles.map((related) => (
              <Link
                key={related.id}
                to={related.href}
                className="group flex flex-col bg-forge-canvas rounded-2xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-standard ease-forge"
              >
                <div className="aspect-[16/10] overflow-hidden bg-forge-container">
                  <img
                    src={related.coverImage}
                    alt={`Cover artwork for "${related.title}"`}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-forge"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-forge-muted mb-2.5">
                      <span className="font-mono font-bold uppercase tracking-wider text-forge-blue">
                        {related.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{related.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={related.publishedAt}>
                        {new Date(related.publishedAt).toLocaleDateString('en-GB', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-2.5 group-hover:text-forge-blue transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-sm text-forge-secondary line-clamp-2 leading-relaxed">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-forge-border mt-5 flex items-center justify-between text-xs font-semibold">
                    <span className="text-forge-muted">{related.author.name}</span>
                    <span className="text-forge-ink group-hover:text-forge-blue transition-colors">
                      Read Essay <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* ══ CLOSING CTA ══ */}
      <SectionContainer bg="canvas" width="standard" spacing="lg" border="top" aria-labelledby="article-cta-heading">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-xl">
            <SectionEyebrow tone="blue" className="mb-3">
              READY TO GO FURTHER?
            </SectionEyebrow>
            <h2
              id="article-cta-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] mb-4"
            >
              Good ideas deserve a{' '}
              <span className="text-forge-blue">focused build.</span>
            </h2>
            <p className="text-forge-secondary text-base leading-relaxed">
              Whether you&apos;re refining positioning, launching a flagship identity, or building a high-conviction website, we can scope the path forward together.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 shrink-0">
            <ButtonLink to="/contact" variant="primary" size="lg">
              Start a Project <span aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink to="/insights" variant="ghost" size="lg">
              ← All Insights
            </ButtonLink>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}
