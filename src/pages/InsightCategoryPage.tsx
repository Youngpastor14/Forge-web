import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { canonicalInsights } from '@/data/insights'
import { INSIGHT_CATEGORIES, INSIGHT_CATEGORY_MAP, INSIGHT_FORMATS } from '@/data/insightTaxonomy'
import { computeCategoryCounts, loadPublishedArticles } from '@/lib/insightCms'
import { fetchAllInsightCountSummaries, type InsightCountSummary } from '@/lib/insightsEngagement'
import type { Insight, InsightCategorySlug, InsightFormat } from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import ArticleCard from '@/components/insights/ArticleCard'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { Button, ButtonLink } from '@/components/ui/Button'

const PAGE_SIZE = 9

export default function InsightCategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const category =
    slug && slug in INSIGHT_CATEGORY_MAP
      ? INSIGHT_CATEGORY_MAP[slug as InsightCategorySlug]
      : null

  const [articles, setArticles] = useState<Insight[]>(canonicalInsights)
  const [countsBySlug, setCountsBySlug] = useState<Record<string, InsightCountSummary>>({})
  const [activeFormat, setActiveFormat] = useState<InsightFormat | 'all'>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    setActiveFormat('all')
    setVisibleCount(PAGE_SIZE)
  }, [slug])

  useEffect(() => {
    let active = true
    loadPublishedArticles()
      .then((list) => {
        if (active && list.length > 0) setArticles(list)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true
    fetchAllInsightCountSummaries(articles.map((a) => a.id))
      .then((map) => {
        if (active) setCountsBySlug(map)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [articles])

  const categoryCounts = useMemo(() => computeCategoryCounts(articles), [articles])

  const categoryArticles = useMemo(() => {
    if (!category) return []
    return articles.filter((a) => {
      if (a.categorySlug !== category.slug) return false
      if (activeFormat !== 'all' && a.format !== activeFormat) return false
      return true
    })
  }, [articles, category, activeFormat])

  if (!category) {
    return (
      <>
        <InsightSubNav />
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center">
          <SectionEyebrow center tone="blue">404</SectionEyebrow>
          <h1 className="font-display text-3xl font-bold text-forge-ink mb-3">
            Category not found
          </h1>
          <p className="text-sm text-forge-secondary mb-8 max-w-sm">
            This editorial pillar does not exist. Explore all five active pillars from Fortex Insight.
          </p>
          <ButtonLink to="/insights" variant="primary">
            Back to Fortex Insight
          </ButtonLink>
        </div>
      </>
    )
  }

  const totalInCategory = categoryCounts[category.slug] ?? 0
  const visible = categoryArticles.slice(0, visibleCount)

  return (
    <>
      <InsightSeo
        title={`${category.name} — Fortex Insight`}
        description={category.description}
        canonicalPath={`/insights/category/${category.slug}`}
      />

      <InsightSubNav />

      <section className="py-12 sm:py-16 bg-forge-canvas border-b border-forge-border">
        <div className="container-standard">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <SectionEyebrow tone="blue" className="mb-3">
                PILLAR 0{category.order} · {totalInCategory}{' '}
                {totalInCategory === 1 ? 'PUBLICATION' : 'PUBLICATIONS'}
              </SectionEyebrow>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] mb-3 max-w-3xl">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base text-forge-secondary max-w-2xl leading-relaxed">
                {category.description}
              </p>
            </div>

            <ButtonLink to="/insights/articles" variant="ghost" size="sm" className="self-start lg:self-auto">
              Full Archive ↗
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-forge-surface border-b border-forge-border">
        <div className="container-standard">
          <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-forge-border">
            <button
              type="button"
              onClick={() => {
                setActiveFormat('all')
                setVisibleCount(PAGE_SIZE)
              }}
              aria-pressed={activeFormat === 'all'}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap min-h-[38px] ${
                activeFormat === 'all'
                  ? 'bg-forge-ink border-forge-ink text-white'
                  : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink'
              }`}
            >
              All Formats
            </button>
            {INSIGHT_FORMATS.map((fmt) => {
              const active = activeFormat === fmt.slug
              return (
                <button
                  key={fmt.slug}
                  type="button"
                  onClick={() => {
                    setActiveFormat(fmt.slug)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap min-h-[38px] ${
                    active
                      ? 'bg-forge-ink border-forge-ink text-white'
                      : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink'
                  }`}
                >
                  {fmt.shortLabel}
                </button>
              )
            })}
          </div>

          {visible.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visible.map((article, idx) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    engagement={countsBySlug[article.id]}
                    index={idx}
                  />
                ))}
              </div>
              {visibleCount < categoryArticles.length && (
                <div className="mt-10 text-center">
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More ({categoryArticles.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="py-16 text-center bg-forge-canvas rounded-2xl border border-forge-border p-8 max-w-xl mx-auto">
              <h2 className="font-display font-bold text-lg text-forge-ink mb-2">
                New publications coming soon
              </h2>
              <p className="text-sm text-forge-secondary mb-6 leading-relaxed">
                No {activeFormat === 'all' ? '' : `${activeFormat.replace('-', ' ')} `}articles have been published under {category.name} yet. Check back or subscribe to Forge Dispatch.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <ButtonLink to="/insights/dispatch" variant="primary" size="sm">
                  Subscribe to Dispatch
                </ButtonLink>
                <ButtonLink to="/insights/articles" variant="ghost" size="sm">
                  Browse All Articles
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Cross-links to other 4 pillars */}
      <section className="py-12 sm:py-16 bg-forge-canvas border-b border-forge-border">
        <div className="container-standard">
          <SectionEyebrow tone="blue" className="mb-3">
            OTHER PILLARS
          </SectionEyebrow>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {INSIGHT_CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
              <Link
                key={other.slug}
                to={`/insights/category/${other.slug}`}
                className="rounded-xl border border-forge-border bg-forge-surface hover:bg-forge-canvas p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-mono text-forge-muted tabular-nums mb-2">
                    0{other.order} · {categoryCounts[other.slug] ?? 0} published
                  </div>
                  <h3 className="font-display font-bold text-base text-forge-ink mb-1">
                    {other.name}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-forge-blue mt-4">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
