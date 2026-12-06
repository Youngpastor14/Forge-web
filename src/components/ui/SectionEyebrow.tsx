import type { ReactNode } from 'react'

// ─── SectionEyebrow ──────────────────────────────────────────────────────────
// Consistent section label/eyebrow above headings.
// Features: vertical hairline blue bar left-accent, uppercase tracking.
// ─────────────────────────────────────────────────────────────────────────────

interface SectionEyebrowProps {
  children: ReactNode
  className?: string
  /** Center align inside centered headers */
  center?: boolean
  /** Visual tone */
  tone?: 'default' | 'blue' | 'light'
  /** Element to render as (default: span, optionally p or div) */
  as?: 'span' | 'p'
}

const toneClass = {
  default: '',
  blue:    'eyebrow-blue',
  light:   'eyebrow-light',
}

export default function SectionEyebrow({
  children,
  className = '',
  center = false,
  tone = 'default',
  as: Tag = 'span',
}: SectionEyebrowProps) {
  return (
    <Tag
      className={[
        'eyebrow',
        toneClass[tone],
        center ? 'justify-center' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </Tag>
  )
}
