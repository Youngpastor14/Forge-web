// ─── MetricCard ──────────────────────────────────────────────────────────────
// Displays a single fixed key metric: large tabular number/stat + label + footnote.
// Metrics render immediately as authoritative static values without refresh jitter.
// ─────────────────────────────────────────────────────────────────────────────

interface MetricCardProps {
  value: string
  label: string
  footnote?: string
  /** Layout style: full bordered card vs clean inline stat block */
  variant?: 'card' | 'inline'
  /** Background variant for 'card' style */
  bg?: 'canvas' | 'surface' | 'container' | 'glass'
  /** Highlight value in Forge Blue instead of Forge Ink */
  accent?: boolean
  className?: string
}

const bgClass = {
  canvas:    'bg-forge-canvas border border-forge-border shadow-card',
  surface:   'bg-forge-surface border border-forge-border',
  container: 'bg-forge-container border border-transparent',
  glass:     'bg-white/95 backdrop-blur-sm border border-forge-border shadow-card',
}

export default function MetricCard({
  value,
  label,
  footnote,
  variant = 'card',
  bg = 'canvas',
  accent = false,
  className = '',
}: MetricCardProps) {
  if (variant === 'inline') {
    return (
      <div className={className}>
        <p
          className={[
            'font-display font-bold leading-none tracking-tight tabular-nums mb-2',
            accent ? 'text-forge-blue' : 'text-forge-ink',
          ].join(' ')}
          style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.75rem)' }}
          aria-label={`${value}: ${label}`}
        >
          {value}
        </p>
        <p className="font-mono text-label-sm font-semibold uppercase tracking-wider text-forge-ink leading-snug">
          {label}
        </p>
        {footnote && (
          <p className="text-xs text-forge-muted mt-1 leading-relaxed">
            {footnote}
          </p>
        )}
      </div>
    )
  }

  return (
    <div
      className={[
        'rounded-lg p-5 sm:p-6 lg:p-8 transition-shadow duration-standard hover:shadow-card-hover',
        bgClass[bg],
        className,
      ].join(' ')}
    >
      <p
        className={[
          'font-display font-bold leading-none tracking-tight tabular-nums mb-2.5 sm:mb-3',
          accent ? 'text-forge-blue' : 'text-forge-ink',
        ].join(' ')}
        style={{ fontSize: 'clamp(1.75rem, 4vw, 3.25rem)' }}
        aria-label={`${value}: ${label}`}
      >
        {value}
      </p>

      <p className="text-xs font-bold uppercase tracking-wider text-forge-ink leading-snug">
        {label}
      </p>

      {footnote && (
        <p className="text-body-sm text-forge-secondary mt-2 leading-relaxed">
          {footnote}
        </p>
      )}
    </div>
  )
}
