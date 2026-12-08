import { useState, type MouseEvent } from 'react'
import Reveal from '@/components/ui/Reveal'
import discoverImg from '@/assets/images/process_discover_clear_1796669670772.jpg'
import designImg from '@/assets/images/process_design_clear_1796669671897.jpg'
import buildImg from '@/assets/images/process_build_clear_1796669671870.jpg'
import launchImg from '@/assets/images/process_launch_clear_1796669673643.jpg'

export interface ProcessStageItem {
  num: string
  week: string
  title: string
  caption: string
  body: string
  deliverables: string[]
  imgSrc: string
  imgAlt: string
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
      'Open strategy workbook showing market quadrant matrix, audience flow diagrams, prism loupe, and colour-coded research cards',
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
      'Sunlit design studio flat-lay displaying vector logo construction grid, physical colour swatches, brand guidelines manual, and typography sheet',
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
      'Clean oak workspace with laptop showing live website architecture and tablet showing responsive mobile and desktop layouts',
  },
  {
    num: '04',
    week: 'WEEK 7 – 8',
    title: 'Launch',
    caption: 'GO TO MARKET WITH CONFIDENCE',
    body: 'We help you launch, refine and position your brand for long-term growth with ongoing support when needed.',
    deliverables: ['Go-live support', 'Performance review', 'Growth recommendations'],
    imgSrc: launchImg,
    imgAlt:
      'Live multi-device launch desk featuring desktop display, tablet, smartphone, and printed brand kit rollout materials',
  },
]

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
        {/* Full-bleed edge-to-edge process viewport */}
        <div className="relative w-full aspect-[1200/896] overflow-hidden bg-[#F4F7FA] select-none">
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
              className="w-full h-full object-cover object-center pointer-events-none select-none brightness-[1.01] contrast-[1.02]"
            />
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
                className={`font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-none tracking-tight tabular-nums transition-colors duration-300 ${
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
