import { CLIENT_ROSTER } from '@/data/brand'

interface ClientRosterStripProps {
  label?: string
  variant?: 'inline' | 'stacked'
  className?: string
}

// ─── ClientRosterStrip ────────────────────────────────────────────────────────
// Single-line, left-to-right ambient marquee with soft gradient edge masks.
// - Smooth GPU-composited translation (-50% -> 0%)
// - Pauses smoothly on hover or keyboard focus for effortless legibility
// - Collapses cleanly to a static single-row/wrapped layout under reduced motion
// ─────────────────────────────────────────────────────────────────────────────

function RosterSequence({ trackKey }: { trackKey: string }) {
  return (
    <div className="flex items-center shrink-0">
      {CLIENT_ROSTER.map((client) => (
        <span key={`${trackKey}-${client}`} className="inline-flex items-center shrink-0">
          <span className="whitespace-nowrap font-display font-bold text-sm sm:text-base tracking-[-0.01em] text-forge-ink/80 hover:text-forge-ink transition-colors duration-fast px-4 sm:px-6">
            {client}
          </span>
          <span className="text-forge-blue/60 text-xs select-none" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </div>
  )
}

export default function ClientRosterStrip({
  label = 'Trusted by ambitious brands',
  variant = 'inline',
  className = '',
}: ClientRosterStripProps) {
  const marqueeTrack = (
    <div
      className="group relative flex-1 min-w-0 w-full overflow-hidden forge-marquee-mask py-1"
      role="region"
      aria-label={`${label}: ${CLIENT_ROSTER.join(', ')}`}
    >
      {/* Animated single-line left-to-right track (2 identical sequences = seamless 50% loop) */}
      <div className="forge-marquee-track flex flex-nowrap w-max items-center animate-marquee-ltr group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        <RosterSequence trackKey="a" />
        <div aria-hidden="true" className="flex items-center shrink-0">
          <RosterSequence trackKey="b" />
        </div>
      </div>

      {/* Reduced-motion accessible static fallback */}
      <div className="forge-marquee-static hidden flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2 font-display font-bold text-sm sm:text-base text-forge-ink/85">
        {CLIENT_ROSTER.map((client) => (
          <span key={`static-${client}`} className="whitespace-nowrap">
            {client}
          </span>
        ))}
      </div>
    </div>
  )

  if (variant === 'stacked') {
    return (
      <div className={['pt-8 border-t border-forge-border', className].filter(Boolean).join(' ')}>
        <span className="text-eyebrow font-bold uppercase tracking-widest text-forge-muted block text-center mb-5">
          {label}
        </span>
        {marqueeTrack}
      </div>
    )
  }

  return (
    <div
      className={[
        'flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8 pt-8 border-t border-forge-border/80',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="text-eyebrow font-bold uppercase tracking-widest text-forge-muted shrink-0">
        {label}
      </span>
      {marqueeTrack}
    </div>
  )
}
