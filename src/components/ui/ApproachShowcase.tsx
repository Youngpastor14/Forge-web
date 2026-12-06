import { useState, type MouseEvent } from 'react'
import Reveal from '@/components/ui/Reveal'
import positioningImg from '@/assets/images/approach_positioning_1796422963552.jpg'
import identityCleanImg from '@/assets/images/approach_identity_clean_1796423818338.jpg'
import websiteImg from '@/assets/images/approach_website_1796422964377.jpg'

interface ApproachItem {
  num: string
  title: string
  subtitle: string
  body: string
  imgSrc: string
  imgAlt: string
  imgToneClass: string
  hasBrandEtching?: boolean
}

const APPROACH_ITEMS: ApproachItem[] = [
  {
    num: '01',
    title: 'Positioning',
    subtitle: 'FIND YOUR EDGE',
    body: 'We help you get clear on what you do, who you serve and what makes you different — so you stop competing on price.',
    imgSrc: positioningImg,
    imgAlt:
      'Fractured black obsidian rock transforming into a glowing blue geometric wireframe cube representing strategic positioning',
    imgToneClass: 'brightness-[1.02] contrast-[1.02]',
  },
  {
    num: '02',
    title: 'Identity',
    subtitle: 'EXPRESS YOUR VALUE',
    body: 'We design visual identities and content systems that communicate your value instantly and make you memorable.',
    imgSrc: identityCleanImg,
    imgAlt:
      'Stacked travertine concrete and frosted glass monolith engraved with the official Fortex Forge brand emblem',
    imgToneClass: 'brightness-[1.02] contrast-[1.02]',
    hasBrandEtching: true,
  },
  {
    num: '03',
    title: 'Website',
    subtitle: 'TURN ATTENTION INTO OPPORTUNITY',
    body: 'We build high-converting websites that turn your brand, message and offers into real business results.',
    imgSrc: websiteImg,
    imgAlt:
      'Dark obsidian and electric-blue frosted glass display showcasing a high-converting editorial website',
    imgToneClass: 'brightness-[1.06] contrast-[1.02]',
  },
]

// Exact official Fortex Forge emblem paths from BrandLogo.tsx (viewBox="814 411 231 283")
const BRAND_MARK_PATHS = [
  'M814.12,479V413.86A2.9,2.9,0,0,1,817,411h35.81a2.92,2.92,0,0,1,2.92,2.85c.16,10.05-.08,20.11.09,30,.26.28.33.36.41.43s.15.16.24.19a5.33,5.33,0,0,0,.93.16h144a8.78,8.78,0,0,0,1.29-.29c.3-3.56.08-7.22.13-10.86s0-7.39,0-11.08V414a2.89,2.89,0,0,1,2.73-2.89c7.75-.45,29.2-.57,37.47-.21a2.89,2.89,0,0,1,2.77,2.9V479a2.91,2.91,0,0,1-2.84,2.91c-24.64.5-201.23.61-226,.08A2.9,2.9,0,0,1,814.12,479Z',
  'M910.49,693.32c-1.53.08-2.55.17-3.55.17-17.61,0-35.22,0-52.83.07a5.19,5.19,0,0,1-5.22-3c-9.15-16.38-18.41-32.7-27.64-49-.63-1.1-1.28-2.18-2.08-3.55,2.25-3,4.51-6,6.84-8.93l31.65-40.27q13-16.53,26-33.07a5.14,5.14,0,0,1,4.51-2.24q58.53.07,117.07,0c.81,0,1.64.11,2.74.19a13.39,13.39,0,0,1-.84,1.82c-7.66,11.24-15.4,22.42-22.93,33.73a5.65,5.65,0,0,1-5.41,2.77c-22.78,0-45.55.06-68.33,0a6.44,6.44,0,0,0-6.18,3.21q-13,19.62-26.41,39c-1.68,2.43-1.52,4.06,0,6.42C888,656.76,898,673,908.06,689.2,908.84,690.44,909.54,691.69,910.49,693.32Z',
  'M935.91,691.54c36.31-53.31,72.26-106.07,108.2-158.85a1.1,1.1,0,0,1,2,.61q.06,79.34,0,158.86a1.1,1.1,0,0,1-1.1,1.1H936.83A1.1,1.1,0,0,1,935.91,691.54Z',
  'M853.3,565.48l-38.8-64.25h229.27c-1.19,1.88-2.21,3.55-3.3,5.15-6.16,9.07-12.39,18.08-18.48,27.19a5.44,5.44,0,0,1-5.14,2.75q-42.57-.06-85.12,0c-17.83,0-35.66.08-53.48,0a6.35,6.35,0,0,0-6,3.11c-5.71,8.23-11.69,16.26-17.57,24.36C854.4,564.26,854,564.64,853.3,565.48Z',
  'M897.15,639.43a2.08,2.08,0,0,1,.06-2.35c3.85-5.33,7.57-10.51,11.31-15.69,2.11-2.9,4.35-5.7,6.29-8.71a5.33,5.33,0,0,1,5.15-2.75c14,.11,28,.05,42.09.05h3.36a2.08,2.08,0,0,1,1.78,3.17c-7.36,11.8-34.55,52.26-42.75,63.59a2.09,2.09,0,0,1-3.45-.1C913,664.23,905.14,651.93,897.15,639.43Z',
]

function EtchedBrandEmblem({ highlighted }: { highlighted: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left: '50.2%',
        top: '38.0%',
        width: '15.2%',
        height: '28.5%',
        transform: 'perspective(460px) rotateY(21deg) rotateX(1.2deg)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Subtle cobalt-blue inner glass seam glow behind the engraved stone mark */}
      <svg
        viewBox="814 411 231 283"
        className="absolute inset-0 w-full h-full transition-opacity duration-300"
        style={{
          filter: highlighted ? 'blur(5px)' : 'blur(3.5px)',
          opacity: highlighted ? 0.58 : 0.38,
        }}
        fill="none"
      >
        {BRAND_MARK_PATHS.map((d, idx) => (
          <path key={`glow-${idx}`} d={d} fill="#1557FF" />
        ))}
      </svg>

      {/* Recessed stone carve & frosted glass specular groove */}
      <svg
        viewBox="814 411 231 283"
        className="relative w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="carvedStoneDepth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0E2E8A" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#1557FF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.78" />
          </linearGradient>
        </defs>

        {/* Top-left inner chisel pocket shadow for carved 3D depth */}
        <g transform="translate(-2.4, -2.4)" opacity="0.34">
          {BRAND_MARK_PATHS.map((d, idx) => (
            <path key={`shadow-${idx}`} d={d} fill="#0F172A" />
          ))}
        </g>

        {/* Bottom-right studio glass lip catchlight */}
        <g transform="translate(2.2, 2.2)" opacity="0.72">
          {BRAND_MARK_PATHS.map((d, idx) => (
            <path key={`highlight-${idx}`} d={d} fill="#FFFFFF" />
          ))}
        </g>

        {/* Crisp official Fortex Forge engraved channel */}
        <g>
          {BRAND_MARK_PATHS.map((d, idx) => (
            <path
              key={`core-${idx}`}
              d={d}
              fill="url(#carvedStoneDepth)"
              stroke="#1557FF"
              strokeWidth="2.4"
              strokeOpacity="0.85"
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

interface ApproachCardProps {
  item: ApproachItem
  index: number
  isActive: boolean
  onActivate: (idx: number | null) => void
}

function ApproachCard({ item, index, isActive, onActivate }: ApproachCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: -ny * 4,
      ry: nx * 5,
      hovered: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false })
    onActivate(null)
  }

  const highlighted = isActive || tilt.hovered

  return (
    <Reveal delay={index * 90} className="flex">
      <article
        onMouseEnter={() => onActivate(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative flex flex-col w-full rounded-2xl overflow-hidden border bg-white transition-all duration-300 ease-out will-change-transform ${
          highlighted
            ? 'border-forge-blue/45 shadow-[0_20px_44px_-16px_rgba(21,87,255,0.18)]'
            : 'border-[#CFD9E7] shadow-[0_12px_30px_-16px_rgba(13,17,23,0.10)]'
        }`}
        style={{
          transform: tilt.hovered
            ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
      >
        {/* Full-bleed edge-to-edge sculpture viewport covering 100% of allotted top space with zero cuts */}
        <div className="relative w-full aspect-[1200/896] overflow-hidden bg-[#DFE8F1] select-none">
          <div
            className={`relative w-full h-full transition-transform duration-500 ease-out will-change-transform ${
              highlighted ? 'scale-[1.06]' : 'scale-[1.01]'
            }`}
          >
            <img
              src={item.imgSrc}
              alt={item.imgAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover pointer-events-none select-none ${item.imgToneClass}`}
            />

            {item.hasBrandEtching && (
              <EtchedBrandEmblem highlighted={highlighted} />
            )}
          </div>

          {/* Subtle cobalt-blue bottom ambient glow on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(to top, rgba(21,87,255,0.08) 0%, transparent 100%)',
              opacity: highlighted ? 1 : 0,
            }}
          />
        </div>

        {/* Synchronized discipline copy inside the same unified box */}
        <div className="relative z-10 border-t border-[#D7E0EC] bg-white p-6 sm:p-7 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span
              className={`text-xs font-bold uppercase tracking-widest font-mono tabular-nums transition-colors duration-300 ${
                highlighted ? 'text-forge-blue' : 'text-forge-subtle'
              }`}
            >
              {item.num}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-[26px] font-bold text-forge-ink tracking-tight mb-1.5">
            {item.title}
          </h3>

          <p className="text-[11px] font-bold tracking-widest uppercase text-forge-muted mb-3">
            {item.subtitle}
          </p>

          <p className="text-sm text-forge-secondary leading-relaxed">
            {item.body}
          </p>
        </div>
      </article>
    </Reveal>
  )
}

export default function ApproachShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <div className="relative max-w-6xl mx-auto mt-2 mb-12">
      {/* Subtle cobalt-blue laser seam linking box 01 -> 02 -> 03 across desktop gaps */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-[128px] lg:top-[142px] inset-x-[16%] h-[2px] z-0"
      >
        <div className="w-full h-full bg-gradient-to-r from-forge-blue/15 via-forge-blue/45 to-forge-blue/25" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(21,87,255,0.75) 50%, transparent 100%)',
            filter: 'blur(3px)',
            opacity: activeIndex !== null ? 0.95 : 0.65,
            transition: 'opacity 300ms ease',
          }}
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {APPROACH_ITEMS.map((item, idx) => (
          <ApproachCard
            key={item.num}
            item={item}
            index={idx}
            isActive={activeIndex === idx}
            onActivate={setActiveIndex}
          />
        ))}
      </div>
    </div>
  )
}
