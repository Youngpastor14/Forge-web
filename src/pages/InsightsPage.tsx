import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { insights } from '@/data/insights'
import { FOUNDER } from '@/data/brand'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Reveal from '@/components/ui/Reveal'
import MobileHeroStage from '@/components/ui/MobileHeroStage'
import { Button, ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'

// ─── InsightsPage ─────────────────────────────────────────────────────────────
// Clean editorial architecture:
//   1. Hero             — Editorial intro + primary anchor CTA
//   2. Featured Insight — Spotlight editorial + direct link
//   3. Latest Thinking  — Single canonical Search (#insights-search) + Category Filter Grid
//   4. Explore Topics   — Interactive topic cards connected directly to category filter
//   5. From The Founder — Perspective & editorial quote
//   6. Stay Sharp       — Single dedicated newsletter subscription section
// ─────────────────────────────────────────────────────────────────────────────

const featured = insights.find((i) => i.isFeatured) ?? insights[0]

const CATEGORIES = ['All', 'Brand Strategy', 'Positioning', 'Identity', 'Digital', 'Business'] as const

const TOPICS: {
  title: string
  tabTarget: (typeof CATEGORIES)[number]
  searchTarget?: string
  desc: string
  count: string
  icon: IconName
  img: string
}[] = [
  {
    title: 'Brand Strategy',
    tabTarget: 'Brand Strategy',
    desc: 'Position clearly. Attract the right opportunities.',
    count: 'Positioning & Clarity',
    icon: 'target',
    img: '/assets/insights/what-positioning-actually-is/cover.webp',
  },
  {
    title: 'Identity',
    tabTarget: 'Identity',
    desc: 'Turn strategy into a visual system that builds trust.',
    count: 'Visual Systems',
    icon: 'sparkles',
    img: '/assets/insights/logo-is-not-a-brand/cover.webp',
  },
  {
    title: 'Digital',
    tabTarget: 'Digital',
    desc: 'Web, product and digital experiences that perform.',
    count: 'Conversion & Web',
    icon: 'monitor',
    img: '/assets/insights/pricing-and-brand-authority/cover.webp',
  },
  {
    title: 'Business',
    tabTarget: 'Business',
    desc: 'Practical insights to help you grow and operate better.',
    count: 'Authority & Growth',
    icon: 'chart',
    img: '/assets/insights/the-trust-deficit/cover.webp',
  },
  {
    title: 'Redesigns',
    tabTarget: 'All',
    searchTarget: 'redesign',
    desc: 'Why visual resets only work when grounded in positioning.',
    count: 'Strategy in Practice',
    icon: 'compass',
    img: '/assets/insights/redesign-without-strategy/cover.webp',
  },
]

const NEWSLETTER_BENEFITS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'file', title: 'Actionable Ideas', desc: 'Practical insights you can apply to your business.' },
  { icon: 'book', title: 'Wide Topics', desc: 'Brand strategy, positioning, identity, digital and more.' },
  { icon: 'users', title: 'Built for Founders', desc: 'Written with ambitious founders in mind.' },
  { icon: 'chart', title: 'Consistent Value', desc: 'New insights, straight to your inbox.' },
]

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (subscribedEmail.trim()) {
      setIsSubscribed(true)
    }
  }

  const handleTopicSelect = (tab: string, search?: string) => {
    setActiveTab(tab)
    setSearchQuery(search ?? '')
    document.getElementById('latest-perspectives')?.scrollIntoView({ behavior: 'smooth' })
  }

  const filteredArticles = insights.filter((article) => {
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.categoryLabel.toLowerCase().includes(q)

    const matchesTab =
      activeTab === 'All' ||
      article.categoryLabel.toLowerCase() === activeTab.toLowerCase() ||
      (activeTab === 'Brand Strategy' && article.category === 'brand-strategy') ||
      (activeTab === 'Positioning' && article.category === 'brand-strategy') ||
      (activeTab === 'Digital' && (article.category === 'process' || article.category === 'growth')) ||
      (activeTab === 'Identity' && article.category === 'visual-identity') ||
      (activeTab === 'Business' && article.category === 'growth')

    return matchesTab && matchesSearch
  })

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full min-h-0 py-8 sm:py-12 lg:py-32 lg:min-h-[82vh] flex flex-col justify-between bg-forge-canvas border-b border-forge-border overflow-hidden"
        aria-labelledby="insights-hero-heading"
      >
        <div className="hidden lg:block absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <ResponsiveImage
            desktopSrc="/assets/insights/01-hero.webp"
            mobileSrc="/assets/insights/01-hero-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-right-center mix-blend-multiply opacity-100"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent lg:w-[60%] pointer-events-none" />
        </div>

        <div className="relative z-10 container-wide w-full pt-2 pb-4 lg:pt-24 lg:pb-12 flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
          <div className="max-w-xl flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow tone="blue" center className="lg:justify-start lg:text-left">INSIGHTS</SectionEyebrow>
            </div>

            <h1
              id="insights-hero-heading"
              className="hero-enter-2 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.08] mb-5 sm:mb-6"
            >
              Ideas for a clearer,<br />
              <span className="text-forge-blue">stronger tomorrow.</span>
            </h1>

            <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary mb-7 sm:mb-9 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Practical thoughts on branding, business, and digital growth for founders who want to do it right.
            </p>

            <div className="hero-enter-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <ButtonAnchor href="#latest-perspectives" variant="primary" size="lg">
                Browse Articles <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonAnchor href="#featured-insight" variant="ghost" size="lg" className="bg-white/85 backdrop-blur-sm">
                Read Featured Essay
              </ButtonAnchor>
            </div>
          </div>

          <MobileHeroStage variant="editorial" className="mt-6" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. FEATURED INSIGHT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="featured-insight"
        className="relative w-full min-h-0 py-16 sm:py-24 lg:py-28 lg:min-h-[920px] bg-forge-canvas border-b border-forge-border overflow-hidden flex flex-col justify-between"
        aria-labelledby="featured-insight-heading"
      >
        <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden="true">
          <ResponsiveImage
            desktopSrc="/assets/insights/02-featured-article.webp"
            mobileSrc="/assets/insights/02-featured-article-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-center lg:object-right-center opacity-100"
          />
        </div>

        <div className="relative z-10 container-wide w-full mb-auto">
          <div className="max-w-xl space-y-6 bg-white/78 backdrop-blur-[3px] rounded-2xl p-6 sm:p-8 border border-white/60">
            <SectionEyebrow tone="blue">FEATURED INSIGHT · {featured.categoryLabel.toUpperCase()}</SectionEyebrow>

            <h2
              id="featured-insight-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-forge-ink tracking-[-0.03em] leading-tight"
            >
              {featured.title}
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary mb-6 leading-relaxed">
              {featured.excerpt}
            </p>

            <div className="flex items-center gap-3 text-xs sm:text-sm text-forge-muted pt-2 pb-4">
              <img
                src={featured.author.avatarSrc ?? FOUNDER.portraitSrc}
                alt={featured.author.name}
                className="w-9 h-9 rounded-full object-cover object-top border border-forge-border shrink-0"
              />
              <span className="font-semibold text-forge-ink">By {featured.author.name}</span>
              <span>•</span>
              <time dateTime={featured.publishedAt}>
                {new Date(featured.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </time>
              <span>•</span>
              <span>{featured.readTime}</span>
            </div>

            <div>
              <ButtonLink to={featured.href} variant="primary" size="lg">
                Read the Article <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full container-wide pt-12">
          <div className="bg-white/95 backdrop-blur-md rounded-xl p-6 md:p-8 border border-forge-border shadow-elevated flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-forge-muted block mb-1">
                LATEST THINKING
              </span>
              <p className="font-display text-lg sm:text-xl font-bold text-forge-ink">
                Practical insights for ambitious founders.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-forge-secondary max-w-md text-left sm:text-right">
              Straightforward ideas, frameworks and perspectives to help you build a brand that creates real opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. LATEST THINKING / ARTICLES GRID (Single Search + Filter Bar)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="latest-perspectives"
        className="py-24 bg-forge-surface border-b border-forge-border"
        aria-labelledby="latest-heading"
      >
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <SectionEyebrow tone="blue">LATEST THINKING</SectionEyebrow>
              <h2
                id="latest-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forge-ink tracking-[-0.025em]"
              >
                Ideas that move<br />
                businesses <span className="text-forge-blue">forward.</span>
              </h2>
            </div>
            <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
              Strategy, design and real-world insights for founders who want to build brands that create opportunity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-forge-border">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles">
              {CATEGORIES.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full font-medium text-xs sm:text-sm transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-forge-ink text-white shadow-subtle'
                      : 'bg-forge-canvas text-forge-secondary hover:text-forge-ink border border-forge-border'
                  }`}
                  aria-pressed={activeTab === tab}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <label htmlFor="insights-search" className="sr-only">
                Search articles
              </label>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-forge-muted">
                <ForgeIcon name="search" className="w-4 h-4" />
              </div>
              <input
                id="insights-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics..."
                className="w-full pl-10 pr-9 py-2.5 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-full border border-forge-border text-xs sm:text-sm focus:outline-none focus:border-forge-blue focus:ring-1 focus:ring-forge-blue"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-forge-muted hover:text-forge-ink"
                >
                  <ForgeIcon name="cross" className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div key={`${activeTab}-${searchQuery}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, idx) => (
                <article
                  key={article.id}
                  style={{ animationDelay: `${Math.min(idx, 5) * 55}ms` }}
                  className="animate-fade-up flex flex-col bg-forge-canvas rounded-xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated transition-all duration-standard ease-forge group hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-forge-container">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-forge-muted mb-2.5 font-medium">
                        <span className="font-mono font-bold uppercase tracking-wider text-forge-blue">
                          {article.categoryLabel}
                        </span>
                        <span aria-hidden="true">•</span>
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">•</span>
                        <time dateTime={article.publishedAt}>
                          {new Date(article.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
                        </time>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-forge-ink tracking-tight mb-3 leading-snug group-hover:text-forge-blue transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-forge-secondary line-clamp-3 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-forge-border">
                      <span className="text-xs font-semibold text-forge-muted">{article.author.name}</span>
                      <Link
                        to={article.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors"
                        aria-label={`Read "${article.title}"`}
                      >
                        Read Article <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-forge-canvas rounded-xl border border-forge-border p-8 max-w-xl mx-auto shadow-card">
              <div className="w-12 h-12 rounded-xl bg-forge-surface border border-forge-border flex items-center justify-center mx-auto mb-4 text-forge-muted">
                <ForgeIcon name="search" className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-forge-ink mb-2">No articles found</h3>
              <p className="text-sm text-forge-secondary mb-6 leading-relaxed">
                {searchQuery
                  ? `No published insights matched "${searchQuery}". Try a different keyword or reset filters.`
                  : 'No articles found in this category.'}
              </p>
              <Button
                variant="inverse"
                size="sm"
                onClick={() => {
                  setSearchQuery('')
                  setActiveTab('All')
                }}
              >
                Reset all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. EXPLORE TOPICS — Interactive Topic Cards Connected to Grid Filter
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="topics"
        className="py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="topics-heading"
      >
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div>
              <SectionEyebrow tone="blue">EXPLORE TOPICS</SectionEyebrow>
              <h2
                id="topics-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forge-ink tracking-[-0.025em]"
              >
                Topics for every<br />
                stage of your <span className="text-forge-blue">journey.</span>
              </h2>
            </div>
            <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
              From early ideas to real execution. Select a topic below to filter the essays immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {TOPICS.map((topic, idx) => (
              <Reveal key={topic.title} delay={idx * 60} className="flex">
                <button
                  type="button"
                  onClick={() => handleTopicSelect(topic.tabTarget, topic.searchTarget)}
                  className="group text-left bg-forge-surface rounded-xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated transition-all duration-standard ease-forge hover:-translate-y-1 flex flex-col justify-between w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-forge-container">
                    <img
                      src={topic.img}
                      alt={topic.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-forge"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between space-y-4 w-full">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-3">
                        <ForgeIcon name={topic.icon} className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-base font-bold text-forge-ink">{topic.title}</h3>
                      <p className="text-xs text-forge-secondary mt-1 leading-normal">{topic.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-forge-border/80 text-xs font-semibold text-forge-muted w-full">
                      <span>{topic.count}</span>
                      <span className="group-hover:text-forge-blue transition-colors" aria-hidden="true">↗</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. FROM THE FOUNDER
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full min-h-0 lg:min-h-[920px] py-20 lg:py-28 bg-forge-canvas border-b border-forge-border overflow-hidden flex flex-col justify-between"
        aria-labelledby="founder-perspective-heading"
      >
        <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden="true">
          <ResponsiveImage
            desktopSrc="/assets/insights/06-founder-background.webp"
            mobileSrc="/assets/insights/06-founder-background-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-center lg:object-right-center opacity-100"
          />
        </div>

        <div className="relative z-10 container-wide w-full mb-auto">
          <div className="max-w-xl space-y-6 bg-white/78 backdrop-blur-[3px] rounded-2xl p-6 sm:p-8 border border-white/60">
            <SectionEyebrow tone="blue">FROM THE FOUNDER</SectionEyebrow>
            <h2
              id="founder-perspective-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-forge-ink tracking-[-0.03em] leading-tight"
            >
              A more thoughtful<br />
              internet for<br />
              <span className="text-forge-blue">serious founders.</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary mb-8 leading-relaxed">
              Fortex Forge Insights is where I share what I'm learning building, designing and helping founders build brands that actually create opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-forge-border">
              <img
                src={FOUNDER.portraitSrc}
                alt={FOUNDER.portraitAlt}
                className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-forge-blue/20 border border-forge-border shadow-subtle shrink-0"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="font-display font-bold text-base text-forge-ink">{FOUNDER.name}</p>
                <p className="text-xs text-forge-muted font-medium">{FOUNDER.role}, {FOUNDER.studio}</p>
              </div>
              <div className="italic font-display text-2xl text-forge-secondary border-l border-forge-border pl-6 font-semibold select-none">
                {FOUNDER.name}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full container-wide pt-12">
          <div className="bg-white/95 backdrop-blur-md rounded-xl p-6 md:p-8 border border-forge-border shadow-elevated flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-3xl text-forge-blue block font-bold leading-none mb-2" aria-hidden="true">“</span>
              <p className="font-display text-xl sm:text-2xl font-bold text-forge-ink leading-snug">
                Insights turn experience into leverage. That's the goal here.
              </p>
              <p className="text-xs text-forge-muted font-semibold mt-2 uppercase tracking-wider">
                — {FOUNDER.name.toUpperCase()}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 border-t lg:border-t-0 lg:border-l border-forge-border pt-6 lg:pt-0 lg:pl-8">
              <p className="text-xs sm:text-sm text-forge-secondary max-w-sm">
                Whether you're just starting out or already building, you'll find practical ideas, honest perspectives and helpful frameworks to make clearer decisions.
              </p>
              <ButtonLink to="/contact" variant="inverse" size="sm" className="shrink-0">
                Work With Us <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. STAY SHARP — Single Dedicated Newsletter Subscription Section
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full min-h-0 lg:min-h-[900px] py-20 lg:py-28 bg-forge-canvas border-b border-forge-border overflow-hidden flex flex-col justify-between"
        aria-labelledby="stay-sharp-heading"
      >
        <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden="true">
          <ResponsiveImage
            desktopSrc="/assets/insights/07-newsletter.webp"
            mobileSrc="/assets/insights/07-newsletter-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-center lg:object-right-center opacity-100"
          />
        </div>

        <div className="relative z-10 container-wide w-full mb-auto">
          <div className="max-w-xl space-y-6 bg-white/78 backdrop-blur-[3px] rounded-2xl p-6 sm:p-8 border border-white/60">
            <SectionEyebrow tone="blue">STAY SHARP</SectionEyebrow>
            <h2
              id="stay-sharp-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-forge-ink tracking-[-0.03em] leading-tight"
            >
              Practical insights.<br />
              Real-world value.<br />
              <span className="text-forge-blue">Straight to your inbox.</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary mb-8 leading-relaxed">
              Get the latest articles, frameworks and perspectives on branding, business and digital growth — no fluff, just useful ideas.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md pt-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={subscribedEmail}
                onChange={(e) => {
                  setSubscribedEmail(e.target.value)
                  if (isSubscribed) setIsSubscribed(false)
                }}
                placeholder="Enter your email address..."
                className="flex-1 px-5 py-3.5 rounded-full bg-forge-canvas text-forge-ink placeholder:text-forge-muted border border-forge-border focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/20 text-sm shadow-subtle"
              />
              <Button type="submit" variant="primary" size="md" className="shrink-0">
                {isSubscribed ? 'Subscribed ✓' : 'Subscribe ↗'}
              </Button>
            </form>
            <p className="text-xs text-forge-muted">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="relative z-10 w-full container-wide pt-12">
          <div className="bg-white/95 backdrop-blur-md rounded-xl p-6 md:p-8 border border-forge-border shadow-elevated">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-forge-border/50">
              {NEWSLETTER_BENEFITS.map((badge, idx) => (
                <div key={badge.title} className={`flex items-start gap-3.5 ${idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}`}>
                  <ForgeIcon name={badge.icon} className="w-5 h-5 text-forge-blue shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">{badge.title}</h3>
                    <p className="text-xs text-forge-secondary mt-0.5 leading-snug">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
