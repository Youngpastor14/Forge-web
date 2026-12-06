import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { insights } from '@/data/insights'
import { FOUNDER } from '@/data/brand'
import SectionContainer from '@/components/ui/SectionContainer'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'

// ─── InsightDetailPage — Article Template ────────────────────────────────────
// Route: /insights/:slug
// Every section renders ONLY when the corresponding data field is populated.
// ──────────────────────────────────────────────────────────────────────────────

/** Format ISO date string as "14 March 2025" */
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
  const [readProgress, setReadProgress] = useState(0)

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
  }, [slug])

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-forge-surface px-6 text-center py-20">
        <SectionEyebrow center tone="blue">404</SectionEyebrow>
        <h1 className="font-display text-3xl font-bold text-forge-ink mb-3 tracking-[-0.025em]">
          Article not found.
        </h1>
        <p className="text-forge-muted max-w-xs mb-8 text-sm leading-relaxed">
          This article hasn't been published yet, or the URL may be incorrect.
        </p>
        <ButtonLink to="/insights" variant="inverse">
          ← Back to Insights
        </ButtonLink>
      </div>
    )
  }

  const relatedArticles =
    article.relatedArticles
      ? insights.filter(
          (i) => article.relatedArticles!.includes(i.id) && i.id !== article.id
        )
      : insights
          .filter((i) => i.id !== article.id && i.category === article.category)
          .slice(0, 2)

  const hasBody    = Boolean(article.content)
  const hasRelated = relatedArticles.length > 0

  return (
    <>
      {/* GPU-composited reading progress hairline anchored cleanly beneath the 72px header */}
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
        width="wide"
        spacing="none"
        border="bottom"
        aria-labelledby="article-title"
      >
        <div className="pt-12 pb-10">
          <nav className="flex items-center gap-2 text-xs text-forge-muted mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-forge-ink transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-forge-ink transition-colors">Insights</Link>
            <span aria-hidden="true">/</span>
            <span className="text-forge-ink font-medium truncate max-w-[240px]">{article.title}</span>
          </nav>

          <div className="hero-enter-1">
            <SectionEyebrow tone="blue">{article.categoryLabel}</SectionEyebrow>
          </div>

          <h1
            id="article-title"
            className="hero-enter-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] max-w-4xl mb-6"
          >
            {article.title}
          </h1>

          <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl mb-8">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4">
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
              <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">Published</span>
              <time dateTime={article.publishedAt} className="text-sm font-medium text-forge-ink">
                {formatDate(article.publishedAt)}
              </time>
            </div>

            {article.readTime && (
              <>
                <span className="w-px h-8 bg-forge-border hidden sm:block" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-forge-muted">Reading Time</span>
                  <span className="text-sm font-medium text-forge-ink">{article.readTime}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-forge-border shadow-elevated aspect-[21/9] bg-forge-ink">
          <img
            src={article.coverImage}
            alt={`Cover image for "${article.title}"`}
            className="w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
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
          </div>
        </SectionContainer>
      ) : (
        <SectionContainer bg="canvas" width="editorial" spacing="md" border="bottom" aria-label="Article coming soon">
          <div className="max-w-md mx-auto text-center">
            <div className="w-12 h-12 rounded-xl bg-forge-surface border border-forge-border flex items-center justify-center mx-auto mb-6 text-forge-blue">
              <ForgeIcon name="pen" className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-forge-ink mb-3">Full article coming soon.</h2>
            <p className="text-forge-muted text-sm leading-relaxed">
              This essay is being prepared for publication. Subscribe to The Forge Dispatch to be notified when it's ready.
            </p>
          </div>
        </SectionContainer>
      )}

      {/* ══ RELATED INSIGHTS ══ */}
      {hasRelated && (
        <SectionContainer bg="surface" width="wide" spacing="md" border="top" aria-labelledby="related-heading">
          <SectionEyebrow tone="blue">Related Insights</SectionEyebrow>
          <h2 id="related-heading" className="sr-only">Related Insights</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedArticles.map((related) => (
              <article
                key={related.id}
                className="group flex flex-col bg-forge-canvas rounded-xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated transition-all duration-standard"
              >
                <div className="aspect-[16/9] overflow-hidden bg-forge-container">
                  <img
                    src={related.coverImage}
                    alt={`Cover for "${related.title}"`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
                      <span>{related.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={related.publishedAt}>
                        {new Date(related.publishedAt).toLocaleDateString('en-GB', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                    </div>
                    <h3 className="font-display text-lg font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-3 group-hover:text-forge-blue transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-sm text-forge-secondary line-clamp-2 leading-relaxed">
                      {related.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-forge-border mt-4">
                    <Link
                      to={related.href}
                      className="text-xs font-semibold text-forge-blue hover:underline"
                      aria-label={`Read "${related.title}"`}
                    >
                      Read Article ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionContainer>
      )}

      {/* ══ CLOSING CTA ══ */}
      <SectionContainer bg="canvas" width="wide" spacing="lg" border="top" aria-labelledby="article-cta-heading">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-xl">
            <SectionEyebrow tone="blue">Ready to go further?</SectionEyebrow>
            <h2
              id="article-cta-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] mb-4"
            >
              Good ideas deserve a{' '}
              <span className="text-forge-blue">conversation.</span>
            </h2>
            <p className="text-forge-secondary text-base leading-relaxed">
              Whether you're ready to start, have a question, or want to explore how this thinking applies to your business — we're here.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <ButtonLink to="/contact" variant="primary">
              Start a Project <span aria-hidden="true">↗</span>
            </ButtonLink>
            <ButtonLink to="/insights" variant="ghost">
              ← More Insights
            </ButtonLink>
          </div>
        </div>
      </SectionContainer>
    </>
  )
}
