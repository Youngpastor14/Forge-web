import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import rawStoneImg from '@/assets/images/monolith_raw_stone_1796417001914.jpg'
import carvedStoneImg from '@/assets/images/monolith_carved_clean_1796417002007.jpg'
import chiselToolImg from '@/assets/images/sculptor_chisel_tool_1796417002999.jpg'
import hammerToolImg from '@/assets/images/sculptor_hammer_tool_1796417388492.jpg'

// ─── StoneCarveHero ────────────────────────────────────────────────────────────
// Blacksmith / stonemason forging sequence for the Home hero:
//   Act I   (0.00s – 0.72s): Raw uncarved obsidian monolith enters the frame
//   Act II  (0.66s – 1.05s): Chisel plants onto Strike #1; blacksmith hammer enters cocked
//   Act III (1.05s – 5.20s): 9 decisive hammer-on-chisel strikes — hammer winds up,
//                            slams onto the chisel's walnut butt, plunges the blade
//                            into the stone, jolts the monolith, cleaves open one crisp
//                            Fortex Forge geometric facet per blow, and showers gravity-
//                            driven stone dust puffs, rock shards, and sparks onto the floor
//   Act IV  (5.20s – 5.95s): Hammer exits to the right edge; chisel settles beside the
//                            forged monolith; interactive 3D tilt & gentle float engage
// ──────────────────────────────────────────────────────────────────────────────

const SCENE_W = 1200
const SCENE_H = 896
const FLOOR_Y = 744

interface Point {
  x: number
  y: number
}

interface ForgingBlow {
  id: string
  // Chisel cutting bevel placement in 1200x896 scene space
  tip: Point
  chiselAngleDeg: number
  // Geometric facet mask cleaved open on this hammer strike
  revealShape:
    | { kind: 'rect'; x: number; y: number; w: number; h: number }
    | { kind: 'poly'; points: string }
}

// 9 authentic blacksmith forging strikes mapping out the Fortex Forge monogram
const FORGING_BLOWS: ForgingBlow[] = [
  {
    id: 'blow-crown-left',
    tip: { x: 508, y: 330 },
    chiselAngleDeg: -6,
    revealShape: { kind: 'rect', x: 468, y: 266, w: 94, h: 108 },
  },
  {
    id: 'blow-crown-bridge',
    tip: { x: 604, y: 348 },
    chiselAngleDeg: -2,
    revealShape: { kind: 'rect', x: 546, y: 306, w: 118, h: 68 },
  },
  {
    id: 'blow-crown-right',
    tip: { x: 700, y: 328 },
    chiselAngleDeg: -8,
    revealShape: { kind: 'rect', x: 650, y: 266, w: 94, h: 108 },
  },
  {
    id: 'blow-chevron-left',
    tip: { x: 544, y: 422 },
    chiselAngleDeg: 5,
    revealShape: { kind: 'poly', points: '472,380 622,380 578,466 472,466' },
  },
  {
    id: 'blow-chevron-right',
    tip: { x: 668, y: 412 },
    chiselAngleDeg: -4,
    revealShape: { kind: 'poly', points: '598,380 742,380 742,452 572,452' },
  },
  {
    id: 'blow-outer-arm',
    tip: { x: 528, y: 504 },
    chiselAngleDeg: 10,
    revealShape: { kind: 'poly', points: '472,456 604,456 588,546 472,546' },
  },
  {
    id: 'blow-lower-foot',
    tip: { x: 556, y: 558 },
    chiselAngleDeg: 7,
    revealShape: { kind: 'rect', x: 486, y: 522, w: 122, h: 72 },
  },
  {
    id: 'blow-inner-core',
    tip: { x: 604, y: 530 },
    chiselAngleDeg: 1,
    revealShape: { kind: 'poly', points: '574,478 662,478 648,582 574,582' },
  },
  {
    id: 'blow-right-pillar',
    tip: { x: 696, y: 516 },
    chiselAngleDeg: -9,
    revealShape: { kind: 'poly', points: '636,426 742,426 742,592 630,592' },
  },
]

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  life: number
  maxLife: number
  kind: 'dust' | 'shard' | 'cobalt' | 'spark'
  rot: number
  vRot: number
  shade: string
  bounces: number
  sides?: number[]
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function easeInCubic(t: number): number {
  return t * t * t
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

interface ProcessedChisel {
  dataUrl: string
  w: number
  h: number
  tipPercentX: number
  tipPercentY: number
  buttPercentX: number
  buttPercentY: number
}

interface ProcessedHammer {
  dataUrl: string
  w: number
  h: number
  facePercentX: number
  facePercentY: number
}

function floodRemoveWhiteBg(img: HTMLImageElement, targetWidth = 720) {
  const w = targetWidth
  const h = Math.round((img.naturalHeight / img.naturalWidth) * w) || Math.round(targetWidth * 0.747)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.drawImage(img, 0, 0, w, h)
  const imgData = ctx.getImageData(0, 0, w, h)
  const d = imgData.data
  const total = w * h
  const visited = new Uint8Array(total)
  const isBg = new Uint8Array(total)

  const isNearWhite = (idx: number) => {
    const r = d[idx * 4]
    const g = d[idx * 4 + 1]
    const b = d[idx * 4 + 2]
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    return min > 234 && max - min < 22
  }

  const queue = new Int32Array(total)
  let head = 0
  let tail = 0

  const seed = (x: number, y: number) => {
    const idx = y * w + x
    if (!visited[idx] && isNearWhite(idx)) {
      visited[idx] = 1
      isBg[idx] = 1
      queue[tail++] = idx
    }
  }

  for (let x = 0; x < w; x++) {
    seed(x, 0)
    seed(x, h - 1)
  }
  for (let y = 0; y < h; y++) {
    seed(0, y)
    seed(w - 1, y)
  }

  while (head < tail) {
    const idx = queue[head++]
    const x = idx % w
    const y = (idx - x) / w
    if (x > 0 && !visited[idx - 1] && isNearWhite(idx - 1)) {
      visited[idx - 1] = 1
      isBg[idx - 1] = 1
      queue[tail++] = idx - 1
    }
    if (x < w - 1 && !visited[idx + 1] && isNearWhite(idx + 1)) {
      visited[idx + 1] = 1
      isBg[idx + 1] = 1
      queue[tail++] = idx + 1
    }
    if (y > 0 && !visited[idx - w] && isNearWhite(idx - w)) {
      visited[idx - w] = 1
      isBg[idx - w] = 1
      queue[tail++] = idx - w
    }
    if (y < h - 1 && !visited[idx + w] && isNearWhite(idx + w)) {
      visited[idx + w] = 1
      isBg[idx + w] = 1
      queue[tail++] = idx + w
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x
      if (isBg[idx]) {
        d[idx * 4 + 3] = 0
      } else {
        const touchesBg =
          (x > 0 && isBg[idx - 1]) ||
          (x < w - 1 && isBg[idx + 1]) ||
          (y > 0 && isBg[idx - w]) ||
          (y < h - 1 && isBg[idx + w])
        if (touchesBg) {
          const lum = (d[idx * 4] + d[idx * 4 + 1] + d[idx * 4 + 2]) / 3
          if (lum > 208) {
            d[idx * 4 + 3] = Math.max(0, Math.round((245 - lum) * 6.5))
          }
        }
      }
    }
  }

  return { canvas, ctx, imgData, isBg, w, h }
}

function processChiselCutout(img: HTMLImageElement): ProcessedChisel {
  const res = floodRemoveWhiteBg(img, 720)
  if (!res) {
    return {
      dataUrl: chiselToolImg,
      w: 720,
      h: 538,
      tipPercentX: 20,
      tipPercentY: 84,
      buttPercentX: 82,
      buttPercentY: 18,
    }
  }

  const { canvas, ctx, imgData, isBg, w, h } = res
  let bestTipScore = Infinity
  let bestButtScore = -Infinity
  let tipX = Math.round(w * 0.2)
  let tipY = Math.round(h * 0.84)
  let buttX = Math.round(w * 0.82)
  let buttY = Math.round(h * 0.18)

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x
      if (isBg[idx]) continue
      const score = x - y * 1.05
      if (score < bestTipScore) {
        bestTipScore = score
        tipX = x
        tipY = y
      }
      if (score > bestButtScore) {
        bestButtScore = score
        buttX = x
        buttY = y
      }
    }
  }

  // Step slightly inward from extreme top-right apex onto center of solid wooden butt end
  const padX = Math.round(w * 0.024)
  const padY = Math.round(h * 0.028)
  buttX = Math.max(0, buttX - padX)
  buttY = Math.min(h - 1, buttY + padY)

  ctx.putImageData(imgData, 0, 0)
  return {
    dataUrl: canvas.toDataURL('image/png'),
    w,
    h,
    tipPercentX: Number(((tipX / w) * 100).toFixed(2)),
    tipPercentY: Number(((tipY / h) * 100).toFixed(2)),
    buttPercentX: Number(((buttX / w) * 100).toFixed(2)),
    buttPercentY: Number(((buttY / h) * 100).toFixed(2)),
  }
}

function processHammerCutout(img: HTMLImageElement): ProcessedHammer {
  const res = floodRemoveWhiteBg(img, 720)
  if (!res) {
    return {
      dataUrl: hammerToolImg,
      w: 720,
      h: 538,
      facePercentX: 37,
      facePercentY: 71,
    }
  }
  const { canvas, ctx, imgData } = res
  ctx.putImageData(imgData, 0, 0)
  // Striking face sits right at the lower-left flat steel head face (37%, 71%)
  return {
    dataUrl: canvas.toDataURL('image/png'),
    w: res.w,
    h: res.h,
    facePercentX: 37,
    facePercentY: 71,
  }
}

interface StoneCarveHeroProps {
  className?: string
}

export default function StoneCarveHero({ className = '' }: StoneCarveHeroProps) {
  const uid = useId().replace(/:/g, '')
  const maskId = `carve-mask-${uid}`
  const blurId = `carve-feather-${uid}`

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chiselElRef = useRef<HTMLDivElement>(null)
  const hammerElRef = useRef<HTMLDivElement>(null)
  const stoneWrapRef = useRef<HTMLDivElement>(null)
  const flashStoneRef = useRef<HTMLDivElement>(null)
  const flashButtRef = useRef<HTMLDivElement>(null)

  const [chiselAsset, setChiselAsset] = useState<ProcessedChisel | null>(null)
  const [hammerAsset, setHammerAsset] = useState<ProcessedHammer | null>(null)
  const [phase, setPhase] = useState<'entering' | 'carving' | 'complete'>(() =>
    prefersReducedMotion ? 'complete' : 'entering'
  )
  const [revealedCount, setRevealedCount] = useState<number>(() =>
    prefersReducedMotion ? FORGING_BLOWS.length : 0
  )
  const [chipsOpacity, setChipsOpacity] = useState<number>(() => (prefersReducedMotion ? 1 : 0))
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [inView, setInView] = useState(true)
  const [runKey, setRunKey] = useState(0)

  // Process transparent studio cutouts once on mount
  useEffect(() => {
    let active = true
    const cImg = new Image()
    cImg.crossOrigin = 'anonymous'
    cImg.src = chiselToolImg
    cImg.onload = () => {
      if (!active) return
      try {
        setChiselAsset(processChiselCutout(cImg))
      } catch {
        setChiselAsset({
          dataUrl: chiselToolImg,
          w: 720,
          h: 538,
          tipPercentX: 20,
          tipPercentY: 84,
          buttPercentX: 82,
          buttPercentY: 18,
        })
      }
    }

    const hImg = new Image()
    hImg.crossOrigin = 'anonymous'
    hImg.src = hammerToolImg
    hImg.onload = () => {
      if (!active) return
      try {
        setHammerAsset(processHammerCutout(hImg))
      } catch {
        setHammerAsset({
          dataUrl: hammerToolImg,
          w: 720,
          h: 538,
          facePercentX: 37,
          facePercentY: 71,
        })
      }
    }

    return () => {
      active = false
    }
  }, [])

  // Pause cleanly when scrolled away and reset smoothly on re-entry
  useEffect(() => {
    if (prefersReducedMotion) return
    const node = stageRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
          } else {
            setInView(false)
            setPhase('entering')
            setRevealedCount(0)
            setChipsOpacity(0)
          }
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  // Main choreographed blacksmith forging loop (auto-replays smoothly while in view)
  useEffect(() => {
    if (!chiselAsset || !hammerAsset || (!inView && !prefersReducedMotion)) return

    if (prefersReducedMotion) {
      if (stoneWrapRef.current) {
        stoneWrapRef.current.style.opacity = '1'
        stoneWrapRef.current.style.transform = 'translate3d(0,0,0) scale(1)'
      }
      if (chiselElRef.current) {
        chiselElRef.current.style.opacity = '1'
        chiselElRef.current.style.left = `${(786 / SCENE_W) * 100}%`
        chiselElRef.current.style.top = `${(680 / SCENE_H) * 100}%`
        chiselElRef.current.style.transform = `translate3d(-${chiselAsset.tipPercentX}%, -${chiselAsset.tipPercentY}%, 0) rotate(14deg)`
      }
      if (hammerElRef.current) {
        hammerElRef.current.style.opacity = '0'
      }
      return
    }

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d') ?? null
    if (canvas && ctx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = SCENE_W * dpr
      canvas.height = SCENE_H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const particles: Particle[] = []
    let prevTime = performance.now()
    const startTime = prevTime
    let rafId = 0

    let currentPhase: 'entering' | 'carving' | 'complete' = 'entering'
    let revealedMax = 0
    let stoneImpulseX = 0
    let stoneImpulseY = 0
    let chiselPlunge = 0

    // Chisel & hammer geometry inside 1200x896 scene
    const chiselBoxW = 0.46 * SCENE_W
    const chiselBoxH = chiselBoxW * (chiselAsset.h / chiselAsset.w)
    const buttDx = ((chiselAsset.buttPercentX - chiselAsset.tipPercentX) / 100) * chiselBoxW
    const buttDy = ((chiselAsset.buttPercentY - chiselAsset.tipPercentY) / 100) * chiselBoxH

    const hammerBoxW = 0.68 * SCENE_W
    const hammerBoxH = hammerBoxW * (hammerAsset.h / hammerAsset.w)
    const hGripX = 0.86
    const hGripY = 0.28
    const hVx0 = (hammerAsset.facePercentX / 100 - hGripX) * hammerBoxW
    const hVy0 = (hammerAsset.facePercentY / 100 - hGripY) * hammerBoxH

    // At +82deg clockwise rotation, the hammer's flat steel striking face aligns ~130deg
    // down-left squarely onto the chisel butt while the walnut handle stays naturally right
    const IMPACT_DEG = 82
    const COCK_DEG = 122
    const REBOUND_DEG = 102
    const impactRad = (IMPACT_DEG * Math.PI) / 180
    const impactRx = hVx0 * Math.cos(impactRad) - hVy0 * Math.sin(impactRad)
    const impactRy = hVx0 * Math.sin(impactRad) + hVy0 * Math.cos(impactRad)

    const hammerPosAtAngle = (bx: number, by: number, deg: number, wristLift = 0) => {
      const r = (deg * Math.PI) / 180
      const rx = hVx0 * Math.cos(r) - hVy0 * Math.sin(r)
      const ry = hVx0 * Math.sin(r) + hVy0 * Math.cos(r)
      return {
        x: bx - impactRx + rx + wristLift * 0.45,
        y: by - impactRy + ry - wristLift,
      }
    }

    // Deliberate, unhurried master craftsman timing windows (ms)
    const T_STONE_END = 1050
    const T_TOOLS_ENTER_END = 1650
    const BLOW_DURATION = 780 // ~0.78s per thoughtful, precise strike
    const T_FORGE_END = T_TOOLS_ENTER_END + FORGING_BLOWS.length * BLOW_DURATION // ~8670ms
    const T_SETTLE_END = T_FORGE_END + 950
    const T_HOLD_END = T_SETTLE_END + 2400
    const T_CYCLE_END = T_HOLD_END + 480

    const triggerBlowImpact = (tip: Point, butt: Point, blowIdx: number) => {
      chiselPlunge = 13
      stoneImpulseX = -2.4
      stoneImpulseY = 1.6

      // Show flash at stone cut AND sharp shock-glint on chisel wooden butt
      const flashS = flashStoneRef.current
      if (flashS) {
        flashS.style.left = `${(tip.x / SCENE_W) * 100}%`
        flashS.style.top = `${(tip.y / SCENE_H) * 100}%`
        flashS.style.opacity = '0.95'
        flashS.style.transform = 'translate(-50%, -50%) scale(0.85)'
      }
      const flashB = flashButtRef.current
      if (flashB) {
        flashB.style.left = `${(butt.x / SCENE_W) * 100}%`
        flashB.style.top = `${(butt.y / SCENE_H) * 100}%`
        flashB.style.opacity = '0.9'
        flashB.style.transform = 'translate(-50%, -50%) scale(0.9)'
      }

      // 1. Fine limestone dust plume expanding from the stone cut point
      for (let i = 0; i < 16; i++) {
        const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.45
        const speed = 35 + Math.random() * 115
        const shades = ['241,245,249', '226,232,240', '203,213,225', '255,255,255']
        particles.push({
          x: tip.x + (Math.random() - 0.5) * 12,
          y: tip.y + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed + 16,
          vy: Math.sin(angle) * speed - 24,
          size: 3.5 + Math.random() * 7.5,
          alpha: 0.45 + Math.random() * 0.28,
          life: 0,
          maxLife: 0.6 + Math.random() * 0.65,
          kind: 'dust',
          rot: 0,
          vRot: 0,
          shade: shades[i % shades.length],
          bounces: 0,
        })
      }

      // 2. Heavy chipped obsidian & white carved mineral shards falling to the floor
      for (let i = 0; i < 14; i++) {
        const angle = -Math.PI * 0.72 + (Math.random() - 0.25) * Math.PI * 1.15
        const speed = 115 + Math.random() * 245
        const isCobalt = Math.random() < 0.16
        const isLightMineral = Math.random() < 0.44
        const shade = isCobalt
          ? '#1557FF'
          : isLightMineral
            ? '#E2E8F0'
            : Math.random() < 0.5
              ? '#0D1117'
              : '#334155'
        const vertices = 4 + Math.floor(Math.random() * 2)
        const sides: number[] = []
        for (let v = 0; v < vertices; v++) sides.push(0.58 + Math.random() * 0.58)

        particles.push({
          x: tip.x + (Math.random() - 0.5) * 10,
          y: tip.y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 68,
          size: isCobalt ? 2.4 + Math.random() * 1.9 : 2.6 + Math.random() * 4.4,
          alpha: 0.96,
          life: 0,
          maxLife: 1.45 + Math.random() * 1.0,
          kind: isCobalt ? 'cobalt' : 'shard',
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 16,
          shade,
          bounces: 0,
          sides,
        })
      }

      // 3. Tiny crisp kinetic strike glints where hammer face hits chisel butt
      for (let i = 0; i < 6; i++) {
        const ang = -Math.PI * 0.6 + (Math.random() - 0.5) * Math.PI * 1.2
        const spd = 75 + Math.random() * 125
        particles.push({
          x: butt.x,
          y: butt.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 30,
          size: 1.8 + Math.random() * 1.8,
          alpha: 0.78,
          life: 0,
          maxLife: 0.22 + Math.random() * 0.16,
          kind: 'spark',
          rot: 0,
          vRot: 0,
          shade: i % 2 === 0 ? '#FFFFFF' : '#CBD5E1',
          bounces: 0,
        })
      }

      if (blowIdx >= 3) {
        setChipsOpacity(Math.min(1, (blowIdx - 2) / (FORGING_BLOWS.length - 3)))
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - prevTime) / 1000))
      prevTime = now
      const elapsed = now - startTime

      // ── Act I: Raw uncarved stone enters frame first ─────────────────────
      if (stoneWrapRef.current) {
        const enterT = Math.min(1, elapsed / T_STONE_END)
        const eased = easeOutCubic(enterT)
        const yLift = (1 - eased) * 32
        const sc = 0.94 + 0.06 * eased
        stoneImpulseX *= 0.76
        stoneImpulseY *= 0.76
        stoneWrapRef.current.style.opacity = `${Math.min(1, eased * 1.3)}`
        stoneWrapRef.current.style.transform = `translate3d(${stoneImpulseX.toFixed(2)}px, ${(yLift + stoneImpulseY).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`
      }

      const chiselEl = chiselElRef.current
      const hammerEl = hammerElRef.current
      const flashS = flashStoneRef.current
      const flashB = flashButtRef.current

      // Decay flashes smoothly
      if (flashS) {
        const op = parseFloat(flashS.style.opacity || '0')
        if (op > 0.01) {
          flashS.style.opacity = `${(op * 0.72).toFixed(3)}`
          flashS.style.transform = 'translate(-50%, -50%) scale(1.6)'
        }
      }
      if (flashB) {
        const op = parseFloat(flashB.style.opacity || '0')
        if (op > 0.01) {
          flashB.style.opacity = `${(op * 0.7).toFixed(3)}`
          flashB.style.transform = 'translate(-50%, -50%) scale(1.5)'
        }
      }

      let tipX = 980
      let tipY = 230
      let chiselDeg = -6
      let chiselAlpha = 0

      let hammerFaceX = 1160
      let hammerFaceY = 180
      let hammerDeg = COCK_DEG
      let hammerAlpha = 0

      if (elapsed < T_STONE_END * 0.88) {
        chiselAlpha = 0
        hammerAlpha = 0
      } else if (elapsed < T_TOOLS_ENTER_END) {
        // ── Act II: Chisel seats firmly onto Strike #1; Hammer enters cocked up-right ──
        const t = easeOutCubic((elapsed - T_STONE_END * 0.88) / (T_TOOLS_ENTER_END - T_STONE_END * 0.88))
        const first = FORGING_BLOWS[0]
        tipX = 980 + (first.tip.x - 980) * t
        tipY = 200 + (first.tip.y - 200) * t
        chiselDeg = -12 + (first.chiselAngleDeg + 12) * t
        chiselAlpha = Math.min(1, t * 1.3)

        const rad = (chiselDeg * Math.PI) / 180
        const bx = tipX + buttDx * Math.cos(rad) - buttDy * Math.sin(rad)
        const by = tipY + buttDx * Math.sin(rad) + buttDy * Math.cos(rad)

        const targetPos = hammerPosAtAngle(bx, by, COCK_DEG, 14)
        hammerFaceX = targetPos.x + 220 * (1 - t)
        hammerFaceY = targetPos.y - 90 * (1 - t)
        hammerDeg = COCK_DEG + 10 * (1 - t)
        hammerAlpha = Math.min(1, t * 1.2)
      } else if (elapsed < T_FORGE_END) {
        // ── Act III: 9 Deliberate Master Blacksmith Strikes ─────────────────
        if (currentPhase !== 'carving') {
          currentPhase = 'carving'
          setPhase('carving')
        }
        chiselAlpha = 1
        hammerAlpha = 1

        const forgeElapsed = elapsed - T_TOOLS_ENTER_END
        const blowIdx = Math.min(FORGING_BLOWS.length - 1, Math.floor(forgeElapsed / BLOW_DURATION))
        const localT = (forgeElapsed - blowIdx * BLOW_DURATION) / BLOW_DURATION
        const blow = FORGING_BLOWS[blowIdx]
        const prevBlow = blowIdx > 0 ? FORGING_BLOWS[blowIdx - 1] : blow

        // 1. Careful chisel positioning (0.00..0.36) -> locked dead-still (0.36..1.00)
        if (blowIdx > 0 && localT < 0.36) {
          const hopT = easeInOutCubic(localT / 0.36)
          const arcLift = Math.sin(hopT * Math.PI) * 16
          tipX = prevBlow.tip.x + (blow.tip.x - prevBlow.tip.x) * hopT + arcLift * 0.65
          tipY = prevBlow.tip.y + (blow.tip.y - prevBlow.tip.y) * hopT - arcLift
          chiselDeg = prevBlow.chiselAngleDeg + (blow.chiselAngleDeg - prevBlow.chiselAngleDeg) * hopT
        } else {
          tipX = blow.tip.x
          tipY = blow.tip.y
          chiselDeg = blow.chiselAngleDeg
        }

        // Axial chisel plunge into the obsidian strictly along the shaft axis (butt -> tip)
        chiselPlunge *= 0.8
        const rad = (chiselDeg * Math.PI) / 180
        const rotButtDx = buttDx * Math.cos(rad) - buttDy * Math.sin(rad)
        const rotButtDy = buttDx * Math.sin(rad) + buttDy * Math.cos(rad)
        const shaftLen = Math.hypot(rotButtDx, rotButtDy) || 1
        const curTipX = tipX + (-rotButtDx / shaftLen) * chiselPlunge
        const curTipY = tipY + (-rotButtDy / shaftLen) * chiselPlunge

        const buttX = curTipX + rotButtDx
        const buttY = curTipY + rotButtDy
        tipX = curTipX
        tipY = curTipY

        // 2. Impact cleave at localT >= 0.77
        if (localT >= 0.77 && revealedMax < blowIdx + 1) {
          revealedMax = blowIdx + 1
          setRevealedCount(revealedMax)
          triggerBlowImpact({ x: tipX, y: tipY }, { x: buttX, y: buttY }, blowIdx)
        }

        // 3. Natural wrist-arc blacksmith swing:
        //    0.00..0.36 -> Chisel plants; hammer smoothly lifts & cocks back right
        //    0.36..0.62 -> Measured backswing peak at +122deg (heavy steel poise)
        //    0.62..0.77 -> Fast heavy gravity downstroke (+122deg -> +82deg dead-center on butt)
        //    0.77..1.00 -> Crisp elastic rebound off chisel butt (+82deg -> +102deg)
        let curHammerDeg = COCK_DEG
        let wristLift = 0
        if (localT < 0.62) {
          const wt = easeOutCubic(localT / 0.62)
          const startAng = blowIdx === 0 ? COCK_DEG : REBOUND_DEG
          curHammerDeg = startAng + (COCK_DEG - startAng) * wt
          wristLift = 14 * wt
        } else if (localT < 0.77) {
          const st = easeInCubic((localT - 0.62) / 0.15)
          curHammerDeg = COCK_DEG + (IMPACT_DEG - COCK_DEG) * st
          wristLift = 14 * (1 - st)
        } else {
          const rt = easeOutCubic((localT - 0.77) / 0.23)
          curHammerDeg = IMPACT_DEG + (REBOUND_DEG - IMPACT_DEG) * rt
          wristLift = 6 * rt
        }

        const pos = hammerPosAtAngle(buttX, buttY, curHammerDeg, wristLift)
        hammerFaceX = pos.x
        hammerFaceY = pos.y
        hammerDeg = curHammerDeg
      } else {
        // ── Act IV: Hammer withdraws smoothly to right; chisel rests beside monolith ──
        if (revealedMax < FORGING_BLOWS.length) {
          revealedMax = FORGING_BLOWS.length
          setRevealedCount(FORGING_BLOWS.length)
          setChipsOpacity(1)
        }
        if (currentPhase !== 'complete') {
          currentPhase = 'complete'
          setPhase('complete')
          setChipsOpacity(1)
        }

        const settleT = Math.min(1, (elapsed - T_FORGE_END) / (T_SETTLE_END - T_FORGE_END))
        const easedSettle = easeInOutCubic(settleT)

        const lastBlow = FORGING_BLOWS[FORGING_BLOWS.length - 1]
        const restX = 786
        const restY = 680
        tipX = lastBlow.tip.x + (restX - lastBlow.tip.x) * easedSettle
        tipY = lastBlow.tip.y + (restY - lastBlow.tip.y) * easedSettle
        chiselDeg = lastBlow.chiselAngleDeg + (14 - lastBlow.chiselAngleDeg) * easedSettle
        chiselAlpha = 1

        const rad = (lastBlow.chiselAngleDeg * Math.PI) / 180
        const lastButtX = lastBlow.tip.x + buttDx * Math.cos(rad) - buttDy * Math.sin(rad)
        const lastButtY = lastBlow.tip.y + buttDx * Math.sin(rad) + buttDy * Math.cos(rad)
        const startPos = hammerPosAtAngle(lastButtX, lastButtY, REBOUND_DEG, 6)

        hammerFaceX = startPos.x + 340 * easedSettle
        hammerFaceY = startPos.y - 70 * easedSettle
        hammerDeg = REBOUND_DEG + 18 * easedSettle
        hammerAlpha = Math.max(0, 1 - easedSettle * 1.45)
      }

      const fadeOutAlpha =
        elapsed >= T_HOLD_END
          ? Math.max(0, 1 - (elapsed - T_HOLD_END) / (T_CYCLE_END - T_HOLD_END))
          : 1

      if (stoneWrapRef.current && elapsed >= T_HOLD_END) {
        stoneWrapRef.current.style.opacity = `${fadeOutAlpha.toFixed(3)}`
      }

      if (chiselEl) {
        chiselEl.style.opacity = `${(chiselAlpha * fadeOutAlpha).toFixed(3)}`
        chiselEl.style.left = `${(tipX / SCENE_W) * 100}%`
        chiselEl.style.top = `${(tipY / SCENE_H) * 100}%`
        chiselEl.style.transformOrigin = `${chiselAsset.tipPercentX}% ${chiselAsset.tipPercentY}%`
        chiselEl.style.transform = `translate3d(-${chiselAsset.tipPercentX}%, -${chiselAsset.tipPercentY}%, 0) rotate(${chiselDeg.toFixed(2)}deg)`
      }

      if (hammerEl) {
        hammerEl.style.opacity = `${hammerAlpha}`
        hammerEl.style.left = `${(hammerFaceX / SCENE_W) * 100}%`
        hammerEl.style.top = `${(hammerFaceY / SCENE_H) * 100}%`
        hammerEl.style.transformOrigin = `${hammerAsset.facePercentX}% ${hammerAsset.facePercentY}%`
        hammerEl.style.transform = `translate3d(-${hammerAsset.facePercentX}%, -${hammerAsset.facePercentY}%, 0) rotate(${hammerDeg.toFixed(2)}deg)`
      }

      // ── Update & Draw Real-Time Canvas Mineral Dust & Shard Physics ───────
      if (ctx) {
        ctx.clearRect(0, 0, SCENE_W, SCENE_H)
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]
          p.life += dt
          if (p.life >= p.maxLife) {
            particles.splice(i, 1)
            continue
          }

          const lr = p.life / p.maxLife
          if (p.kind === 'dust') {
            p.vx *= 0.92
            p.vy = p.vy * 0.94 + 105 * dt
            p.x += p.vx * dt
            p.y += p.vy * dt
            p.size += 9 * dt
            const a = p.alpha * (1 - lr * lr)

            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
            grad.addColorStop(0, `rgba(${p.shade}, ${a.toFixed(3)})`)
            grad.addColorStop(1, `rgba(${p.shade}, 0)`)
            ctx.fillStyle = grad
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fill()
          } else if (p.kind === 'spark') {
            p.vx *= 0.95
            p.vy += 320 * dt
            p.x += p.vx * dt
            p.y += p.vy * dt
            ctx.save()
            ctx.globalAlpha = p.alpha * (1 - lr)
            ctx.fillStyle = p.shade
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fill()
            ctx.restore()
          } else {
            // Solid rock shards & cobalt flecks with real gravity + studio floor bounce
            p.vy += 800 * dt
            p.x += p.vx * dt
            p.y += p.vy * dt
            p.rot += p.vRot * dt

            const floorLine = FLOOR_Y + ((i % 7) - 3) * 5
            if (p.y > floorLine) {
              p.y = floorLine
              if (p.bounces < 2 && Math.abs(p.vy) > 45) {
                p.vy = -p.vy * (0.28 + Math.random() * 0.14)
                p.vx *= 0.62
                p.vRot *= 0.55
                p.bounces++
              } else {
                p.vy = 0
                p.vx *= 0.85
                p.vRot *= 0.5
              }
            }

            const a = lr > 0.74 ? p.alpha * (1 - (lr - 0.74) / 0.26) : p.alpha
            ctx.save()
            ctx.globalAlpha = Math.max(0, a)
            ctx.translate(p.x, p.y)
            ctx.rotate(p.rot)
            ctx.fillStyle = p.shade

            if (p.sides && p.sides.length >= 3) {
              ctx.beginPath()
              const count = p.sides.length
              for (let v = 0; v < count; v++) {
                const rad = (v / count) * Math.PI * 2
                const r = p.size * p.sides[v]
                const px = Math.cos(rad) * r
                const py = Math.sin(rad) * r
                if (v === 0) ctx.moveTo(px, py)
                else ctx.lineTo(px, py)
              }
              ctx.closePath()
              ctx.fill()
            } else {
              ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
            }
            ctx.restore()
          }
        }
      }

      if (elapsed < T_CYCLE_END) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setPhase('entering')
        setRevealedCount(0)
        setChipsOpacity(0)
        setRunKey((k) => k + 1)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [chiselAsset, hammerAsset, prefersReducedMotion, inView, runKey])

  const updateTiltFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || phase !== 'complete') return
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
    setTilt({
      rx: -ny * 6,
      ry: nx * 8,
      tx: nx * 7,
      ty: ny * 5,
    })
  }

  const resetTilt = () => {
    setIsDragging(false)
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 })
  }

  return (
    <div className={['relative w-full max-w-[460px] sm:max-w-[560px] lg:max-w-[780px] xl:max-w-[840px] mx-auto select-none', className].join(' ')}>
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          setIsDragging(true)
          updateTiltFromPointer(e)
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' || isDragging) updateTiltFromPointer(e)
        }}
        onPointerUp={resetTilt}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        className="relative w-full aspect-[1200/896] overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <div
          className={[
            'relative w-full h-full',
            isDragging ? 'transition-transform duration-75 ease-out' : 'transition-transform duration-500 ease-forge',
            phase === 'complete' ? 'animate-hero-float' : '',
          ].join(' ')}
          style={{
            transform: `perspective(1000px) scale(1.1) translate3d(${tilt.tx.toFixed(2)}px, ${tilt.ty.toFixed(2)}px, 0) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          }}
        >
          {/* Base Raw Stone + Discretely Cleaved Carved Facets Wrapper */}
          <div
            ref={stoneWrapRef}
            className="relative w-full h-full will-change-transform"
            style={{ opacity: prefersReducedMotion ? 1 : 0 }}
          >
            {/* 1. Raw uncarved black obsidian monolith (enters frame first) */}
            <img
              src={rawStoneImg}
              alt="Raw obsidian monolith stone being forged with Fortex Forge emblem"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-contain forge-studio-cutout pointer-events-none"
            />

            {/* 2. SVG Discrete Facet Mask — each hammer blow cleaves open one geometric block */}
            <svg
              viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
                <mask id={maskId}>
                  <rect width={SCENE_W} height={SCENE_H} fill="black" />
                  <g filter={`url(#${blurId})`}>
                    {FORGING_BLOWS.slice(0, revealedCount).map((blow) =>
                      blow.revealShape.kind === 'rect' ? (
                        <rect
                          key={blow.id}
                          x={blow.revealShape.x}
                          y={blow.revealShape.y}
                          width={blow.revealShape.w}
                          height={blow.revealShape.h}
                          rx="10"
                          fill="white"
                        />
                      ) : (
                        <polygon
                          key={blow.id}
                          points={blow.revealShape.points}
                          fill="white"
                        />
                      )
                    )}
                  </g>
                </mask>
              </defs>

              <image
                href={carvedStoneImg}
                x="0"
                y="0"
                width={SCENE_W}
                height={SCENE_H}
                preserveAspectRatio="xMidYMid meet"
                mask={`url(#${maskId})`}
              />
            </svg>

            {/* Fallen chipped rock fragments settling on studio floor */}
            <img
              src={carvedStoneImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain forge-studio-cutout pointer-events-none transition-opacity duration-500"
              style={{
                opacity: chipsOpacity,
                clipPath: 'ellipse(22% 13% at 27% 85%)',
              }}
            />

            {/* Impact dust burst at chisel cutting bevel */}
            <div
              ref={flashStoneRef}
              aria-hidden="true"
              className="pointer-events-none absolute w-14 h-14 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(226,232,240,0.5)_45%,transparent_72%)] opacity-0 transition-transform duration-75"
            />
          </div>

          {/* 3. Real-Time Canvas Dust Plumes, Shards & Sparks */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          />

          {/* Kinetic flash where hammer face strikes wooden chisel butt */}
          <div
            ref={flashButtRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-35 w-10 h-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(203,213,225,0.45)_50%,transparent_75%)] opacity-0 transition-transform duration-75"
          />

          {/* 4. Sculptor's Steel & Walnut Chisel (plants at each facet, plunges on blow, rests) */}
          {chiselAsset && (
            <div
              ref={chiselElRef}
              aria-hidden="true"
              className="pointer-events-none absolute z-30 w-[46%] aspect-[1200/896] will-change-transform"
              style={{
                opacity: prefersReducedMotion ? 1 : 0,
                left: '86%',
                top: '20%',
                filter: 'drop-shadow(6px 14px 12px rgba(13, 17, 23, 0.36))',
              }}
            >
              <img
                src={chiselAsset.dataUrl}
                alt=""
                className="w-full h-full object-contain"
              />
            </div>
          )}

          {/* 5. Blacksmith's Forging Hammer (bigger head, partial handle emerging from side) */}
          {hammerAsset && (
            <div
              ref={hammerElRef}
              aria-hidden="true"
              className="pointer-events-none absolute z-40 w-[68%] aspect-[1200/896] will-change-transform"
              style={{
                opacity: 0,
                left: '95%',
                top: '12%',
                filter: 'drop-shadow(8px 16px 14px rgba(13, 17, 23, 0.34))',
              }}
            >
              <img
                src={hammerAsset.dataUrl}
                alt=""
                className="w-full h-full object-contain"
                style={{
                  WebkitMaskImage: 'linear-gradient(62.5deg, #000 0%, #000 48%, rgba(0,0,0,0.4) 55%, transparent 62%)',
                  maskImage: 'linear-gradient(62.5deg, #000 0%, #000 48%, rgba(0,0,0,0.4) 55%, transparent 62%)',
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
