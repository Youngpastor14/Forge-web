import { getFormatMeta } from '@/data/insightTaxonomy'
import type { InsightFormat } from '@/types/content'

interface FormatBadgeProps {
  format: InsightFormat
  className?: string
}

/**
 * Distinct editorial format label for Fortex Insight publications:
 * INSIGHT | PERSPECTIVE | COMPANY NEWS | PRODUCT UPDATE
 * Styled as crisp, structured editorial typography rather than candy pill capsules.
 */
export default function FormatBadge({ format, className = '' }: FormatBadgeProps) {
  const meta = getFormatMeta(format)
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-[4px] border text-[10px] font-mono font-bold uppercase tracking-[0.08em] leading-none whitespace-nowrap shrink-0 ${meta.badgeClass} ${className}`}
    >
      {meta.label}
    </span>
  )
}
