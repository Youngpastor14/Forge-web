import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DEFAULT_AUTHORS } from '@/data/insightTaxonomy'
import { canonicalInsights } from '@/data/insights'
import { loadAuthors, loadPublishedArticles } from '@/lib/insightCms'
import type { Insight, InsightAuthorRecord } from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import ArticleCard from '@/components/insights/ArticleCard'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export default function InsightAuthorsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [authors, setAuthors] = useState<InsightAuthorRecord[]>(DEFAULT_AUTHORS)
  const [articles, setArticles] = useState<Insight[]>(canonicalInsights)

  const activeAuthorSlug = searchParams.get('author') || authors[0]?.slug

  useEffect(() => {
    let active = true
    Promise.all([loadAuthors(), loadPublishedArticles()])
      .then(([authorList, articleList]) => {
        if (!active) return
        if (authorList.length > 0) setAuthors(authorList)
        if (articleList.length > 0) setArticles(articleList)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const selectedAuthor = useMemo(
    () =>
      authors.find((a) => a.slug === activeAuthorSlug || a.uid === activeAuthorSlug) ??
      authors[0],
    [authors, activeAuthorSlug]
  )

  const authorArticles = useMemo(() => {
    if (!selectedAuthor) return []
    return articles.filter(
      (a) =>
        a.authorId === selectedAuthor.uid ||
        a.authorId === selectedAuthor.slug ||
        a.author.name.toLowerCase() === selectedAuthor.name.toLowerCase()
    )
  }, [articles, selectedAuthor])

  return (
    <>
      <InsightSeo
        title="Authors — Fortex Insight"
        description="Meet the founders, editors, and contributors writing for Fortex Insight."
        canonicalPath="/insights/authors"
      />

      <InsightSubNav />

      <section className="py-12 sm:py-16 bg-forge-canvas border-b border-forge-border">
        <div className="container-standard">
          <SectionEyebrow tone="blue" className="mb-3">
            AUTHORS &amp; CONTRIBUTORS
          </SectionEyebrow>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] mb-3 max-w-3xl">
            The voices behind Fortex Insight.
          </h1>
          <p className="text-sm sm:text-base text-forge-secondary max-w-2xl leading-relaxed">
            Founders, designers, and builders sharing firsthand lessons from live strategy, identity, and product work.
          </p>

          {/* Author Directory Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {authors.map((author) => {
              const count = articles.filter(
                (a) =>
                  a.authorId === author.uid ||
                  a.authorId === author.slug ||
                  a.author.name.toLowerCase() === author.name.toLowerCase()
              ).length
              const isSelected = selectedAuthor?.uid === author.uid
              return (
                <button
                  key={author.uid}
                  type="button"
                  onClick={() => setSearchParams({ author: author.slug }, { replace: true })}
                  className={`text-left rounded-2xl border p-5 flex items-center gap-4 transition-colors ${
                    isSelected
                      ? 'bg-forge-surface border-forge-blue shadow-subtle'
                      : 'bg-forge-canvas border-forge-border hover:bg-forge-surface'
                  }`}
                >
                  <img
                    src={author.photoUrl}
                    alt={author.name}
                    className="w-14 h-14 rounded-full object-cover object-top border border-forge-border shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-forge-blue">
                      {author.role}
                    </div>
                    <div className="font-display font-bold text-base text-forge-ink truncate">
                      {author.name}
                    </div>
                    <div className="text-xs text-forge-muted truncate tabular-nums">
                      {count} published {count === 1 ? 'article' : 'articles'}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {selectedAuthor && (
        <section className="py-12 sm:py-16 bg-forge-surface border-b border-forge-border">
          <div className="container-standard">
            <div className="rounded-2xl border border-forge-border bg-forge-canvas p-7 sm:p-10 mb-12 flex flex-col md:flex-row md:items-center gap-7 shadow-card">
              <img
                src={selectedAuthor.photoUrl}
                alt={selectedAuthor.name}
                className="w-24 h-24 rounded-full object-cover object-top border border-forge-border shrink-0"
              />
              <div className="flex-1">
                <div className="text-xs font-mono uppercase tracking-wider text-forge-blue mb-1">
                  {selectedAuthor.role}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.02em] mb-1">
                  {selectedAuthor.name}
                </h2>
                <p className="text-sm text-forge-muted mb-4">{selectedAuthor.title}</p>
                <p className="text-sm sm:text-base text-forge-secondary leading-relaxed max-w-2xl">
                  {selectedAuthor.bio}
                </p>

                {(selectedAuthor.socials?.linkedin ||
                  selectedAuthor.socials?.twitter ||
                  selectedAuthor.socials?.website) && (
                  <div className="flex flex-wrap items-center gap-4 mt-5 text-xs font-semibold">
                    {selectedAuthor.socials?.linkedin && (
                      <a
                        href={selectedAuthor.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-forge-blue hover:underline"
                      >
                        LinkedIn ↗
                      </a>
                    )}
                    {selectedAuthor.socials?.twitter && (
                      <a
                        href={selectedAuthor.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-forge-blue hover:underline"
                      >
                        X / Twitter ↗
                      </a>
                    )}
                    {selectedAuthor.socials?.website && (
                      <a
                        href={selectedAuthor.socials.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-forge-blue hover:underline"
                      >
                        Website ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="mb-8 flex items-end justify-between">
              <h3 className="font-display text-2xl font-bold text-forge-ink tracking-[-0.02em]">
                Published by {selectedAuthor.name}
              </h3>
              <span className="text-xs font-mono text-forge-muted tabular-nums">
                {authorArticles.length} total
              </span>
            </div>

            {authorArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {authorArticles.map((article, idx) => (
                  <ArticleCard key={article.id} article={article} index={idx} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-forge-border bg-forge-canvas p-8 text-center">
                <p className="text-sm text-forge-secondary">
                  No published articles attributed to this author yet.
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
