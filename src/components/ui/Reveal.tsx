import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealDirection = 'up' | 'none'

interface RevealProps {
  children: ReactNode
  /** Delay in milliseconds for staggered siblings */
  delay?: number
  /** Motion vector: subtle upward settle ('up') or pure opacity ('none') */
  direction?: RevealDirection
  /** Optional className passed to the wrapper */
  className?: string
}

// ─── Reveal ───────────────────────────────────────────────────────────────────
// Apple-grade scroll choreography primitive:
// - Uses GPU-composited transform + opacity only
// - Triggers once via IntersectionObserver when entering the viewport
// - Respects prefers-reduced-motion immediately with zero delay
// - Never hides content permanently (includes fallback if IO is unavailable)
// ─────────────────────────────────────────────────────────────────────────────

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion())

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      data-reveal={visible ? 'visible' : 'hidden'}
      data-direction={direction}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={['forge-reveal', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}
