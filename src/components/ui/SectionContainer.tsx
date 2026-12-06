import type { ReactNode } from 'react'

interface SectionContainerProps {
  children: ReactNode
  /** Background variant */
  bg?: 'canvas' | 'surface' | 'container' | 'ink' | 'none'
  /** Width variant */
  width?: 'standard' | 'wide' | 'editorial' | 'form' | 'full'
  /** Vertical spacing size */
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /** Hairline section borders */
  border?: 'none' | 'top' | 'bottom' | 'both'
  /** Optional full-bleed atmospheric background layer positioned behind content */
  backdrop?: ReactNode
  /** HTML element to render as */
  as?: 'section' | 'div' | 'article' | 'aside'
  'aria-labelledby'?: string
  'aria-label'?: string
  id?: string
  className?: string
  innerClassName?: string
}

const bgClasses = {
  canvas:    'bg-forge-canvas',
  surface:   'bg-forge-surface',
  container: 'bg-forge-container',
  ink:       'bg-forge-ink text-forge-canvas',
  none:      '',
}

const containerClasses = {
  standard: 'container-standard',
  wide:     'container-wide',
  editorial:'container-editorial',
  form:     'container-form',
  full:     'w-full',
}

const spacingClasses = {
  none: '',
  sm:   'py-14 sm:py-16 lg:py-20',
  md:   'py-16 sm:py-24 lg:py-28',
  lg:   'py-20 sm:py-24 lg:py-32',
  xl:   'py-20 sm:py-28 lg:py-36',
}

const borderClasses = {
  none:   '',
  top:    'border-t border-forge-border',
  bottom: 'border-b border-forge-border',
  both:   'border-y border-forge-border',
}

export default function SectionContainer({
  children,
  bg = 'canvas',
  width = 'standard',
  spacing = 'md',
  border = 'none',
  backdrop,
  as: Tag = 'section',
  className = '',
  innerClassName = '',
  ...props
}: SectionContainerProps) {
  return (
    <Tag
      className={[
        'relative overflow-hidden',
        bgClasses[bg],
        borderClasses[border],
        className,
      ].filter(Boolean).join(' ')}
      {...props}
    >
      {backdrop}
      <div
        className={[
          'relative z-10 w-full',
          containerClasses[width],
          spacingClasses[spacing],
          innerClassName,
        ].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </Tag>
  )
}
