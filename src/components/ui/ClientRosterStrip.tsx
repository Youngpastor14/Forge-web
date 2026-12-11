import type { ReactNode } from 'react'
import { CLIENT_ROSTER } from '@/data/brand'

interface ClientRosterStripProps {
  label?: string
  variant?: 'inline' | 'stacked'
  className?: string
}

// ─── Official Client Marks (Extracted from Project Identity Systems) ──────────
// Chike's Kitchen and Wagora remain clean wordmarks until user logo files are added.
// ──────────────────────────────────────────────────────────────────────────────

function HavenMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
      <path d="M10 27L32 10L54 27V54H40V38H24V54H10V27Z" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" />
      <path d="M22 25V46M42 25V46M22 35.5H42" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
    </svg>
  )
}

function KlinaraMark() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
      <rect x="13" y="4" width="10" height="28" rx="5" stroke="currentColor" strokeWidth="2.6" />
      <rect x="4" y="13" width="28" height="10" rx="5" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  )
}

function KestrelMark() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
      <line x1="18" y1="12" x2="18" y2="68" stroke="currentColor" strokeWidth="4" />
      <line x1="27" y1="12" x2="27" y2="68" stroke="currentColor" strokeWidth="4" />
      <polyline points="58,12 33,40 58,68" stroke="currentColor" strokeWidth="4" strokeLinejoin="miter" />
      <polyline points="67,12 42,40 67,68" stroke="currentColor" strokeWidth="4" strokeLinejoin="miter" />
    </svg>
  )
}

function CadenceMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-[17px] h-[17px] sm:w-[19px] sm:h-[19px] shrink-0" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5.5"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M15.2 8.8A4.5 4.5 0 1 0 15.2 15.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

type ClientName = (typeof CLIENT_ROSTER)[number]

interface LockupConfig {
  mark?: ReactNode
  wordmarkClass?: string
  displayName?: string
  hoverAccentClass?: string
}

const CLIENT_LOCKUPS: Partial<Record<ClientName, LockupConfig>> = {
  Haven: {
    mark: <HavenMark />,
    displayName: 'HAVEN',
    wordmarkClass: 'font-display font-bold text-xs sm:text-sm tracking-[0.2em]',
    hoverAccentClass: 'hover:text-forge-ink',
  },
  Klinara: {
    mark: <KlinaraMark />,
    displayName: 'KLINARA',
    wordmarkClass: 'font-display font-bold text-xs sm:text-sm tracking-[0.14em]',
    hoverAccentClass: 'hover:text-[#1D6F72]',
  },
  'Kestrel Atelier': {
    mark: <KestrelMark />,
    displayName: 'KESTREL ATELIER',
    wordmarkClass: 'font-display font-semibold text-xs sm:text-[13px] tracking-[0.16em]',
    hoverAccentClass: 'hover:text-forge-ink',
  },
  StoneX: {
    displayName: 'StoneX',
    wordmarkClass: 'font-serif font-semibold text-[15px] sm:text-[17px] tracking-[-0.015em]',
    hoverAccentClass: 'hover:text-[#15803D]',
  },
  Cadence: {
    mark: <CadenceMark />,
    displayName: 'Cadence',
    wordmarkClass: 'font-display font-bold text-sm sm:text-[15px] tracking-[-0.015em]',
    hoverAccentClass: 'hover:text-forge-blue',
  },
}

function ClientLockup({ client }: { client: ClientName }) {
  const config = CLIENT_LOCKUPS[client]

  return (
    <span
      className={[
        'inline-flex items-center gap-2 whitespace-nowrap text-forge-ink/75 transition-colors duration-fast px-4 sm:px-6',
        config?.hoverAccentClass ?? 'hover:text-forge-ink',
      ].join(' ')}
    >
      {config?.mark}
      <span className={config?.wordmarkClass ?? 'font-display font-bold text-sm sm:text-base tracking-[-0.01em]'}>
        {config?.displayName ?? client}
      </span>
    </span>
  )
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
          <ClientLockup client={client} />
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
      <div className="forge-marquee-static hidden flex-wrap items-center justify-center sm:justify-end gap-y-2">
        {CLIENT_ROSTER.map((client) => (
          <ClientLockup key={`static-${client}`} client={client} />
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
