import { useEffect, useRef, useState } from 'react'
import philosophyWideImg from '@/assets/images/philosophy_wide_scene_1796478115625.jpg'

type AssemblyPhase = 'waiting' | 'assembling' | 'assembled' | 'resetting'

// Gentle feather only on the extreme far edges (91%-100%) so 100% of the sculpture & pebbles remain crisp
const WIDE_BLEND_MASK =
  'linear-gradient(to right, transparent 0%, #000 10%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%)'

// Exact isometric polygon boundaries calibrated on the 1376x768 wide Philosophy render
const CLIP_BEDROCK =
  'polygon(0% 72.5%, 48.5% 72.7%, 73% 81.5%, 83% 72.1%, 100% 71.8%, 100% 100%, 0% 100%)'
const CLIP_GLASS_TIER =
  'polygon(63.1% 58.1%, 48.4% 65.8%, 48.4% 72.7%, 73% 81.5%, 83.1% 72.1%, 83.1% 64.6%)'
const CLIP_MARBLE_TIER =
  'polygon(63.1% 45.4%, 48% 52.7%, 48% 57.8%, 72.8% 65.6%, 82.9% 57.7%, 82.9% 52.2%)'
const CLIP_STONE_CROWN =
  'polygon(59% 6.5%, 77% 6.5%, 77.2% 44.9%, 59% 44.9%)'

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

export default function PhilosophyStackAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [cycle, setCycle] = useState(0)
  const [phase, setPhase] = useState<AssemblyPhase>(() =>
    prefersReducedMotion() ? 'assembled' : 'waiting'
  )

  // Observe section visibility continuously so scrolling up or down replays automatically
  useEffect(() => {
    if (prefersReducedMotion()) return
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
          } else {
            setInView(false)
            setPhase('waiting')
          }
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Run deliberate ~4s multi-layer assembly sequence and loop calmly while in view
  useEffect(() => {
    if (prefersReducedMotion() || !inView) return

    let raf1 = 0
    let raf2 = 0
    let lockTimer = 0
    let fadeTimer = 0
    let restartTimer = 0

    raf1 = window.requestAnimationFrame(() => {
      setPhase('waiting')
      raf2 = window.requestAnimationFrame(() => {
        setPhase('assembling')

        lockTimer = window.setTimeout(() => {
          setPhase('assembled')
        }, 3950)

        fadeTimer = window.setTimeout(() => {
          setPhase('resetting')
        }, 6550)

        restartTimer = window.setTimeout(() => {
          setCycle((c) => c + 1)
        }, 7200)
      })
    })

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
      if (lockTimer) window.clearTimeout(lockTimer)
      if (fadeTimer) window.clearTimeout(fadeTimer)
      if (restartTimer) window.clearTimeout(restartTimer)
    }
  }, [inView, cycle])

  const active = phase === 'assembling' || phase === 'assembled'
  const locked = phase === 'assembled'
  const resetting = phase === 'resetting'

  return (
    <div ref={containerRef} className="relative w-full select-none pointer-events-none">
      <div
        className="relative w-full aspect-[1376/768] overflow-visible"
        style={{
          WebkitMaskImage: WIDE_BLEND_MASK,
          maskImage: WIDE_BLEND_MASK,
          WebkitMaskComposite: 'source-in',
          maskComposite: 'intersect',
        }}
      >
        {/* Seamless complete assembled artwork once all 4 tiers lock */}
        <img
          src={philosophyWideImg}
          alt="Three-tier architectural sculpture featuring the complete sculpted stone Fortex Forge mark floating above Identity System marble and Strategy Foundation frosted glass"
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply pointer-events-none select-none transition-opacity duration-700 ease-out"
          style={{ opacity: locked ? 1 : 0 }}
          loading="lazy"
          decoding="async"
        />

        {/* Layer 1: Raw Volcanic Bedrock Foundation */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-[transform,opacity] duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transitionDelay: '0ms',
            opacity: locked || resetting ? 0 : active ? 1 : 0,
            transform: active
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, 36px, 0) scale(0.97)',
          }}
        >
          <img
            src={philosophyWideImg}
            alt=""
            className="w-full h-full object-cover object-center mix-blend-multiply"
            style={{ clipPath: CLIP_BEDROCK }}
          />
        </div>

        {/* Layer 2: Strategy Foundation Frosted Glass Tier */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 transition-[transform,opacity] duration-[1150ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transitionDelay: phase === 'assembling' ? '750ms' : '0ms',
            opacity: locked || resetting ? 0 : active ? 1 : 0,
            transform: active
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, -64px, 0)',
          }}
        >
          <img
            src={philosophyWideImg}
            alt=""
            className="w-full h-full object-cover object-center mix-blend-multiply"
            style={{ clipPath: CLIP_GLASS_TIER }}
          />
        </div>

        {/* Layer 3: Identity System Carrara Marble Tier */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 transition-[transform,opacity] duration-[1150ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transitionDelay: phase === 'assembling' ? '1650ms' : '0ms',
            opacity: locked || resetting ? 0 : active ? 1 : 0,
            transform: active
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, -76px, 0)',
          }}
        >
          <img
            src={philosophyWideImg}
            alt=""
            className="w-full h-full object-cover object-center"
            style={{ clipPath: CLIP_MARBLE_TIER }}
          />
        </div>

        {/* Subtle cobalt blueprint seating energy pulse as layers connect */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[56%] top-[44%] w-[24%] h-[18%] rounded-full z-20 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(21,87,255,0.18) 0%, transparent 72%)',
            opacity: phase === 'assembling' ? 1 : 0,
          }}
        />

        {/* Layer 4: Complete Carved Fortex Forge Stone Emblem */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 transition-[transform,opacity] duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transitionDelay: phase === 'assembling' ? '2550ms' : '0ms',
            opacity: locked || resetting ? 0 : active ? 1 : 0,
            transform: active
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, -90px, 0) scale(0.95)',
          }}
        >
          <img
            src={philosophyWideImg}
            alt=""
            className="w-full h-full object-cover object-center mix-blend-multiply"
            style={{ clipPath: CLIP_STONE_CROWN }}
          />
        </div>
      </div>
    </div>
  )
}
