import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormatBadge from '@/components/insights/FormatBadge'
import { InsightEngagementMeta } from '@/components/ui/InsightEngagement'
import { formatPublishedDate, formatReadingTimeLabel } from '@/lib/insightCms'
import type { InsightCountSummary } from '@/lib/insightsEngagement'
import type { Insight } from '@/types/content'

interface ArticleCardProps {
  article: Insight
  engagement?: InsightCountSummary
  index?: number
  compact?: boolean
}

/**
 * Unified editorial publication card for Fortex Insight feeds, category landings,
 * author profiles, and Editor's Picks. Includes resilient fallback for broken images.
 */
export default function ArticleCard({
  article,
  engagement,
  index = 0,
  compact = false,
}: ArticleCardProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <Link
      to={`/insights/${article.id}`}
      style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}
      className="animate-fade-up group flex flex-col bg-forge-canvas rounded-2xl overflow-hidden border border-forge-border shadow-card hover:shadow-elevated transition-all duration-standard ease-forge hover:-translate-y-1 h-full"
    >
      <div className={`${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'} overflow-hidden bg-forge-container relative`}>
        {!imgFailed && article.coverImage ? (
          <img
            src={article.coverImage}
            alt={article.coverAlt || article.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-500 ease-forge"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-forge-surface to-forge-container">
            <span className="font-display font-bold text-sm text-forge-ink line-clamp-2 max-w-[220px]">
              {article.title}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <FormatBadge format={article.format} />
            <span className="text-[11px] font-medium text-forge-muted truncate">
              {article.categoryLabel}
            </span>
          </div>

          <h3
            className={`font-display font-bold text-forge-ink tracking-[-0.02em] leading-snug mb-2.5 group-hover:text-forge-blue transition-colors ${
              compact ? 'text-lg' : 'text-lg sm:text-xl'
            }`}
          >
            {article.title}
          </h3>

          <p className="text-sm text-forge-secondary line-clamp-3 leading-relaxed mb-5">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-forge-border flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-forge-muted min-w-0">
            <span className="font-medium text-forge-ink truncate">{article.author.name}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums whitespace-nowrap shrink-0">
              {formatReadingTimeLabel(article.readingTime, article.readTime)}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <time dateTime={article.publishedAt} className="hidden sm:inline whitespace-nowrap shrink-0">
              {formatPublishedDate(article.publishedAt)}
            </time>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {engagement && (engagement.likesCount > 0 || engagement.commentsCount > 0) && (
              <InsightEngagementMeta
                likesCount={engagement.likesCount}
                commentsCount={engagement.commentsCount}
              />
            )}
            <span className="font-semibold text-forge-ink group-hover:text-forge-blue transition-colors whitespace-nowrap">
              Read <span aria-hidden="true">↗</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
