import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { canonicalInsights } from '@/data/insights'
import { FOUNDER } from '@/data/brand'
import { INSIGHT_CATEGORIES, INSIGHT_FORMATS } from '@/data/insightTaxonomy'
import {
  computeCategoryCounts,
  formatPublishedDate,
  formatReadingTimeLabel,
  loadPublishedArticles,
} from '@/lib/insightCms'
import {
  fetchAllInsightCountSummaries,
  type InsightCountSummary,
} from '@/lib/insightsEngagement'
import type { Insight, InsightFormat } from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import FormatBadge from '@/components/insights/FormatBadge'
import ArticleCard from '@/components/insights/ArticleCard'
import DispatchSignupForm from '@/components/insights/DispatchSignupForm'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonAnchor, ButtonLink } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'
import { InsightEngagementMeta } from '@/components/ui/InsightEngagement'
import heroDesktopImg from '@/assets/images/fortex_insight_hero_desktop_seamless_1797793435194.jpg'
import heroMobileImg from '@/assets/images/fortex_insight_hero_mobile_1797793420249.jpg'

// ─── InsightsPage — Fortex Insight Hybrid Publication Homepage ───────────────
// Flow:
//   1. Hero                 — "Ideas. Perspectives. Developments." + studio photography
//   2. Featured Story       — Flagship 12-col editorial spotlight
//   3. Latest Publications  — Format filter pills + paginated grid ("Load More")
//   4. Explore Categories   — 5 Editorial Pillars with exact dynamic published counts
//   5. Editor's Picks       — Curated high-signal essays
//   6. From the Founder     — Ayobami Egbewole note + About Fortex Insight anchor
//   7. Forge Dispatch       — Obsidian newsletter showcase (Firestore subscriptions)
// ──────────────────────────────────────────────────────────────────────────────

const CATEGORY_ICONS: Record<string, IconName> = {
  business: 'trending',
  'brand-design': 'sparkles',
  technology: 'monitor',
  'ai-digital-systems': 'code',
  developments: 'rocket',
}

const DISPATCH_STANDARDS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'file', title: 'Actionable Frameworks', desc: 'Practical ideas built for active operators.' },
  { icon: 'book', title: 'Five Editorial Pillars', desc: 'Business, design, tech, AI systems, and news.' },
  { icon: 'users', title: 'Direct From Builders', desc: 'Field notes from Fortex Forge engagements.' },
  { icon: 'chart', title: 'Considered Cadence', desc: 'Sent only when an issue earns your inbox.' },
]

const PAGE_SIZE = 6

export default function InsightsPage() {
  const [articles, setArticles] = useState<Insight[]>(canonicalInsights)
  const [activeFormat, setActiveFormat] = useState<InsightFormat | 'all'>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [countsBySlug, setCountsBySlug] = useState<Record<string, InsightCountSummary>>({})

  useEffect(() => {
    let active = true
    loadPublishedArticles()
      .then((list) => {
        if (active && list.length > 0) setArticles(list)
      })
      .catch(() => {
        // Keep bundled canonical articles visible immediately
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchAllInsightCountSummaries(articles.map((item) => item.id))
      .then((summaries) => {
        if (active) setCountsBySlug(summaries)
      })
      .catch(() => {
        // Non-blocking fallback
      })
    return () => {
      active = false
    }
  }, [articles])

  const featured = useMemo(
    () => articles.find((a) => a.isFeatured) ?? articles[0],
    [articles]
  )

  const categoryCounts = useMemo(
    () => computeCategoryCounts(articles),
    [articles]
  )

  const filteredLatest = useMemo(() => {
    if (activeFormat === 'all') return articles
    return articles.filter((a) => a.format === activeFormat)
  }, [articles, activeFormat])

  const visibleLatest = filteredLatest.slice(0, visibleCount)
  const hasMoreLatest = visibleCount < filteredLatest.length

  const editorsPicks = useMemo(() => {
    const picked = articles.filter((a) => a.isEditorsPick && a.id !== featured?.id)
    if (picked.length >= 3) return picked.slice(0, 3)
    const fallback = articles.filter((a) => a.id !== featured?.id && !picked.includes(a))
    return [...picked, ...fallback].slice(0, 3)
  }, [articles, featured])

  const handleFormatChange = (format: InsightFormat | 'all') => {
    setActiveFormat(format)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <>
      <InsightSeo
        title="Fortex Insight — Ideas. Perspectives. Developments."
        description="The official publication of Fortex Forge. Explore the ideas shaping business, the technologies changing industries, and the developments moving things forward."
        canonicalPath="/insights"
      />

      <InsightSubNav />

      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — HYBRID PUBLICATION POSITIONING
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[490px] sm:min-h-[540px] h-[calc(100svh-142px)] sm:h-[calc(100svh-124px)] max-h-[680px] lg:max-h-[720px] flex flex-col justify-between border-b border-forge-border overflow-hidden bg-white"
        aria-labelledby="insights-hero-heading"
      >
        {/* Seamless Editorial Architectural Backdrop (Zero Text, Zero Clutter) */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={heroMobileImg}
            alt=""
            className="lg:hidden w-full h-full object-cover object-[50%_100%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <img
            src={heroDesktopImg}
            alt=""
            className="hidden lg:block w-full h-full object-cover object-[right_center]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          {/* Mobile top luminance veil ensuring effortless typography legibility */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.9) 34%, rgba(255,255,255,0.42) 52%, rgba(255,255,255,0) 68%)',
            }}
          />
          {/* Desktop horizontal gallery-white fade preserving the glass sculpture on the right */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.9) 36%, rgba(255,255,255,0.52) 54%, rgba(255,255,255,0.08) 70%, rgba(255,255,255,0) 82%)',
            }}
          />
        </div>

        <div className="container-standard relative z-10 w-full flex-1 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left pt-8 sm:pt-10 lg:pt-0 pb-6 lg:pb-0">
          <div className="max-w-lg lg:max-w-[540px] w-full flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow tone="blue" center className="lg:justify-start lg:text-left mb-3 sm:mb-3.5">
                The official publication of Fortex Forge.
              </SectionEyebrow>
            </div>

            <h1
              id="insights-hero-heading"
              className="hero-enter-2 font-display text-[2rem] sm:text-4xl lg:text-[3.25rem] xl:text-[3.65rem] font-bold tracking-[-0.032em] text-forge-ink leading-[1.05] mb-3.5 sm:mb-4 text-balance"
            >
              Ideas. Perspectives.{' '}
              <span className="text-forge-blue">Developments.</span>
            </h1>

            <p className="hero-enter-3 text-[14.5px] sm:text-[16px] lg:text-[17.5px] text-forge-secondary max-w-[340px] sm:max-w-md lg:max-w-[465px] mb-6 sm:mb-7 leading-[1.6]">
              Explore the ideas shaping business, the technologies changing industries, and the developments moving things forward.
            </p>

            <div className="hero-enter-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <ButtonAnchor
                href="#latest-publications"
                variant="primary"
                size="md"
                className="px-5 py-2.5 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap"
              >
                Explore Articles <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonLink
                to="/insights/articles"
                variant="ghost"
                size="md"
                className="bg-white/95 backdrop-blur-sm border-forge-border hover:border-forge-ink/25 px-5 py-2.5 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap tabular-nums"
              >
                Full Archive ({articles.length})
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* High-Contrast Anchored Obsidian Category Ticker (Pauseable + Accessible + Linked) */}
        <div
          className="group relative z-10 w-full bg-forge-ink text-white border-t border-white/10 py-3 sm:py-3.5 overflow-hidden"
          role="region"
          aria-label="Editorial pillars"
        >
          {/* Animated track (pauses on hover/focus, hidden under prefers-reduced-motion) */}
          <div className="forge-marquee-track flex w-max animate-marquee-ltr group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
                aria-hidden={dup === 1 ? true : undefined}
              >
                {INSIGHT_CATEGORIES.map((cat) => (
                  <span key={`${dup}-${cat.slug}`} className="inline-flex items-center gap-8 sm:gap-12">
                    <Link
                      to={`/insights/category/${cat.slug}`}
                      tabIndex={dup === 1 ? -1 : undefined}
                      className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-forge-blue focus-visible:outline-offset-2"
                    >
                      {cat.name}
                    </Link>
                    <span className="w-1.5 h-1.5 rounded-full bg-forge-blue shrink-0" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Static accessible fallback for prefers-reduced-motion: reduce */}
          <div className="forge-marquee-static hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5">
            {INSIGHT_CATEGORIES.map((cat) => (
              <Link
                key={`static-${cat.slug}`}
                to={`/insights/category/${cat.slug}`}
                className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-white/85 hover:text-white transition-colors whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. FEATURED STORY
      ════════════════════════════════════════════════════════════════════ */}
      {featured && (
        <section
          id="featured-story"
          className="py-16 sm:py-24 bg-forge-canvas border-b border-forge-border"
          aria-labelledby="featured-story-heading"
        >
          <div className="container-standard">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <SectionEyebrow tone="blue" className="mb-3">
                    FEATURED STORY
                  </SectionEyebrow>
                  <h2
                    id="featured-story-heading"
                    className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em]"
                  >
                    Start with our flagship thesis.
                  </h2>
                </div>
                <p className="text-sm text-forge-muted max-w-sm leading-relaxed tabular-nums">
                  {articles.length} published {articles.length === 1 ? 'piece' : 'pieces'} across five editorial pillars.
                </p>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <Link
                to={`/insights/${featured.id}`}
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-forge-border bg-forge-surface shadow-card hover:shadow-elevated transition-all duration-standard ease-forge"
              >
                <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-forge-container overflow-hidden">
                  <img
                    src={featured.coverImage}
                    alt={featured.coverAlt || featured.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-forge"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <FormatBadge format={featured.format} />
                      <span className="text-xs font-medium text-forge-blue">
                        {featured.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-forge-muted text-xs">·</span>
                      <span className="text-xs text-forge-muted tabular-nums">
                        {formatReadingTimeLabel(featured.readingTime, featured.readTime)}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.15] mb-4 group-hover:text-forge-blue transition-colors">
                      {featured.title}
                    </h3>

                    <p className="text-sm sm:text-base text-forge-secondary leading-relaxed">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-8 border-t border-forge-border flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={featured.author.avatarSrc ?? FOUNDER.portraitSrc}
                        alt={featured.author.name}
                        className="w-10 h-10 rounded-full object-cover object-top border border-forge-border shrink-0"
                      />
                      <div>
                        <div className="text-sm font-semibold text-forge-ink">{featured.author.name}</div>
                        <time dateTime={featured.publishedAt} className="text-xs text-forge-muted">
                          {formatPublishedDate(featured.publishedAt, 'long')}
                        </time>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {countsBySlug[featured.id] && (
                        <InsightEngagementMeta
                          likesCount={countsBySlug[featured.id].likesCount}
                          commentsCount={countsBySlug[featured.id].commentsCount}
                        />
                      )}
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-forge-blue group-hover:translate-x-0.5 transition-transform">
                        Read Story <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          3. LATEST PUBLICATIONS (FORMAT FILTERS + PAGINATED LOAD MORE)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="latest-publications"
        className="py-16 sm:py-24 bg-forge-surface border-b border-forge-border scroll-mt-24"
        aria-labelledby="latest-publications-heading"
      >
        <div className="container-standard">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
            <div>
              <SectionEyebrow tone="blue" className="mb-3">
                LATEST PUBLICATIONS
              </SectionEyebrow>
              <h2
                id="latest-publications-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
              >
                Insights, perspectives &amp;{' '}
                <span className="text-forge-blue">official dispatches.</span>
              </h2>
            </div>

            <Link
              to="/insights/articles"
              className="text-sm font-semibold text-forge-blue hover:underline whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              Browse Full Archive <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Interactive Format Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9 pb-6 border-b border-forge-border">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter publications by format"
            >
              <button
                type="button"
                onClick={() => handleFormatChange('all')}
                aria-pressed={activeFormat === 'all'}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap min-h-[40px] ${
                  activeFormat === 'all'
                    ? 'bg-forge-ink border-forge-ink text-white'
                    : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink hover:border-forge-ink/30'
                }`}
              >
                All Formats
              </button>

              {INSIGHT_FORMATS.map((fmt) => {
                const isActive = activeFormat === fmt.slug
                return (
                  <button
                    key={fmt.slug}
                    type="button"
                    onClick={() => handleFormatChange(fmt.slug)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap min-h-[40px] ${
                      isActive
                        ? 'bg-forge-ink border-forge-ink text-white'
                        : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink hover:border-forge-ink/30'
                    }`}
                  >
                    {fmt.shortLabel}
                  </button>
                )
              })}
            </div>

            <span className="text-xs font-mono uppercase tracking-wider text-forge-muted tabular-nums whitespace-nowrap shrink-0">
              Showing {visibleLatest.length} of {filteredLatest.length}
            </span>
          </div>

          {visibleLatest.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visibleLatest.map((article, idx) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    engagement={countsBySlug[article.id]}
                    index={idx}
                  />
                ))}
              </div>

              {hasMoreLatest && (
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More Publications ({filteredLatest.length - visibleCount} remaining)
                  </Button>
                  <ButtonLink to="/insights/articles" variant="text">
                    Search Full Archive →
                  </ButtonLink>
                </div>
              )}
            </>
          ) : (
            <div className="py-14 text-center bg-forge-canvas rounded-2xl border border-forge-border p-8 max-w-xl mx-auto">
              <h3 className="font-display font-bold text-lg text-forge-ink mb-2">
                No {INSIGHT_FORMATS.find((f) => f.slug === activeFormat)?.shortLabel} entries yet
              </h3>
              <p className="text-sm text-forge-secondary mb-6 leading-relaxed">
                New announcements and product updates appear here as soon as they are published from the editorial desk.
              </p>
              <Button variant="inverse" size="sm" onClick={() => handleFormatChange('all')}>
                View All Formats
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. EXPLORE CATEGORIES — 5 EDITORIAL PILLARS (DYNAMIC COUNTS)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="explore-categories"
        className="py-16 sm:py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="categories-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  EXPLORE CATEGORIES
                </SectionEyebrow>
                <h2
                  id="categories-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
                >
                  Five pillars covering{' '}
                  <span className="text-forge-blue">what we build &amp; learn.</span>
                </h2>
              </div>
              <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
                Every piece belongs to one primary pillar so counts always match the live published archive.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-forge-border rounded-2xl bg-forge-surface overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-forge-border">
              {INSIGHT_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.slug] ?? 0
                return (
                  <Link
                    key={cat.slug}
                    to={`/insights/category/${cat.slug}`}
                    className="group p-6 flex flex-col justify-between hover:bg-forge-canvas transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border text-forge-blue flex items-center justify-center group-hover:bg-forge-blue group-hover:text-white group-hover:border-forge-blue transition-colors shrink-0">
                          <ForgeIcon name={CATEGORY_ICONS[cat.slug] ?? 'file'} className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono font-bold text-forge-muted tabular-nums">
                          0{cat.order} · {count}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-forge-ink leading-snug mb-2 group-hover:text-forge-blue transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-forge-secondary leading-relaxed mb-6">
                        {cat.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                      Explore <span aria-hidden="true">↗</span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. EDITOR'S PICKS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="editors-picks"
        className="py-16 sm:py-24 bg-forge-surface border-b border-forge-border"
        aria-labelledby="editors-picks-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  EDITOR&apos;S PICKS
                </SectionEyebrow>
                <h2
                  id="editors-picks-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em]"
                >
                  Essential reading from the desk.
                </h2>
              </div>
              <Link
                to="/insights/articles"
                className="text-xs sm:text-sm font-semibold text-forge-blue hover:underline whitespace-nowrap"
              >
                All Articles ↗
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {editorsPicks.map((pick, idx) => (
              <ArticleCard
                key={pick.id}
                article={pick}
                engagement={countsBySlug[pick.id]}
                index={idx}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. FROM THE FOUNDER & ABOUT FORTEX INSIGHT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="about-insight"
        className="py-16 sm:py-24 bg-forge-canvas border-b border-forge-border scroll-mt-24"
        aria-labelledby="founder-note-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <Reveal className="lg:col-span-7 flex">
              <div className="w-full bg-forge-surface border border-forge-border rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col justify-between shadow-card">
                <div>
                  <SectionEyebrow tone="blue" className="mb-5">
                    FROM THE FOUNDER
                  </SectionEyebrow>

                  <h2 id="founder-note-heading" className="sr-only">
                    From the Founder — {FOUNDER.name}
                  </h2>

                  <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-5">
                    &ldquo;Clarity is not cosmetic. It is the commercial infrastructure that earns trust before you enter the room.&rdquo;
                  </blockquote>

                  <p className="text-sm sm:text-base text-forge-secondary leading-relaxed mb-8">
                    Every article, perspective, and development note published in Fortex Insight grows out of real positioning workshops, identity systems, product launches, and engineering decisions across Fortex Forge Ltd.
                  </p>
                </div>

                <div className="pt-6 border-t border-forge-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={FOUNDER.portraitSrc}
                      alt={FOUNDER.portraitAlt}
                      className="w-12 h-12 rounded-full object-cover object-top border border-forge-border shrink-0"
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <p className="font-display font-bold text-sm text-forge-ink">{FOUNDER.name}</p>
                      <p className="text-xs text-forge-muted">{FOUNDER.role}, Fortex Forge Ltd</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Link
                      to="/insights/authors"
                      className="text-xs font-semibold text-forge-ink hover:text-forge-blue whitespace-nowrap"
                    >
                      View Authors
                    </Link>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
                    >
                      Work With Us <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={70} className="lg:col-span-5 flex">
              <div className="w-full bg-forge-canvas border border-forge-border rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-card">
                <div>
                  <SectionEyebrow tone="blue" className="mb-4">
                    ABOUT FORTEX INSIGHT
                  </SectionEyebrow>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-4">
                    Independent thinking. Official developments.
                  </h3>
                  <p className="text-sm text-forge-secondary leading-relaxed mb-6">
                    Fortex Insight is where we unpack how modern businesses are built, positioned, and run. Expect practical essays, honest perspectives, and official updates from across the Fortex Forge ecosystem, written clearly, without the noise.
                  </p>
                </div>

                <div className="pt-5 border-t border-forge-border flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
                  <a
                    href="#explore-categories"
                    className="inline-flex items-center gap-1.5 text-forge-ink hover:text-forge-blue transition-colors whitespace-nowrap"
                  >
                    <span>Explore Categories</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <Link
                    to="/insights/authors"
                    className="inline-flex items-center gap-1.5 text-forge-ink hover:text-forge-blue transition-colors whitespace-nowrap"
                  >
                    <span>Meet the Authors</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          7. FORGE DISPATCH NEWSLETTER
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="dispatch"
        className="py-16 sm:py-24 bg-forge-surface border-b border-forge-border"
        aria-labelledby="dispatch-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="w-full bg-forge-ink text-white rounded-2xl overflow-hidden border border-forge-ink shadow-elevated grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full overflow-hidden bg-forge-ink">
                <img
                  src="/assets/insights/05-newsletter-banner.webp"
                  alt="Basalt architectural block engraved with Clarity Creates Opportunity"
                  className="w-full h-full object-cover object-[18%_center]"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(13,17,23,0.12) 0%, rgba(13,17,23,0.48) 100%)',
                  }}
                />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <SectionEyebrow tone="light" className="mb-4">
                    FORGE DISPATCH
                  </SectionEyebrow>
                  <h2
                    id="dispatch-heading"
                    className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.15] mb-3"
                  >
                    Sharp perspective.{' '}
                    <span className="text-forge-blue-soft">Zero noise.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-8 max-w-xl">
                    Every issue pairs our newest long-form insights and perspectives with official developments across Fortex Forge and its ecosystem.
                  </p>
                </div>

                <div>
                  <DispatchSignupForm source="Insights Homepage" tone="dark" idPrefix="home-dispatch" />
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-xs text-white/60">
                    <span>No spam. Unsubscribe anytime.</span>
                    <Link to="/insights/dispatch" className="text-white/80 hover:text-white underline underline-offset-4">
                      Learn about Forge Dispatch →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-8 bg-forge-canvas border border-forge-border rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-forge-border">
              {DISPATCH_STANDARDS.map((item) => (
                <div key={item.title} className="p-5 flex items-start gap-3.5">
                  <ForgeIcon name={item.icon} className="w-4 h-4 text-forge-blue shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">{item.title}</h3>
                    <p className="text-xs text-forge-secondary mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
