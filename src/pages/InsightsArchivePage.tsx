import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { canonicalInsights } from '@/data/insights'
import { INSIGHT_CATEGORIES, INSIGHT_FORMATS } from '@/data/insightTaxonomy'
import { loadPublishedArticles } from '@/lib/insightCms'
import { fetchAllInsightCountSummaries, type InsightCountSummary } from '@/lib/insightsEngagement'
import type { Insight, InsightCategorySlug, InsightFormat } from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import ArticleCard from '@/components/insights/ArticleCard'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'

const PAGE_SIZE = 9

export default function InsightsArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [articles, setArticles] = useState<Insight[]>(canonicalInsights)
  const [countsBySlug, setCountsBySlug] = useState<Record<string, InsightCountSummary>>({})
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const initialCat = searchParams.get('category') as InsightCategorySlug | null
  const initialFmt = searchParams.get('format') as InsightFormat | null
  const initialQ = searchParams.get('q') ?? ''

  const [selectedCategory, setSelectedCategory] = useState<InsightCategorySlug | 'all'>(
    initialCat && INSIGHT_CATEGORIES.some((c) => c.slug === initialCat) ? initialCat : 'all'
  )
  const [selectedFormat, setSelectedFormat] = useState<InsightFormat | 'all'>(
    initialFmt && INSIGHT_FORMATS.some((f) => f.slug === initialFmt) ? initialFmt : 'all'
  )
  const [queryText, setQueryText] = useState(initialQ)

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

  const syncParams = (cat: string, fmt: string, q: string) => {
    const next = new URLSearchParams()
    if (cat !== 'all') next.set('category', cat)
    if (fmt !== 'all') next.set('format', fmt)
    if (q.trim()) next.set('q', q.trim())
    setSearchParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase()
    return articles.filter((article) => {
      if (selectedCategory !== 'all' && article.categorySlug !== selectedCategory) return false
      if (selectedFormat !== 'all' && article.format !== selectedFormat) return false
      if (!q) return true
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q)) ||
        article.author.name.toLowerCase().includes(q)
      )
    })
  }, [articles, selectedCategory, selectedFormat, queryText])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const resetAll = () => {
    setSelectedCategory('all')
    setSelectedFormat('all')
    setQueryText('')
    setVisibleCount(PAGE_SIZE)
    setSearchParams({}, { replace: true })
  }

  return (
    <>
      <InsightSeo
        title="Archive — Fortex Insight"
        description="Search and filter all published insights, perspectives, company news, and product updates from Fortex Forge."
        canonicalPath="/insights/articles"
      />

      <InsightSubNav />

      <section className="py-12 sm:py-16 bg-forge-canvas border-b border-forge-border">
        <div className="container-standard">
          <SectionEyebrow tone="blue" className="mb-3">
            PUBLICATION ARCHIVE
          </SectionEyebrow>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] mb-3 max-w-3xl">
            Every published article in one place.
          </h1>
          <p className="text-sm sm:text-base text-forge-secondary max-w-2xl leading-relaxed">
            Search by topic, tag, or author and filter across all five editorial pillars and four publication formats.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-forge-surface border-b border-forge-border">
        <div className="container-standard">
          {/* Controls */}
          <div className="space-y-4 mb-9 pb-6 border-b border-forge-border">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <label htmlFor="archive-search" className="sr-only">
                  Search archive
                </label>
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-forge-muted">
                  <ForgeIcon name="search" className="w-4 h-4" />
                </div>
                <input
                  id="archive-search"
                  type="text"
                  value={queryText}
                  onChange={(e) => {
                    const val = e.target.value
                    setQueryText(val)
                    setVisibleCount(PAGE_SIZE)
                    syncParams(selectedCategory, selectedFormat, val)
                  }}
                  placeholder="Search headlines, tags, or authors..."
                  className="w-full pl-10 pr-9 py-2.5 bg-forge-canvas text-forge-ink placeholder:text-forge-muted rounded-xl border border-forge-border text-sm focus:outline-none focus:border-forge-blue focus:ring-2 focus:ring-forge-blue/15"
                />
                {queryText && (
                  <button
                    type="button"
                    onClick={() => {
                      setQueryText('')
                      syncParams(selectedCategory, selectedFormat, '')
                    }}
                    aria-label="Clear search"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-forge-muted hover:text-forge-ink"
                  >
                    <ForgeIcon name="cross" className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 md:ml-auto">
                <label htmlFor="archive-category" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="archive-category"
                  value={selectedCategory}
                  onChange={(e) => {
                    const val = e.target.value as InsightCategorySlug | 'all'
                    setSelectedCategory(val)
                    setVisibleCount(PAGE_SIZE)
                    syncParams(val, selectedFormat, queryText)
                  }}
                  className="px-3.5 py-2.5 bg-forge-canvas text-forge-ink rounded-xl border border-forge-border text-sm font-medium focus:outline-none focus:border-forge-blue"
                >
                  <option value="all">All Categories</option>
                  {INSIGHT_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <span className="text-xs font-mono uppercase tracking-wider text-forge-muted tabular-nums whitespace-nowrap pl-2">
                  {filtered.length} {filtered.length === 1 ? 'Result' : 'Results'}
                </span>
              </div>
            </div>

            {/* Format filter pills */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by format">
              <button
                type="button"
                onClick={() => {
                  setSelectedFormat('all')
                  setVisibleCount(PAGE_SIZE)
                  syncParams(selectedCategory, 'all', queryText)
                }}
                aria-pressed={selectedFormat === 'all'}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap min-h-[38px] ${
                  selectedFormat === 'all'
                    ? 'bg-forge-ink border-forge-ink text-white'
                    : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink'
                }`}
              >
                All Formats
              </button>
              {INSIGHT_FORMATS.map((fmt) => {
                const active = selectedFormat === fmt.slug
                return (
                  <button
                    key={fmt.slug}
                    type="button"
                    onClick={() => {
                      setSelectedFormat(fmt.slug)
                      setVisibleCount(PAGE_SIZE)
                      syncParams(selectedCategory, fmt.slug, queryText)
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

              {(selectedCategory !== 'all' || selectedFormat !== 'all' || queryText) && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-semibold text-forge-blue hover:underline ml-2 whitespace-nowrap"
                >
                  Reset all
                </button>
              )}
            </div>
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

              {hasMore && (
                <div className="mt-12 text-center">
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More ({filtered.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="py-16 text-center bg-forge-canvas rounded-2xl border border-forge-border p-8 max-w-xl mx-auto">
              <h2 className="font-display font-bold text-lg text-forge-ink mb-2">
                No matching publications
              </h2>
              <p className="text-sm text-forge-secondary mb-6 leading-relaxed">
                Try broadening your search keyword or switching category and format filters.
              </p>
              <Button variant="inverse" size="sm" onClick={resetAll}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
