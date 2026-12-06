import { useEffect, useRef, useState, type PointerEvent } from 'react'
import systemImg from '@/assets/images/mobile_hero_system_1796415771347.jpg'
import comparisonImg from '@/assets/images/mobile_service_comparison_1796551835893.jpg'
import overviewImg from '@/assets/images/mobile_service_overview_1796551836611.jpg'
import strategyImg from '@/assets/images/mobile_service_strategy_1796551838177.jpg'
import identityImg from '@/assets/images/mobile_service_identity_1796551838364.jpg'
import webImg from '@/assets/images/mobile_service_web_1796551839695.jpg'
import completeImg from '@/assets/images/mobile_service_complete_1796551840705.jpg'
import closingImg from '@/assets/images/mobile_hero_conversation_1796415773101.jpg'
import { BrandIcon } from '@/components/ui/BrandLogo'

// ─── MobileServiceStage ────────────────────────────────────────────────────────
// Interactive, multi-layer studio object showcase for ServicesPage across both
// mobile and desktop. Replaces static background wallpapers with isolated 3D
// foreground sculptures featuring passive scroll parallax, pointer/touch tilt,
// ambient float motion, and seamless radial cutout blending.
// ──────────────────────────────────────────────────────────────────────────────

export type MobileServiceVariant =
  | 'system'
  | 'comparison'
  | 'overview'
  | 'strategy'
  | 'identity'
  | 'web'
  | 'complete'
  | 'closing'

interface ServiceStageConfig {
  src: string
  alt: string
  showOrbitRing?: boolean
  showBlueprintAxes?: boolean
  showCobaltAura?: boolean
  eager?: boolean
}

const STAGE_CONFIG: Record<MobileServiceVariant, ServiceStageConfig> = {
  system: {
    src: systemImg,
    alt: 'Fortex Forge brand toolkit featuring laptop, Strategy Identity Web Growth volumes, notebook, and studio mug',
    showOrbitRing: true,
    eager: true,
  },
  comparison: {
    src: comparisonImg,
    alt: 'Side-by-side comparison of generic branding box versus strategic brand packaging system',
    showBlueprintAxes: true,
    showCobaltAura: true,
  },
  overview: {
    src: overviewImg,
    alt: 'Four stacked stone monolith blocks labeled Strategy, Identity, Digital, and Growth',
    showOrbitRing: true,
  },
  strategy: {
    src: strategyImg,
    alt: 'Translucent cobalt blue crystal chess king standing on carved black marble block ahead of dark pawns',
    showBlueprintAxes: true,
    showCobaltAura: true,
  },
  identity: {
    src: identityImg,
    alt: 'Fortex Forge brand identity box, Brand Guidelines manual, monochrome stationery cards, and colour swatch sheet',
    showOrbitRing: true,
  },
  web: {
    src: webImg,
    alt: 'Modern studio laptop showcasing the Fortex Forge website alongside Build Launch Scale strategy volumes',
    showBlueprintAxes: true,
  },
  complete: {
    src: completeImg,
    alt: 'Complete brand and web display suite uniting studio monitor, tablet, smartphone, presentation box, and brand guide',
    showOrbitRing: true,
    showCobaltAura: true,
  },
  closing: {
    src: closingImg,
    alt: 'Fortex Forge workspace setup with studio laptop, Strategy Design Technology Impact books, and ceramic mug',
    showOrbitRing: true,
  },
}

interface MobileServiceStageProps {
  variant: MobileServiceVariant
  /** Set true to show only below lg breakpoint; defaults to responsive across all screens */
  mobileOnly?: boolean
  className?: string
}

export default function MobileServiceStage({
  variant,
  mobileOnly = false,
  className = '',
}: MobileServiceStageProps) {
  const cfg = STAGE_CONFIG[variant]
  const containerRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(Boolean(cfg.eager))
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 })
  const [scrollOffset, setScrollOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const node = containerRef.current
    if (!node) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      const raf = window.requestAnimationFrame(() => setInView(true))
      return () => window.cancelAnimationFrame(raf)
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  setInView(true)
                }
              }
            },
            { threshold: 0.12 }
          )
        : null

    observer?.observe(node)

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        const el = containerRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2
        const clamped = Math.max(-14, Math.min(14, -centerOffset * 0.04))
        setScrollOffset(clamped)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const updateTiltFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    const clampedX = Math.max(-1, Math.min(1, nx))
    const clampedY = Math.max(-1, Math.min(1, ny))
    setTilt({
      rx: -clampedY * 6.5,
      ry: clampedX * 8,
      tx: clampedX * 8,
      ty: clampedY * 5,
    })
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    updateTiltFromPointer(e)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' || isDragging) {
      updateTiltFromPointer(e)
    }
  }

  const handlePointerReset = () => {
    setIsDragging(false)
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 })
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerReset}
      onPointerLeave={handlePointerReset}
      onPointerCancel={handlePointerReset}
      className={[
        mobileOnly
          ? 'lg:hidden relative w-full max-w-[380px] sm:max-w-[460px] mx-auto'
          : 'relative w-full max-w-[420px] sm:max-w-[500px] lg:max-w-none mx-auto',
        'select-none touch-pan-y transition-[opacity,transform] duration-700 ease-forge',
        inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-[0.97]',
        className,
      ].join(' ')}
    >
      {/* Layer 1: Architectural registration hairlines + cobalt geometry (opposing depth parallax) */}
      <div
        className="pointer-events-none absolute inset-x-3 inset-y-2 z-0 transition-transform duration-300 ease-forge"
        style={{
          transform: `translate3d(${(-tilt.tx * 0.48).toFixed(2)}px, ${(-tilt.ty * 0.48 - scrollOffset * 0.5).toFixed(2)}px, 0)`,
        }}
        aria-hidden="true"
      >
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-forge-border" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-forge-border" />
        <span className="absolute bottom-2 left-0 w-3 h-3 border-b border-l border-forge-border" />
        <span className="absolute bottom-2 right-0 w-3 h-3 border-b border-r border-forge-border" />

        {cfg.showOrbitRing && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[72%] aspect-square rounded-full border border-dashed border-forge-blue/15 animate-orbit-slow" />
          </div>
        )}

        {cfg.showBlueprintAxes && (
          <div className="absolute inset-0 flex items-center justify-center opacity-45">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-forge-blue/25 to-transparent" />
            <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-forge-blue/20 to-transparent" />
          </div>
        )}

        {cfg.showCobaltAura && (
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 60% 52% at 50% 52%, rgba(21,87,255,0.08) 0%, transparent 74%)',
            }}
          />
        )}
      </div>

      {/* Layer 2 & 3: Interactive 3D perspective stage + floating studio cutout */}
      <div
        className={[
          'relative z-10 w-full cursor-grab active:cursor-grabbing',
          isDragging
            ? 'transition-transform duration-75 ease-out'
            : 'transition-transform duration-500 ease-forge',
        ].join(' ')}
        style={{
          transform: `perspective(1050px) translate3d(${tilt.tx.toFixed(2)}px, ${(tilt.ty + scrollOffset).toFixed(2)}px, 0) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) ${
            isDragging ? 'scale(1.02)' : 'scale(1)'
          }`,
        }}
      >
        <div className="relative w-full aspect-[4/3] flex items-center justify-center animate-hero-float">
          {imgError ? (
            <div className="w-full h-full rounded-2xl bg-forge-surface border border-forge-border flex flex-col items-center justify-center gap-3 p-6">
              <BrandIcon className="w-12 h-12" variant="dark" />
              <span className="text-xs font-medium text-forge-muted">Fortex Forge Studio</span>
            </div>
          ) : (
            <img
              src={cfg.src}
              alt={cfg.alt}
              referrerPolicy="no-referrer"
              loading={cfg.eager ? 'eager' : 'lazy'}
              fetchPriority={cfg.eager ? 'high' : undefined}
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain forge-studio-cutout pointer-events-none"
            />
          )}
        </div>

        {/* Synchronized breathing ambient ground shadow */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-3 w-[56%] h-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(13,17,23,0.16)_0%,rgba(13,17,23,0.05)_48%,transparent_75%)] blur-[2px] animate-hero-shadow pointer-events-none"
        />
      </div>
    </div>
  )
}
