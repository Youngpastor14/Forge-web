import { useState, type MouseEvent } from 'react'
import Reveal from '@/components/ui/Reveal'
import discoverImg from '@/assets/images/process_discover_1796464062559.jpg'
import designImg from '@/assets/images/process_design_1796464063236.jpg'
import buildImg from '@/assets/images/process_build_1796464064303.jpg'
import launchCleanImg from '@/assets/images/process_launch_clean_1796464064998.jpg'

export interface ProcessStageItem {
  num: string
  week: string
  title: string
  caption: string
  body: string
  deliverables: string[]
  imgSrc: string
  imgAlt: string
  hasBrandCarving?: boolean
}

const PROCESS_STAGES: ProcessStageItem[] = [
  {
    num: '01',
    week: 'WEEK 1 – 2',
    title: 'Discover',
    caption: 'FIND WHAT MAKES YOU DIFFERENT',
    body: 'We dig deep into your business, market, and goals to uncover your unique advantage.',
    deliverables: ['Strategy session', 'Market research', 'Brand positioning'],
    imgSrc: discoverImg,
    imgAlt:
      'Raw uncarved obsidian stone block glowing softly at its fracture base representing strategic discovery',
  },
  {
    num: '02',
    week: 'WEEK 3 – 4',
    title: 'Design',
    caption: 'BRING YOUR BRAND TO LIFE',
    body: 'We design a strategic visual identity and content system that clearly expresses your value.',
    deliverables: ['Visual identity design', 'Brand assets', 'Content direction'],
    imgSrc: designImg,
    imgAlt:
      'Obsidian monolith cleaved and fused with a luminous cobalt-blue crystal prism representing visual design',
  },
  {
    num: '03',
    week: 'WEEK 5 – 6',
    title: 'Build',
    caption: 'CREATE A HIGH-PERFORMING PRESENCE',
    body: 'We build a modern, conversion-focused website and digital touchpoints that turn attention into opportunities.',
    deliverables: ['Website design & development', 'Integration & testing', 'Launch preparation'],
    imgSrc: buildImg,
    imgAlt:
      'Interlocking basalt stone and brushed steel architectural modules joined by glowing blue seams representing digital engineering',
  },
  {
    num: '04',
    week: 'WEEK 7 – 8',
    title: 'Launch',
    caption: 'GO TO MARKET WITH CONFIDENCE',
    body: 'We help you launch, refine and position your brand for long-term growth with ongoing support when needed.',
    deliverables: ['Go-live support', 'Performance review', 'Growth recommendations'],
    imgSrc: launchCleanImg,
    imgAlt:
      'Finished black basalt monolith cube deeply engraved with the official Fortex Forge emblem ready for market launch',
    hasBrandCarving: true,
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

function ForgedLaunchEmblem({ highlighted }: { highlighted: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left: '37.8%',
        top: '35.2%',
        width: '16.4%',
        height: '27.8%',
        transform: 'perspective(520px) rotateY(-18deg) rotateX(1deg)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Subtle cobalt-blue glow aura behind the chiseled pocket on active/hover */}
      <svg
        viewBox="814 411 231 283"
        className="absolute inset-0 w-full h-full transition-opacity duration-300"
        style={{
          filter: 'blur(5px)',
          opacity: highlighted ? 0.48 : 0.18,
        }}
        fill="none"
      >
        {BRAND_MARK_PATHS.map((d, idx) => (
          <path key={`launch-glow-${idx}`} d={d} fill="#1557FF" />
        ))}
      </svg>

      {/* Chiselled silver-quartz stone pocket engraved into the dark volcanic basalt */}
      <svg
        viewBox="814 411 231 283"
        className="relative w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="obsidianChiselPocket" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="58%" stopColor="#DCE3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#B8C4D8" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        {/* Deep obsidian inner overhang shadow (top-left inner wall) */}
        <g transform="translate(-3.6, -3.2)" opacity="0.72">
          {BRAND_MARK_PATHS.map((d, idx) => (
            <path key={`launch-wall-${idx}`} d={d} fill="#05080F" />
          ))}
        </g>

        {/* Crisp white-quartz carved surface */}
        <g>
          {BRAND_MARK_PATHS.map((d, idx) => (
            <path
              key={`launch-core-${idx}`}
              d={d}
              fill="url(#obsidianChiselPocket)"
              stroke="#E2E8F0"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

interface ProcessCardProps {
  stage: ProcessStageItem
  index: number
  isSelected: boolean
  isHovered: boolean
  onSelect: (idx: number) => void
  onHover: (idx: number | null) => void
}

function ProcessCard({
  stage,
  index,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: ProcessCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pointerInside: false })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: -ny * 4,
      ry: nx * 5,
      pointerInside: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, pointerInside: false })
    onHover(null)
  }

  const highlighted = isSelected || isHovered || tilt.pointerInside

  return (
    <Reveal delay={index * 80} className="flex">
      <article
        onClick={() => onSelect(index)}
        onMouseEnter={() => onHover(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative flex flex-col w-full rounded-2xl overflow-hidden border bg-white cursor-pointer transition-all duration-300 ease-out will-change-transform ${
          highlighted
            ? 'border-forge-blue/50 shadow-[0_22px_48px_-16px_rgba(21,87,255,0.16)]'
            : 'border-[#DCE4EF] shadow-[0_10px_28px_-16px_rgba(13,17,23,0.08)]'
        }`}
        style={{
          transform: tilt.pointerInside
            ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : isSelected
              ? 'perspective(1100px) translateY(-3px)'
              : 'perspective(1100px) translateY(0px)',
        }}
      >
        {/* Full-bleed edge-to-edge sculpture viewport covering 100% of allotted top space */}
        <div className="relative w-full aspect-[1200/896] overflow-hidden bg-[#F4F8FB] select-none">
          <div
            className={`relative w-full h-full transition-transform duration-500 ease-out will-change-transform ${
              highlighted ? 'scale-[1.06]' : 'scale-[1.01]'
            }`}
          >
            <img
              src={stage.imgSrc}
              alt={stage.imgAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover pointer-events-none select-none brightness-[1.01] contrast-[1.02]"
            />

            {stage.hasBrandCarving && (
              <ForgedLaunchEmblem highlighted={highlighted} />
            )}
          </div>

          {/* Whisper-soft bottom cobalt sheen on active/hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(to top, rgba(21,87,255,0.08) 0%, transparent 100%)',
              opacity: highlighted ? 1 : 0,
            }}
          />
        </div>

        {/* Synchronized step details inside the same card container */}
        <div className="relative z-10 border-t border-[#E3E9F2] bg-white p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2.5">
              <span
                className={`font-display text-3xl sm:text-[34px] font-extrabold leading-none tracking-tight tabular-nums transition-colors duration-300 ${
                  highlighted ? 'text-forge-blue' : 'text-forge-ink/25'
                }`}
              >
                {stage.num}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-forge-muted whitespace-nowrap">
                {stage.week}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-forge-ink tracking-tight mb-1">
              {stage.title}
            </h3>

            <p className="text-[10px] font-bold uppercase tracking-widest text-forge-muted mb-3">
              {stage.caption}
            </p>

            <p className="text-xs sm:text-[13px] text-forge-secondary leading-relaxed">
              {stage.body}
            </p>
          </div>

          <ul className="space-y-1.5 text-xs text-forge-ink/90 font-medium pt-4 mt-5 border-t border-forge-border/75">
            {stage.deliverables.map((d) => (
              <li key={d} className="flex items-center gap-2">
                <span className="text-forge-blue text-xs font-bold shrink-0" aria-hidden="true">
                  →
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  )
}

export default function ProcessShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const activeStage = hoveredIndex !== null ? hoveredIndex : selectedIndex
  const railScale = (activeStage + 1) / PROCESS_STAGES.length

  return (
    <div className="relative max-w-[1360px] mx-auto my-4 lg:my-8">
      {/* Interactive Phase Progress Track linking 01 -> 02 -> 03 -> 04 (tablet/desktop) */}
      <div className="hidden md:block mb-7 px-2">
        <div
          className="relative grid grid-cols-4 gap-5 xl:gap-6 items-center"
          role="tablist"
          aria-label="Process phases"
        >
          {/* Baseline hairline track behind nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[15px] inset-x-[12%] h-[2px] bg-[#DCE4EF] rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-forge-blue origin-left transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${railScale})` }}
            />
          </div>

          {PROCESS_STAGES.map((stage, idx) => {
            const reached = idx <= activeStage
            const current = idx === activeStage
            return (
              <button
                key={stage.num}
                type="button"
                role="tab"
                aria-selected={selectedIndex === idx}
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative z-10 flex flex-col items-center text-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue rounded-lg py-1 min-h-[44px]"
              >
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 bg-white ${
                    current
                      ? 'border-forge-blue scale-110 shadow-[0_0_0_4px_rgba(21,87,255,0.14)]'
                      : reached
                        ? 'border-forge-blue'
                        : 'border-[#CBD5E1] group-hover:border-forge-blue/60'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      reached ? 'bg-forge-blue' : 'bg-[#CBD5E1]'
                    }`}
                  />
                </span>
                <span
                  className={`mt-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                    current
                      ? 'text-forge-ink'
                      : reached
                        ? 'text-forge-secondary'
                        : 'text-forge-muted group-hover:text-forge-ink'
                  }`}
                >
                  {stage.num} · {stage.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Unified 4-Stage Process Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 xl:gap-6">
        {PROCESS_STAGES.map((stage, idx) => (
          <ProcessCard
            key={stage.num}
            stage={stage}
            index={idx}
            isSelected={selectedIndex === idx}
            isHovered={hoveredIndex === idx}
            onSelect={setSelectedIndex}
            onHover={setHoveredIndex}
          />
        ))}
      </div>
    </div>
  )
}
