import { useState, type MouseEvent } from 'react'
import Reveal from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import consequence3mImg from '@/assets/images/consequence_3m_1796464442402.jpg'
import consequence6mImg from '@/assets/images/consequence_6m_1796464444233.jpg'
import consequence12mImg from '@/assets/images/consequence_12m_1796464443575.jpg'
import consequenceFixImg from '@/assets/images/consequence_fix_1796464445272.jpg'

export interface ConsequenceStageItem {
  id: string
  tabLabel: string
  metricValue: string
  metricUnit: string
  title: string
  summary: string
  signals: string[]
  erosionLevel?: 1 | 2 | 3
  isResolution?: boolean
  imgSrc: string
  imgAlt: string
}

const CONSEQUENCE_STAGES: ConsequenceStageItem[] = [
  {
    id: '3m',
    tabLabel: '03 Months',
    metricValue: '03',
    metricUnit: 'MONTHS',
    title: 'Quiet Friction',
    summary:
      "Fewer inquiries and subtle price hesitation mean you lose deals to competitors you know you're better than.",
    signals: [
      'Fewer qualified inquiries',
      'More price objections',
      'Lost deals to more credible brands',
    ],
    erosionLevel: 1,
    imgSrc: consequence3mImg,
    imgAlt:
      'Dark basalt block beginning to form fine hairline fractures at its base after three months of brand drift',
  },
  {
    id: '6m',
    tabLabel: '06 Months',
    metricValue: '06',
    metricUnit: 'MONTHS',
    title: 'Compounding Drag',
    summary:
      'Slower growth and a weaker market position push customer acquisition costs higher into your margins.',
    signals: [
      'Slower revenue growth',
      'Weaker market positioning',
      'Higher customer acquisition cost',
    ],
    erosionLevel: 2,
    imgSrc: consequence6mImg,
    imgAlt:
      'Wider dark volcanic slab with deepening diagonal fractures and stone debris after six months',
  },
  {
    id: '12m',
    tabLabel: '12 Months',
    metricValue: '12',
    metricUnit: 'MONTHS',
    title: 'Structural Erosion',
    summary:
      "Missed opportunities and stalled momentum make raising capital harder until you're forced to rebrand anyway.",
    signals: [
      'Lost market opportunities',
      'Harder to raise funding or scale',
      'Forced rebrand at higher cost',
    ],
    erosionLevel: 3,
    imgSrc: consequence12mImg,
    imgAlt:
      'Monumental dark obsidian slab actively shattering along its flank with flying rock debris after twelve months',
  },
  {
    id: 'fix',
    tabLabel: 'Fix in 6 Weeks',
    metricValue: '06',
    metricUnit: 'WEEKS TO FIX',
    title: 'Or you could fix this in 6 weeks.',
    summary:
      'Get clarity, build credibility and start attracting the right clients, faster.',
    signals: [
      'Clear category positioning',
      'Credibility built for trust',
      'Attract right-fit clients faster',
    ],
    isResolution: true,
    imgSrc: consequenceFixImg,
    imgAlt:
      'Luminous crystal sapphire-edged optical glass monolith catching bright alpine sunlight representing six-week brand transformation',
  },
]

function ErosionMeter({ level }: { level: 1 | 2 | 3 }) {
  const labels = ['Early Drift', 'Compounding', 'Critical Loss']
  return (
    <div className="pt-4 mt-5 border-t border-forge-border/80">
      <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-forge-muted mb-2">
        <span>Impact Trajectory</span>
        <span className="text-forge-ink">{labels[level - 1]}</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1 rounded-full transition-colors duration-300 ${
              step <= level
                ? level === 3
                  ? 'bg-forge-ink'
                  : level === 2
                    ? 'bg-forge-secondary'
                    : 'bg-forge-muted'
                : 'bg-[#E2E8F0]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

interface ConsequenceCardProps {
  stage: ConsequenceStageItem
  index: number
  isSelected: boolean
  isHovered: boolean
  isDimmed: boolean
  onSelect: (idx: number) => void
  onHover: (idx: number | null) => void
}

function ConsequenceCard({
  stage,
  index,
  isSelected,
  isHovered,
  isDimmed,
  onSelect,
  onHover,
}: ConsequenceCardProps) {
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
  const isFix = Boolean(stage.isResolution)

  return (
    <Reveal delay={index * 75} className="flex">
      <article
        onClick={() => onSelect(index)}
        onMouseEnter={() => onHover(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative flex flex-col w-full rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 ease-out will-change-transform ${
          isFix
            ? highlighted
              ? 'border-forge-blue/70 bg-gradient-to-b from-white via-[#F9FBFF] to-[#EFF5FF] shadow-[0_26px_56px_-16px_rgba(21,87,255,0.26)]'
              : 'border-forge-blue/40 bg-gradient-to-b from-white via-[#FAFCFF] to-[#F3F7FF] shadow-[0_18px_42px_-16px_rgba(21,87,255,0.16)]'
            : highlighted
              ? 'border-forge-ink/30 bg-white shadow-[0_22px_46px_-16px_rgba(13,17,23,0.14)]'
              : 'border-[#D5E0EE] bg-white shadow-[0_10px_28px_-16px_rgba(13,17,23,0.08)]'
        }`}
        style={{
          opacity: isDimmed && !isFix ? 0.84 : 1,
          transform: tilt.pointerInside
            ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : highlighted
              ? 'perspective(1100px) translateY(-3px)'
              : 'perspective(1100px) translateY(0px)',
        }}
      >
        {/* Full-bleed edge-to-edge sculpture viewport covering 100% of allotted top frame */}
        <div
          className={`relative w-full aspect-[1200/896] overflow-hidden select-none ${
            isFix ? 'bg-[#D9EAFA]' : 'bg-[#DCE7F4]'
          }`}
        >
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
          </div>

          {/* Crisp optical blue sheen along bottom seam for 6-week crystal card */}
          {isFix && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
              style={{
                background:
                  'linear-gradient(to top, rgba(21,87,255,0.12) 0%, transparent 100%)',
              }}
            />
          )}
        </div>

        {/* Unified card body with razor-sharp editorial typography */}
        <div
          className={`relative z-10 border-t p-5 sm:p-6 flex-1 flex flex-col justify-between ${
            isFix ? 'border-forge-blue/20' : 'border-[#E2E8F2]'
          }`}
        >
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-display text-2xl sm:text-[36px] font-extrabold leading-none tracking-tight tabular-nums transition-colors duration-300 ${
                    isFix
                      ? 'text-forge-blue'
                      : highlighted
                        ? 'text-forge-ink'
                        : 'text-forge-ink/30'
                  }`}
                >
                  {stage.metricValue}
                </span>
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                    isFix ? 'text-forge-blue' : 'text-forge-muted'
                  }`}
                >
                  {stage.metricUnit}
                </span>
              </div>

              {isFix && (
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-blue">
                  THE FIX
                </span>
              )}
            </div>

            <h3 className="font-display text-xl sm:text-[22px] font-bold text-forge-ink tracking-tight leading-snug mb-2">
              {stage.title}
            </h3>

            <p className="text-xs sm:text-[13px] text-forge-secondary leading-relaxed mb-4">
              {stage.summary}
            </p>

            <ul className="space-y-1.5 text-xs font-medium">
              {stage.signals.map((signal) => (
                <li
                  key={signal}
                  className={`flex items-start gap-2 ${
                    isFix ? 'text-forge-ink' : 'text-forge-secondary'
                  }`}
                >
                  <span
                    className={`shrink-0 font-bold leading-4 ${
                      isFix ? 'text-forge-blue' : 'text-forge-muted'
                    }`}
                    aria-hidden="true"
                  >
                    {isFix ? '✓' : '—'}
                  </span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

          {stage.erosionLevel ? (
            <ErosionMeter level={stage.erosionLevel} />
          ) : (
            <div className="pt-5 mt-5 border-t border-forge-blue/15">
              <ButtonLink
                to="/contact"
                variant="primary"
                size="md"
                className="w-full justify-between"
              >
                <span>Let&apos;s Talk</span>
                <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function ConsequenceShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<number>(3)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const activeIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex
  const isFixFocused = activeIndex === 3

  return (
    <div className="relative max-w-[1360px] mx-auto">
      {/* Apple-style Segmented Horizon Switcher: Compare inaction erosion vs. 6-week resolution */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 sm:mb-9">
        <div
          role="tablist"
          aria-label="Consequence timeline horizon"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl bg-white/80 backdrop-blur-sm border border-[#D4DFED] p-1 shadow-[0_4px_16px_-8px_rgba(13,17,23,0.08)]"
        >
          {CONSEQUENCE_STAGES.map((stage, idx) => {
            const active = activeIndex === idx
            const isFix = Boolean(stage.isResolution)
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selectedIndex === idx}
                onClick={() => setSelectedIndex(idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue ${
                  active
                    ? isFix
                      ? 'bg-forge-blue text-white shadow-sm'
                      : 'bg-forge-ink text-white shadow-sm'
                    : isFix
                      ? 'text-forge-blue hover:bg-forge-blue/10'
                      : 'text-forge-secondary hover:text-forge-ink hover:bg-white/70'
                }`}
              >
                {stage.tabLabel}
              </button>
            )
          })}
        </div>

        {/* Live comparative status readout */}
        <p className="text-xs font-medium text-forge-secondary sm:text-right">
          {isFixFocused ? (
            <span>
              <strong className="text-forge-blue font-semibold">6-Week Reset:</strong>{' '}
              Replace compounding friction with market clarity.
            </span>
          ) : (
            <span>
              <strong className="text-forge-ink font-semibold">
                Cost of Delay ({CONSEQUENCE_STAGES[activeIndex].tabLabel}):
              </strong>{' '}
              Brand entropy widens the gap every quarter.
            </span>
          )}
        </p>
      </div>

      {/* Unified 4-Stage Escalation -> Crystal Resolution Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 xl:gap-6">
        {CONSEQUENCE_STAGES.map((stage, idx) => (
          <ConsequenceCard
            key={stage.id}
            stage={stage}
            index={idx}
            isSelected={selectedIndex === idx}
            isHovered={hoveredIndex === idx}
            isDimmed={hoveredIndex !== null && hoveredIndex !== idx}
            onSelect={setSelectedIndex}
            onHover={setHoveredIndex}
          />
        ))}
      </div>
    </div>
  )
}
