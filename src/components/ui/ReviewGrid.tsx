import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type TouchEvent } from 'react'
import { GOOGLE_REVIEWS } from '@/data/brand'
import Reveal from './Reveal'

interface ReviewGridProps {
  className?: string
  showHeader?: boolean
}

const DESKTOP_MQ = '(min-width: 768px)'

function subscribeDesktop(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  const mql = window.matchMedia(DESKTOP_MQ)
  mql.addEventListener('change', onStoreChange)
  return () => mql.removeEventListener('change', onStoreChange)
}

function getDesktopSnapshot() {
  if (typeof window === 'undefined') return true
  return window.matchMedia(DESKTOP_MQ).matches
}

function getDesktopServerSnapshot() {
  return true
}

export default function ReviewGrid({ className = '', showHeader = true }: ReviewGridProps) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  )

  const [rawIndex, setRawIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const total = GOOGLE_REVIEWS.length
  const visibleCount = isDesktop ? 2 : 1
  const maxIndex = Math.max(0, total - visibleCount)
  const currentIndex = Math.min(rawIndex, maxIndex)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || isPaused || maxIndex <= 0) return

    const timer = window.setTimeout(() => {
      setRawIndex((prev) => {
        const clamped = Math.min(prev, maxIndex)
        return clamped >= maxIndex ? 0 : clamped + 1
      })
    }, 5200)

    return () => window.clearTimeout(timer)
  }, [rawIndex, isPaused, maxIndex])

  const goPrev = () => {
    setRawIndex((prev) => {
      const clamped = Math.min(prev, maxIndex)
      return clamped <= 0 ? maxIndex : clamped - 1
    })
  }

  const goNext = () => {
    setRawIndex((prev) => {
      const clamped = Math.min(prev, maxIndex)
      return clamped >= maxIndex ? 0 : clamped + 1
    })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    }
  }

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true)
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    setIsPaused(false)
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = touchStartX.current - endX
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext()
      else goPrev()
    }
  }

  // Shift 50% of track width per card on md+ (2 cards shown), 100% per card on mobile (1 card shown)
  const stepPercent = isDesktop ? 50 : 100

  return (
    <div
      className={['text-left focus:outline-none', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false)
        }
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Google Reviews"
    >
      {showHeader && (
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-eyebrow font-bold tracking-widest uppercase text-forge-muted block mb-1">
                CLIENT REVIEWS FROM GOOGLE
              </span>
              <span className="text-xs font-semibold text-forge-ink inline-flex items-center gap-1.5">
                <span className="text-amber-500" aria-hidden="true">★★★★★</span>
                <span>5.0 Verified Client Reviews</span>
              </span>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-forge-muted tabular-nums mr-1">
                {String(currentIndex + 1).padStart(2, '0')}
                {isDesktop
                  ? `–${String(Math.min(currentIndex + 2, total)).padStart(2, '0')}`
                  : ''}
                {' / '}
                {String(total).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full bg-white/95 border border-forge-border shadow-subtle flex items-center justify-center text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-white/95 border border-forge-border shadow-subtle flex items-center justify-center text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>
      )}

      {/* Horizontal Sliding Viewport: 2 cards on desktop/tablet, 1 card on mobile */}
      <div
        className="overflow-hidden -mx-3 px-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{
            transform: `translateX(-${currentIndex * stepPercent}%)`,
          }}
        >
          {GOOGLE_REVIEWS.map((review) => (
            <div key={review.id} className="w-full md:w-1/2 shrink-0 px-3 flex">
              <figure className="bg-white/95 backdrop-blur-sm p-6 lg:p-7 rounded-xl border border-forge-border shadow-card hover:shadow-card-hover transition-shadow duration-standard flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="text-amber-500 text-xs tracking-widest"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {'★'.repeat(review.rating)}
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-forge-muted">
                      {review.source}
                    </span>
                  </div>
                  <blockquote className="text-body-sm text-forge-secondary leading-relaxed mb-5 whitespace-pre-line">
                    “{review.quote}”
                  </blockquote>
                </div>
                <figcaption className="pt-4 border-t border-forge-border/80 flex flex-wrap items-end justify-between gap-2.5">
                  <div>
                    <span className="font-display font-bold text-sm text-forge-ink block leading-snug">
                      {review.author}
                    </span>
                    <span className="text-xs text-forge-muted font-medium block mt-0.5">
                      {review.role}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-forge-muted shrink-0">
                    {review.service}
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle hairline position indicators (and accessible fallback controls if showHeader is false) */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {!showHeader && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="w-9 h-9 rounded-full bg-white/95 border border-forge-border flex items-center justify-center text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors mr-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}

        {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
          const active = idx === currentIndex
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setRawIndex(idx)}
              aria-label={`View review group ${idx + 1}`}
              aria-current={active ? 'true' : undefined}
              className="py-2 px-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue rounded"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-forge-blue'
                    : 'w-2 bg-[#CBD5E1] group-hover:bg-forge-blue/50'
                }`}
              />
            </button>
          )
        })}

        {!showHeader && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="w-9 h-9 rounded-full bg-white/95 border border-forge-border flex items-center justify-center text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors ml-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
