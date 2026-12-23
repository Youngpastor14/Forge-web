import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import type { Insight } from '@/types/content'
import { canonicalInsights } from '@/data/insights'
import { insightDraftPreviews } from '@/data/insightDrafts'
import { FOUNDER } from '@/data/brand'
import { INSIGHT_PRODUCT_MAP } from '@/data/insightTaxonomy'
import { isFirebaseConfigured } from '@/lib/firebase'
import { useInsightAuth } from '@/lib/insightAuth'
import {
  formatPublishedDate,
  formatReadingTimeLabel,
  loadArticleBySlug,
  loadPublishedArticles,
  sanitizeArticleHtml,
} from '@/lib/insightCms'
import {
  fetchInsightEngagement,
  submitInsightComment,
  toggleInsightLike,
  type InsightCommentRecord,
} from '@/lib/insightsEngagement'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import FormatBadge from '@/components/insights/FormatBadge'
import ShareBar from '@/components/insights/ShareBar'
import ArticleCard from '@/components/insights/ArticleCard'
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

// ─── InsightDetailPage — Publication Article Reader ──────────────────────────
// Route: /insights/:slug
// Supports legacy bundled articles + live Firestore articles + draft previews
// while preserving 100% of existing comments & appreciation reactions.
// ──────────────────────────────────────────────────────────────────────────────

export default function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [searchParams] = useSearchParams()
  const { user, authReady } = useInsightAuth()
  const isPreview = searchParams.get('preview') === '1'
  const preferLocalDraft = isPreview && searchParams.get('draft') === 'latest'

  const localFallback = useMemo(() => {
    if (!slug) return null
    const published = canonicalInsights.find((i) => i.id === slug) ?? null
    if (published) return published
    return isPreview ? insightDraftPreviews[slug] ?? null : null
  }, [slug, isPreview])

  const [article, setArticle] = useState<Insight | null>(localFallback)
  const [allArticles, setAllArticles] = useState<Insight[]>(canonicalInsights)
  const [loading, setLoading] = useState(!localFallback && Boolean(isFirebaseConfigured))
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setArticle(localFallback)
    setImgFailed(false)
    if (!slug) {
      setLoading(false)
      return
    }
    const localDraft = isPreview ? insightDraftPreviews[slug] ?? null : null
    if (isPreview && !localDraft && !authReady) return

    let active = true
    if (!localFallback && isFirebaseConfigured) setLoading(true)

    Promise.all([
      preferLocalDraft && localDraft
        ? Promise.resolve(localDraft)
        : loadArticleBySlug(slug, isPreview && Boolean(user)),
      loadPublishedArticles(),
    ])
      .then(([found, publishedList]) => {
        if (!active) return
        setArticle(found ?? localDraft)
        if (publishedList.length > 0) setAllArticles(publishedList)
      })
      .catch(() => {
        if (!active) return
        setArticle(localFallback)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug, localFallback, isPreview, preferLocalDraft, user, authReady])

  if (loading) {
    return (
      <>
        <InsightSubNav />
        <div className="min-h-[60vh] container-standard py-16">
          <div className="max-w-3xl space-y-5 animate-pulse">
            <div className="h-4 w-40 rounded bg-forge-container" />
            <div className="h-12 w-full rounded bg-forge-container" />
            <div className="h-5 w-4/5 rounded bg-forge-container" />
            <div className="aspect-[16/9] w-full rounded-2xl bg-forge-container mt-8" />
          </div>
        </div>
      </>
    )
  }

  if (!article) {
    return (
      <>
        <InsightSubNav />
        <div className="min-h-[70vh] flex flex-col items-center justify-center bg-forge-surface px-6 text-center py-20">
          <SectionEyebrow center tone="blue">404</SectionEyebrow>
          <h1 className="font-display text-3xl font-bold text-forge-ink mb-3 tracking-[-0.025em]">
            Article not found.
          </h1>
          <p className="text-forge-muted max-w-xs mb-8 text-sm leading-relaxed">
            This publication hasn&apos;t been published yet, or the URL may be incorrect.
          </p>
          <ButtonLink to="/insights/articles" variant="inverse">
            ← Browse Archive
          </ButtonLink>
        </div>
      </>
    )
  }

  return (
    <InsightDetailContent
      key={article.id}
      article={article}
      allArticles={allArticles}
      imgFailed={imgFailed}
      onImgError={() => setImgFailed(true)}
    />
  )
}

function InsightDetailContent({
  article,
  allArticles,
  imgFailed,
  onImgError,
}: {
  article: Insight
  allArticles: Insight[]
  imgFailed: boolean
  onImgError: () => void
}) {
  const [readProgress, setReadProgress] = useState(0)
  const [likesCount, setLikesCount] = useState(0)
  const [hasLiked, setHasLiked] = useState(false)
  const [comments, setComments] = useState<InsightCommentRecord[]>([])
  const [engagementLoading, setEngagementLoading] = useState(isFirebaseConfigured)
  const [likePending, setLikePending] = useState(false)
  const [engagementError, setEngagementError] = useState<string | null>(null)

  const isDraftOrUnpublished = article.status && article.status !== 'published'

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/insights/${article.id}`
      : `https://www.fortexforge.com/insights/${article.id}`

  const seoTitle =
    article.seoTitle || article.seo?.title || `${article.title} | Fortex Insight`
  const seoDesc =
    article.seoDescription || article.seo?.description || article.excerpt

  const articleJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: seoDesc,
      image: article.coverImage,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      author: {
        '@type': 'Person',
        name: article.author.name,
        jobTitle: article.author.role,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fortex Forge Ltd',
        url: 'https://www.fortexforge.com',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      articleSection: article.categoryLabel,
      keywords: article.tags.join(', '),
    }),
    [article, seoDesc, canonicalUrl]
  )

  const sanitizedBody = useMemo(
    () => (article.content ? sanitizeArticleHtml(article.content) : ''),
    [article.content]
  )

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
    window.scrollTo(0, 0)
  }, [article.id])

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

  const relatedArticles = useMemo(() => {
    if (article.relatedArticles && article.relatedArticles.length > 0) {
      const exact = allArticles.filter(
        (i) => article.relatedArticles!.includes(i.id) && i.id !== article.id
      )
      if (exact.length > 0) return exact.slice(0, 3)
    }
    return allArticles
      .filter((i) => i.id !== article.id && i.categorySlug === article.categorySlug)
      .slice(0, 2)
  }, [article, allArticles])

  const linkedProducts = useMemo(
    () =>
      (article.productSlugs ?? [])
        .map((slug) => INSIGHT_PRODUCT_MAP[slug])
        .filter(Boolean),
    [article.productSlugs]
  )

  const hasBody = Boolean(sanitizedBody.trim())

  return (
    <>
      <InsightSeo
        title={seoTitle}
        description={seoDesc}
        canonicalPath={`/insights/${article.id}`}
        ogImage={article.seo?.ogImage || article.coverImage}
        ogType="article"
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt || article.publishedAt}
        noindex={Boolean(isDraftOrUnpublished)}
        jsonLd={isDraftOrUnpublished ? null : articleJsonLd}
      />

      <InsightSubNav />

      {/* GPU-composited reading progress hairline beneath fixed header */}
      <div
        aria-hidden="true"
        className="fixed top-[64px] sm:top-[72px] inset-x-0 z-40 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-forge-blue origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* Draft preview notice */}
      {isDraftOrUnpublished && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="container-standard py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
            <span className="font-semibold">
              Preview Mode — Status: {article.status?.replace('_', ' ').toUpperCase()} (not indexed)
            </span>
            <Link to="/insights/admin" className="font-semibold underline underline-offset-4">
              Return to Editorial Dashboard →
            </Link>
          </div>
        </div>
      )}

      {/* ══ ARTICLE HERO ══ */}
      <SectionContainer
        bg="surface"
        width="standard"
        spacing="none"
        border="bottom"
        aria-labelledby="article-title"
      >
        <div className="pt-8 sm:pt-12 pb-10">
          <div className="hero-enter-1 flex flex-wrap items-center gap-3 mb-4">
            <FormatBadge format={article.format} />
            <Link
              to={`/insights/category/${article.categorySlug}`}
              className="text-xs font-mono font-bold uppercase tracking-wider text-forge-blue hover:underline"
            >
              {article.categoryLabel}
            </Link>
          </div>

          <h1
            id="article-title"
            className="hero-enter-2 font-display text-3xl sm:text-4xl lg:text-[3rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] max-w-4xl mb-5 text-balance"
          >
            {article.title}
          </h1>

          <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl mb-8">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-6 border-t border-forge-border">
            <Link
              to={`/insights/authors?author=${encodeURIComponent(article.authorId || 'ayobami-egbewole')}`}
              className="flex items-center gap-3 group"
            >
              <img
                src={article.author.avatarSrc ?? FOUNDER.portraitSrc}
                alt={article.author.name}
                className="w-10 h-10 rounded-full object-cover object-top border border-forge-border shrink-0"
              />
              <div>
                <div className="text-sm font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                  {article.author.name}
                </div>
                <div className="text-xs text-forge-muted">{article.author.role}</div>
              </div>
            </Link>

            <span className="w-px h-8 bg-forge-border hidden sm:block" aria-hidden="true" />

            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">
                Published
              </span>
              <time dateTime={article.publishedAt} className="text-sm font-medium text-forge-ink">
                {formatPublishedDate(article.publishedAt, 'long')}
              </time>
            </div>

            <span className="w-px h-8 bg-forge-border hidden sm:block" aria-hidden="true" />

            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">
                Reading Time
              </span>
              <span className="text-sm font-medium text-forge-ink tabular-nums">
                {formatReadingTimeLabel(article.readingTime, article.readTime)}
              </span>
            </div>

            {isFirebaseConfigured && !isDraftOrUnpublished && (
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

        <figure className="pb-12">
          <div className="rounded-2xl overflow-hidden border border-forge-border shadow-elevated aspect-[16/9] lg:aspect-[21/9] bg-forge-container">
            {!imgFailed ? (
              <img
                src={article.coverImage}
                alt={article.coverAlt || `Cover artwork for "${article.title}"`}
                referrerPolicy="no-referrer"
                onError={onImgError}
                className="w-full h-full object-cover"
                fetchPriority="high"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center text-forge-muted text-sm">
                {article.title}
              </div>
            )}
          </div>
          {article.coverAlt && (
            <figcaption className="text-xs text-forge-muted mt-3">
              {article.coverAlt}
            </figcaption>
          )}
        </figure>
      </SectionContainer>

      {/* ══ ARTICLE BODY ══ */}
      {hasBody ? (
        <SectionContainer bg="canvas" width="editorial" spacing="md" aria-label="Article body">
          <div className="max-w-[680px] mx-auto">
            <div
              className="prose-forge"
              dangerouslySetInnerHTML={{ __html: sanitizedBody }}
            />

            {/* Tags & Share Bar */}
            <div className="mt-10 pt-6 border-t border-forge-border flex flex-col gap-5">
              {article.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-forge-muted">
                  <span className="font-mono uppercase tracking-wider text-forge-ink font-semibold mr-1">
                    Topics:
                  </span>
                  {article.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      <Link
                        to={`/insights/articles?q=${encodeURIComponent(tag)}`}
                        className="hover:text-forge-blue transition-colors"
                      >
                        {tag}
                      </Link>
                      {idx < article.tags.length - 1 && <span aria-hidden="true">·</span>}
                    </span>
                  ))}
                </div>
              )}

              <ShareBar title={article.title} url={canonicalUrl} />
            </div>

            {/* Associated Product CTA Cards */}
            {linkedProducts.length > 0 && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {linkedProducts.map((product) => (
                  <div
                    key={product.slug}
                    className="rounded-2xl border border-forge-border bg-forge-surface p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-forge-blue mb-1">
                        Related Product
                      </div>
                      <h3 className="font-display font-bold text-base text-forge-ink">
                        {product.name}
                      </h3>
                      <p className="text-xs text-forge-secondary mt-1 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <a
                      href={product.url}
                      target={product.url.startsWith('https://fortexforge.com') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
                    >
                      {product.ctaLabel} ↗
                    </a>
                  </div>
                ))}
              </div>
            )}

            {isFirebaseConfigured && !isDraftOrUnpublished && (
              <InsightAppreciationBar
                likesCount={likesCount}
                commentsCount={comments.length}
                hasLiked={hasLiked}
                loading={engagementLoading}
                pending={likePending}
                onToggleLike={handleToggleLike}
              />
            )}

            {/* End-of-article author card */}
            <div className={`${isFirebaseConfigured && !isDraftOrUnpublished ? 'mt-8' : 'mt-12'} pt-8 border-t border-forge-border`}>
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
                      {article.author.role}
                    </p>
                  </div>
                </div>

                <ButtonLink
                  to={`/insights/authors?author=${encodeURIComponent(article.authorId || 'ayobami-egbewole')}`}
                  variant="ghost"
                  size="sm"
                  className="shrink-0"
                >
                  Author Profile ↗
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
              Full publication coming soon.
            </h2>
            <p className="text-forge-muted text-sm leading-relaxed">
              This piece is currently being finalized for publication.
            </p>
          </div>
        </SectionContainer>
      )}

      {/* ══ READER DISCUSSION (PRESERVED LIKES & COMMENTS) ══ */}
      {isFirebaseConfigured && !isDraftOrUnpublished && (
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

      {/* ══ RELATED ARTICLES ══ */}
      {relatedArticles.length > 0 && (
        <SectionContainer bg="surface" width="standard" spacing="md" border="top" aria-labelledby="related-heading">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <SectionEyebrow tone="blue" className="mb-2">
                CONTINUE READING
              </SectionEyebrow>
              <h2 id="related-heading" className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]">
                Related Publications
              </h2>
            </div>
            <Link
              to="/insights/articles"
              className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
            >
              All Articles ↗
            </Link>
          </div>

          <div className={`grid grid-cols-1 gap-7 ${relatedArticles.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {relatedArticles.map((related, idx) => (
              <ArticleCard key={related.id} article={related} index={idx} compact />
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
              ← Fortex Insight
            </ButtonLink>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}
