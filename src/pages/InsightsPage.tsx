import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { insights } from '@/data/insights'
import { FOUNDER } from '@/data/brand'
import { useFormspree } from '@/hooks/useFormspree'
import {
  fetchAllInsightCountSummaries,
  type InsightCountSummary,
} from '@/lib/insightsEngagement'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'
import { InsightEngagementMeta } from '@/components/ui/InsightEngagement'

// ─── InsightsPage ─────────────────────────────────────────────────────────────
// Apple-grade editorial showcase architecture matching Work & Services:
//   1. Hero              — Original sunlit studio photography + L->R obsidian ticker
//   2. Featured Essay    — Clean 12-col editorial spotlight (zero glass boxes)
//   3. Editorial Archive — Zero-pill segmented filter + hairline search + 6-card grid
//   4. Reading Tracks    — Hairline 4-discipline directory wired to live filters
//   5. Founder & Dispatch— Unified Founder note + Formspree Forge Dispatch showcase
// ─────────────────────────────────────────────────────────────────────────────

const INSIGHTS_TICKER_ITEMS = [
  'BRAND STRATEGY',
  'POSITIONING',
  'VISUAL SYSTEMS',
  'DIGITAL AUTHORITY',
  'FOUNDER THINKING',
] as const

const DISCIPLINE_TABS = [
  'All',
  'Brand Strategy',
  'Visual Identity',
  'Digital & Web',
  'Founder Growth',
] as const

type DisciplineTab = (typeof DISCIPLINE_TABS)[number]

const READING_TRACKS: {
  num: string
  tab: Exclude<DisciplineTab, 'All'>
  title: string
  desc: string
  icon: IconName
}[] = [
  {
    num: '01',
    tab: 'Brand Strategy',
    title: 'Brand Strategy',
    desc: 'Sharpen market positioning so qualified buyers immediately understand your standard.',
    icon: 'target',
  },
  {
    num: '02',
    tab: 'Visual Identity',
    title: 'Visual Identity',
    desc: 'Turn positioning into typography, systems, and aesthetic restraint that compound trust.',
    icon: 'sparkles',
  },
  {
    num: '03',
    tab: 'Digital & Web',
    title: 'Digital & Web',
    desc: 'Structure websites and interfaces that win conviction before the first sales conversation.',
    icon: 'monitor',
  },
  {
    num: '04',
    tab: 'Founder Growth',
    title: 'Founder Growth',
    desc: 'Translate brand authority into pricing power, cleaner pipeline fit, and durable margin.',
    icon: 'trending',
  },
]

const DISPATCH_STANDARDS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'file', title: 'Actionable Frameworks', desc: 'Practical principles built for active founders.' },
  { icon: 'book', title: 'Strategy & Systems', desc: 'Positioning, identity craft, and digital conversion.' },
  { icon: 'users', title: 'Founder Perspective', desc: 'Field notes directly from studio engagements.' },
  { icon: 'chart', title: 'Considered Cadence', desc: 'Sent only when an essay merits your inbox.' },
]

const featured = insights.find((i) => i.isFeatured) ?? insights[0]

function matchesDisciplineTab(articleId: string, category: string, tab: DisciplineTab): boolean {
  if (tab === 'All') return true
  if (tab === 'Brand Strategy') {
    return category === 'brand-strategy' || articleId === 'redesign-without-strategy'
  }
  if (tab === 'Visual Identity') {
    return category === 'visual-identity' || articleId === 'redesign-without-strategy'
  }
  if (tab === 'Digital & Web') {
    return (
      articleId === 'the-first-five-seconds-above-the-fold' ||
      articleId === 'speed-is-perception' ||
      articleId === 'designing-for-mobile-first-executives' ||
      articleId === 'website-conviction-before-call' ||
      articleId === 'the-trust-deficit'
    )
  }
  if (tab === 'Founder Growth') {
    return category === 'growth' || articleId === 'what-positioning-actually-is'
  }
  return true
}

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState<DisciplineTab>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [dispatchEmail, setDispatchEmail] = useState('')
  const [dispatchError, setDispatchError] = useState<string | null>(null)
  const [formspreeState, submitDispatch] = useFormspree('myekkzkz')
  const [countsBySlug, setCountsBySlug] = useState<Record<string, InsightCountSummary>>({})

  useEffect(() => {
    let active = true
    fetchAllInsightCountSummaries(insights.map((item) => item.id))
      .then((summaries) => {
        if (active) setCountsBySlug(summaries)
      })
      .catch(() => {
        // Non-blocking fallback on archive index
      })
    return () => {
      active = false
    }
  }, [])

  const handleTrackSelect = (tab: Exclude<DisciplineTab, 'All'>) => {
    setActiveTab(tab)
    setSearchQuery('')
    document.getElementById('latest-perspectives')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDispatchSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = dispatchEmail.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setDispatchError('Please enter a valid email address.')
      return
    }
    setDispatchError(null)
    await submitDispatch({
      email: trimmed,
      _subject: 'Fortex Forge — Insights Dispatch Subscription',
      source: 'Insights Page Newsletter',
    })
  }

  const filteredArticles = insights.filter((article) => {
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.categoryLabel.toLowerCase().includes(q)

    return matchesDisciplineTab(article.id, article.category, activeTab) && matchesSearch
  })

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — ORIGINAL STUDIO SCENE WITH HIGH-CONTRAST OBSIDIAN TICKER
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[560px] h-[calc(100svh-64px)] sm:h-[calc(100svh-72px)] max-h-[760px] lg:max-h-[800px] flex flex-col justify-between border-b border-forge-border overflow-hidden bg-white"
        aria-labelledby="insights-hero-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/assets/insights/01-hero-mobile.webp"
            alt=""
            className="lg:hidden w-full h-full object-cover object-[50%_78%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <img
            src="/assets/insights/01-hero.webp"
            alt=""
            className="hidden lg:block w-full h-full object-cover object-[center_64%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          {/* Mobile top-window scrim leaving desk & wall typography crisp below */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 28%, rgba(255,255,255,0.08) 45%, transparent 62%)',
            }}
          />
          {/* Desktop upper-left window scrim protecting slat wall art & stacked books */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 58% at 18% 30%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.62) 54%, rgba(255,255,255,0) 100%)',
            }}
          />
        </div>

        <div className="container-standard relative z-10 w-full flex-1 flex flex-col justify-start items-center lg:items-start text-center lg:text-left pt-5 sm:pt-7 lg:pt-10 xl:pt-12 pb-4 sm:pb-6 lg:pb-8">
          <div className="max-w-md lg:max-w-[420px] xl:max-w-[445px] w-full flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow tone="blue" center className="lg:justify-start lg:text-left mb-2 sm:mb-2.5">
                INSIGHTS
              </SectionEyebrow>
            </div>

            <h1
              id="insights-hero-heading"
              className="hero-enter-2 font-display text-[1.75rem] sm:text-4xl lg:text-[2.85rem] xl:text-[3.2rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.08] mb-2.5 sm:mb-3.5 text-balance"
            >
              Ideas for a clearer,{' '}
              <span className="text-forge-blue">stronger tomorrow.</span>
            </h1>

            <p className="hero-enter-3 text-[13.5px] sm:text-[15px] lg:text-[16px] text-forge-secondary max-w-[330px] sm:max-w-md lg:max-w-[395px] mb-3.5 sm:mb-5 leading-relaxed">
              Practical thinking on brand positioning, visual craft, and digital authority for ambitious founders.
            </p>

            <div className="hero-enter-4 flex flex-nowrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <ButtonAnchor
                href="#latest-perspectives"
                variant="primary"
                size="md"
                className="px-4 py-2 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap"
              >
                Explore Essays <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonLink
                to={featured.href}
                variant="ghost"
                size="md"
                className="bg-white/95 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap"
              >
                Read Featured Essay
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* High-Contrast Anchored Obsidian Marquee */}
        <div
          className="relative z-10 w-full bg-forge-ink text-white border-t border-white/10 py-3 sm:py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee-ltr">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
                {INSIGHTS_TICKER_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8 sm:gap-12">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/80 whitespace-nowrap">
                      {item}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-forge-blue shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. FEATURED ESSAY SPOTLIGHT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="featured-insight"
        className="py-20 sm:py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="featured-insight-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  FEATURED ESSAY
                </SectionEyebrow>
                <h2
                  id="featured-insight-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em]"
                >
                  Start with our flagship thesis.
                </h2>
              </div>
              <p className="text-sm text-forge-muted max-w-sm leading-relaxed">
                Fifteen long-form essays written for founders building high-trust companies.
              </p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <Link
              to={featured.href}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-forge-border bg-forge-surface shadow-card hover:shadow-elevated transition-all duration-standard ease-forge"
            >
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-forge-container overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-forge"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-forge-blue mb-4">
                    <span>{featured.categoryLabel}</span>
                    <span aria-hidden="true" className="text-forge-muted">·</span>
                    <span className="text-forge-muted">{featured.readTime}</span>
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
                      <div className="text-xs text-forge-muted">
                        <time dateTime={featured.publishedAt}>
                          {new Date(featured.publishedAt).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </time>
                      </div>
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
                      Read Full Essay <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. EDITORIAL ARCHIVE — ZERO-PILL SEGMENTED FILTER + SEARCH + 6 ESSAYS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="latest-perspectives"
        className="py-20 sm:py-28 bg-forge-surface border-b border-forge-border"
        aria-labelledby="latest-heading"
      >
        <div className="container-standard">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <SectionEyebrow tone="blue" className="mb-3">
                EDITORIAL ARCHIVE
              </SectionEyebrow>
              <h2
                id="latest-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
              >
                Thinking designed to{' '}
                <span className="text-forge-blue">sharpen execution.</span>
              </h2>
            </div>
            <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
              Practical perspectives on brand clarity, digital product craft, and commercial authority.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-forge-border">
            <div
              className="flex flex-wrap items-center gap-2 self-start"
              role="group"
              aria-label="Filter essays by discipline"
            >
              {DISCIPLINE_TABS.map((tab) => {
                const isActive = activeTab === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-all duration-fast whitespace-nowrap ${
                      isActive
                        ? 'bg-forge-ink border-forge-ink text-white shadow-subtle'
                        : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink hover:border-forge-ink/30'
                    }`}
                    aria-pressed={isActive}
                  >
                    {tab}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64 lg:w-72">
                <label htmlFor="insights-search" className="sr-only">
                  Search essays
                </label>
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-forge-muted">
                  <ForgeIcon name="search" className="w-4 h-4" />
                </div>
                <input
                  id="insights-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search essays or topics..."
                  className="w-full pl-10 pr-9 py-2.5 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-xl border border-forge-border text-xs sm:text-sm focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-forge-muted hover:text-forge-ink"
                  >
                    <ForgeIcon name="cross" className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <span className="text-xs font-mono uppercase tracking-wider text-forge-muted tabular-nums whitespace-nowrap shrink-0">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'Essay' : 'Essays'}
              </span>
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div
              key={`${activeTab}-${searchQuery}`}
              className={`grid gap-7 ${
                filteredArticles.length > 0 && filteredArticles.length % 3 === 0
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : filteredArticles.length === 1
                    ? 'grid-cols-1 max-w-xl'
                    : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredArticles.map((article, idx) => (
                <Link
                  key={article.id}
                  to={article.href}
                  style={{ animationDelay: `${Math.min(idx, 5) * 50}ms` }}
                  className="animate-fade-up group flex flex-col bg-forge-canvas rounded-2xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated transition-all duration-standard ease-forge hover:-translate-y-1"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-forge-container">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-forge"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-forge-muted mb-2.5">
                        <span className="font-mono font-bold uppercase tracking-wider text-forge-blue">
                          {article.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.publishedAt}>
                          {new Date(article.publishedAt).toLocaleDateString('en-GB', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </time>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-forge-ink tracking-[-0.02em] mb-2.5 leading-snug group-hover:text-forge-blue transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-sm text-forge-secondary line-clamp-3 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-forge-border flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-forge-muted truncate">{article.author.name}</span>
                      <div className="flex items-center gap-3.5 shrink-0">
                        {countsBySlug[article.id] && (
                          <InsightEngagementMeta
                            likesCount={countsBySlug[article.id].likesCount}
                            commentsCount={countsBySlug[article.id].commentsCount}
                          />
                        )}
                        <span className="text-forge-ink group-hover:text-forge-blue transition-colors whitespace-nowrap">
                          Read Essay <span aria-hidden="true">↗</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-forge-canvas rounded-2xl border border-forge-border p-8 max-w-xl mx-auto shadow-card">
              <div className="w-11 h-11 rounded-xl bg-forge-surface border border-forge-border flex items-center justify-center mx-auto mb-4 text-forge-muted">
                <ForgeIcon name="search" className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-forge-ink mb-2">No essays match that filter</h3>
              <p className="text-sm text-forge-secondary mb-6 leading-relaxed">
                {searchQuery
                  ? `No published essays matched "${searchQuery}". Try another keyword or reset filters.`
                  : 'No articles found in this discipline.'}
              </p>
              <Button
                variant="inverse"
                size="sm"
                onClick={() => {
                  setSearchQuery('')
                  setActiveTab('All')
                }}
              >
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. DISCIPLINE READING INDEX — CLEAN HAIRLINE MATRIX (ZERO IMAGE CLONING)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="topics"
        className="py-20 sm:py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="topics-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  READING TRACKS
                </SectionEyebrow>
                <h2
                  id="topics-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
                >
                  Choose the discipline{' '}
                  <span className="text-forge-blue">closest to your stage.</span>
                </h2>
              </div>
              <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
                Select a track to jump directly to focused essays inside the editorial archive.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-forge-border rounded-2xl bg-forge-surface overflow-hidden divide-y md:divide-y-0 md:divide-x divide-forge-border">
              {READING_TRACKS.map((track) => {
                const trackCount = insights.filter((article) =>
                  matchesDisciplineTab(article.id, article.category, track.tab)
                ).length

                return (
                  <button
                    key={track.num}
                    type="button"
                    onClick={() => handleTrackSelect(track.tab)}
                    className="group text-left p-7 flex flex-col justify-between hover:bg-forge-canvas transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue focus-visible:ring-inset"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border text-forge-blue flex items-center justify-center group-hover:bg-forge-blue group-hover:text-white group-hover:border-forge-blue transition-colors">
                          <ForgeIcon name={track.icon} className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-mono font-bold text-forge-muted tabular-nums">
                          {track.num} · {trackCount} {trackCount === 1 ? 'Essay' : 'Essays'}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-forge-ink mb-2 group-hover:text-forge-blue transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-sm text-forge-secondary leading-relaxed mb-6">
                        {track.desc}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                      Filter {track.title} <span aria-hidden="true">↗</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. FOUNDER PERSPECTIVE & THE FORGE DISPATCH (LIVE FORMSPREE NEWSLETTER)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="dispatch"
        className="py-20 sm:py-28 bg-forge-surface border-b border-forge-border"
        aria-labelledby="dispatch-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Founder Note */}
            <Reveal className="lg:col-span-5 flex">
              <div className="w-full bg-forge-canvas border border-forge-border rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-card">
                <div>
                  <SectionEyebrow tone="blue" className="mb-5">
                    FROM THE FOUNDER
                  </SectionEyebrow>

                  <blockquote className="font-display text-xl sm:text-2xl font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-5">
                    &ldquo;Clarity is not cosmetic. It is the commercial infrastructure that earns trust before you enter the room.&rdquo;
                  </blockquote>

                  <p className="text-sm sm:text-base text-forge-secondary leading-relaxed mb-8">
                    Every essay published here grows out of real positioning workshops, identity builds, and digital launches with ambitious teams.
                  </p>
                </div>

                <div className="pt-6 border-t border-forge-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={FOUNDER.portraitSrc}
                      alt={FOUNDER.portraitAlt}
                      className="w-12 h-12 rounded-full object-cover object-top border border-forge-border shrink-0"
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <p className="font-display font-bold text-sm text-forge-ink">{FOUNDER.name}</p>
                      <p className="text-xs text-forge-muted">{FOUNDER.role}</p>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
                  >
                    Work With Us <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* The Forge Dispatch — Obsidian + Basalt Banner + Live Formspree Subscription */}
            <Reveal delay={80} className="lg:col-span-7 flex">
              <div className="w-full bg-forge-ink text-white rounded-2xl overflow-hidden border border-forge-ink shadow-elevated grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 relative min-h-[220px] sm:min-h-full overflow-hidden bg-forge-ink">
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
                        'linear-gradient(180deg, rgba(13,17,23,0.12) 0%, rgba(13,17,23,0.45) 100%)',
                    }}
                  />
                </div>

                <div className="sm:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <SectionEyebrow tone="light" className="mb-4">
                      THE FORGE DISPATCH
                    </SectionEyebrow>
                    <h2
                      id="dispatch-heading"
                      className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em] leading-[1.15] mb-3"
                    >
                      Sharp perspective.{' '}
                      <span className="text-forge-blue-soft">Zero noise.</span>
                    </h2>
                    <p className="text-sm text-white/75 leading-relaxed mb-7">
                      Receive each new long-form essay on brand positioning, identity systems, and web authority straight to your inbox.
                    </p>
                  </div>

                  <div>
                    {formspreeState.succeeded ? (
                      <div
                        className="rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-sm text-white flex items-start gap-3"
                        role="status"
                        aria-live="polite"
                      >
                        <ForgeIcon name="check" className="w-5 h-5 text-forge-blue-soft shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">You&apos;re subscribed to The Forge Dispatch.</p>
                          <p className="text-xs text-white/70 mt-1">
                            We&apos;ll send the next essay directly to {dispatchEmail}.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleDispatchSubmit} noValidate className="space-y-3">
                        <input
                          type="text"
                          name="_gotcha"
                          tabIndex={-1}
                          autoComplete="off"
                          className="sr-only"
                          aria-hidden="true"
                        />
                        <div className="flex flex-col sm:flex-row gap-2.5">
                          <label htmlFor="newsletter-email" className="sr-only">
                            Email address for The Forge Dispatch
                          </label>
                          <input
                            id="newsletter-email"
                            type="email"
                            required
                            value={dispatchEmail}
                            onChange={(e) => {
                              setDispatchEmail(e.target.value)
                              if (dispatchError) setDispatchError(null)
                            }}
                            placeholder="founder@company.com"
                            className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white placeholder:text-white/45 border border-white/20 text-sm focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/30"
                          />
                          <Button
                            type="submit"
                            variant="primary"
                            size="md"
                            disabled={formspreeState.submitting}
                            className="shrink-0 whitespace-nowrap"
                          >
                            {formspreeState.submitting ? 'Subscribing...' : 'Subscribe ↗'}
                          </Button>
                        </div>

                        {(dispatchError || formspreeState.errors.length > 0) && (
                          <p className="text-xs text-red-300" role="alert">
                            {dispatchError ?? formspreeState.errors[0]?.message}
                          </p>
                        )}
                      </form>
                    )}
                    <p className="text-xs text-white/55 mt-3">No spam. Unsubscribe in one click anytime.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Grounded 4-Column Dispatch Promise Hairline Strip */}
          <Reveal delay={110}>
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
