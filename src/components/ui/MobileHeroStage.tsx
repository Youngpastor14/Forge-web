import { useEffect, useRef, useState, type PointerEvent } from 'react'
import monolithImg from '@/assets/images/mobile_hero_monolith_1796415770233.jpg'
import showcaseImg from '@/assets/images/mobile_hero_showcase_1796415770986.jpg'
import systemImg from '@/assets/images/mobile_hero_system_1796415771347.jpg'
import blueprintImg from '@/assets/images/mobile_hero_blueprint_1796415772373.jpg'
import editorialImg from '@/assets/images/mobile_hero_editorial_1796415772605.jpg'
import conversationImg from '@/assets/images/mobile_hero_conversation_1796415773101.jpg'
import { BrandIcon } from '@/components/ui/BrandLogo'

// ─── MobileHeroStage ───────────────────────────────────────────────────────────
// Interactive, multi-layer foreground hero centerpiece for mobile/tablet (< lg).
// Replaces buried background images with a kinetic studio object that responds
// to touch/pointer tilt, scroll parallax, and continuous organic levitation.
// ──────────────────────────────────────────────────────────────────────────────

export type MobileHeroVariant =
  | 'monolith'
  | 'showcase'
  | 'system'
  | 'blueprint'
  | 'editorial'
  | 'conversation'

interface VariantConfig {
  src: string
  alt: string
  aspectClass: string
  showOrbitRing?: boolean
  showBlueprintAxes?: boolean
}

const VARIANT_CONFIG: Record<MobileHeroVariant, VariantConfig> = {
  monolith: {
    src: monolithImg,
    alt: 'Carved black stone Fortex Forge monolith and sculptor chisel',
    aspectClass: 'aspect-[4/3]',
    showOrbitRing: true,
  },
  showcase: {
    src: showcaseImg,
    alt: 'Fortex Forge portfolio showcase presented on sleek studio laptop',
    aspectClass: 'aspect-[4/3]',
    showOrbitRing: false,
  },
  system: {
    src: systemImg,
    alt: 'Strategy, identity, web, and growth studio toolkit arrangement',
    aspectClass: 'aspect-[4/3]',
    showOrbitRing: true,
  },
  blueprint: {
    src: blueprintImg,
    alt: 'Fortex Forge geometric mark rendered inside technical blueprint grid',
    aspectClass: 'aspect-[4/3]',
    showBlueprintAxes: true,
  },
  editorial: {
    src: editorialImg,
    alt: 'Minimalist laptop alongside Brand, Strategy, and Execution volumes',
    aspectClass: 'aspect-[4/3]',
    showOrbitRing: false,
  },
  conversation: {
    src: conversationImg,
    alt: 'Fortex Forge studio desk setup with strategy volumes and notebook',
    aspectClass: 'aspect-[4/3]',
    showOrbitRing: true,
  },
}

interface MobileHeroStageProps {
  variant: MobileHeroVariant
  className?: string
}

export default function MobileHeroStage({ variant, className = '' }: MobileHeroStageProps) {
  const cfg = VARIANT_CONFIG[variant]
  const containerRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 })
  const [scrollOffset, setScrollOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Subtle passive scroll parallax on mobile without layout shifts
  useEffect(() => {
    if (typeof window === 'undefined') return
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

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
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const updateTiltFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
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
      rx: -clampedY * 7,
      ry: clampedX * 9,
      tx: clampedX * 8,
      ty: clampedY * 6,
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
        'lg:hidden relative w-full max-w-[360px] sm:max-w-[440px] mx-auto select-none touch-pan-y hero-enter-3',
        className,
      ].join(' ')}
    >
      {/* Layer 1: Architectural registration hairlines (parallax opposite depth) */}
      <div
        className="pointer-events-none absolute inset-x-4 inset-y-2 z-0 transition-transform duration-300 ease-forge"
        style={{
          transform: `translate3d(${(-tilt.tx * 0.45).toFixed(2)}px, ${(-tilt.ty * 0.45 - scrollOffset * 0.5).toFixed(2)}px, 0)`,
        }}
        aria-hidden="true"
      >
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-forge-border" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-forge-border" />
        <span className="absolute bottom-2 left-0 w-3 h-3 border-b border-l border-forge-border" />
        <span className="absolute bottom-2 right-0 w-3 h-3 border-b border-r border-forge-border" />

        {cfg.showOrbitRing && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[74%] aspect-square rounded-full border border-dashed border-forge-blue/15 animate-orbit-slow" />
          </div>
        )}

        {cfg.showBlueprintAxes && (
          <div className="absolute inset-0 flex items-center justify-center opacity-45">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-forge-blue/25 to-transparent" />
            <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-forge-blue/20 to-transparent" />
          </div>
        )}
      </div>

      {/* Layer 2 & 3: Interactive 3D perspective stage + floating foreground object */}
      <div
        className={[
          'relative z-10 w-full cursor-grab active:cursor-grabbing',
          isDragging ? 'transition-transform duration-75 ease-out' : 'transition-transform duration-500 ease-forge',
        ].join(' ')}
        style={{
          transform: `perspective(950px) translate3d(${tilt.tx.toFixed(2)}px, ${(tilt.ty + scrollOffset).toFixed(2)}px, 0) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        }}
      >
        <div className={`relative w-full ${cfg.aspectClass} flex items-center justify-center animate-hero-float`}>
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
              loading="eager"
              decoding="async"
              fetchPriority="high"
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
