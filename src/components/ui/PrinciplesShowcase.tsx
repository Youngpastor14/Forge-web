import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '@/components/ui/Reveal'

export interface PrincipleItem {
  num: string
  tag: string
  title: string
  body: string
  cta: string
  img: string
  alt: string
}

const PRINCIPLES: PrincipleItem[] = [
  {
    num: '01',
    tag: 'FOUNDATION',
    title: 'Strategy First',
    body: 'We start with clarity. Every design, message and decision is rooted in strategy.',
    cta: 'Think Deeper',
    img: '/assets/about/principles/clarity.webp',
    alt: 'Dark carved stone frame revealing an illuminated blue crystal core representing Strategy First',
  },
  {
    num: '02',
    tag: 'POSITIONING',
    title: 'Radical Clarity',
    body: 'We simplify complexity. Clear positioning, clear visuals, clear outcomes.',
    cta: 'Remove The Noise',
    img: '/assets/about/principles/evidence.webp',
    alt: 'Sliced volcanic stone cube revealing a crisp white marble wedge along a luminous blue seam representing Radical Clarity',
  },
  {
    num: '03',
    tag: 'STRUCTURE',
    title: 'Systems Thinking',
    body: 'We build connected solutions, not isolated deliverables. Everything works together.',
    cta: 'Build For Scale',
    img: '/assets/about/principles/system.webp',
    alt: 'Four modular dark stone blocks linked by glowing optical glass bridges representing Systems Thinking',
  },
  {
    num: '04',
    tag: 'EXCELLENCE',
    title: 'Craft Standards',
    body: "We care about the details. Great work isn't luck, it's a rigorous daily standard.",
    cta: 'Raise The Bar',
    img: '/assets/about/principles/authority.webp',
    alt: 'Two precision-aligned volcanic basalt monolith slabs separated by an electric blue horizon seam representing Craft Standards',
  },
  {
    num: '05',
    tag: 'COMMERCIAL',
    title: 'Built for Reality',
    body: 'We create practical solutions that work in the real market, not just on screens.',
    cta: 'Real Ideas. Real Impact.',
    img: '/assets/about/principles/outcomes.webp',
    alt: 'Paired monolithic stone volumes connected through a radiant blue glass prism core representing Built for Reality',
  },
  {
    num: '06',
    tag: 'ALIGNMENT',
    title: 'Honest Partnership',
    body: 'We work with you, not just for you. Your business goals become our goals.',
    cta: 'Grow Together',
    img: '/assets/about/principles/longevity.webp',
    alt: 'Balanced dark stone blocks anchored alongside a tall transparent glass plane representing Honest Partnership',
  },
]

interface PrincipleCardProps {
  item: PrincipleItem
  index: number
  isSelected: boolean
  isHovered: boolean
  onSelect: (idx: number) => void
  onHover: (idx: number | null) => void
}

function PrincipleCard({
  item,
  index,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: PrincipleCardProps) {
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
    <Reveal delay={(index % 3) * 70} className="flex">
      <article
        onClick={() => onSelect(index)}
        onMouseEnter={() => onHover(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative flex flex-col w-full rounded-2xl overflow-hidden border bg-white cursor-pointer transition-all duration-300 ease-out will-change-transform ${
          highlighted
            ? 'border-forge-blue/45 shadow-[0_22px_48px_-16px_rgba(21,87,255,0.14)]'
            : 'border-[#DDE5F0] shadow-[0_10px_28px_-16px_rgba(13,17,23,0.07)]'
        }`}
        style={{
          transform: tilt.pointerInside
            ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : isSelected
              ? 'perspective(1100px) translateY(-2px)'
              : 'perspective(1100px) translateY(0px)',
        }}
      >
        {/* Pure-white seamless studio chamber matching the 1:1 white sculpture ground */}
        <div className="relative w-full aspect-[4/3] bg-white flex items-center justify-center p-6 sm:p-8 overflow-hidden select-none">
          <img
            src={item.img}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className={`max-h-full max-w-full object-contain mix-blend-multiply pointer-events-none select-none transition-transform duration-500 ease-out will-change-transform ${
              highlighted ? 'scale-[1.07]' : 'scale-[1.01]'
            }`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(to top, rgba(21,87,255,0.05) 0%, transparent 100%)',
              opacity: highlighted ? 1 : 0,
            }}
          />
        </div>

        {/* Clean editorial detail pane inside the same unified container */}
        <div className="relative z-10 border-t border-[#E6ECF4] bg-white p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <span
                className={`font-display text-2xl sm:text-[28px] font-extrabold leading-none tracking-tight tabular-nums transition-colors duration-300 ${
                  highlighted ? 'text-forge-blue' : 'text-forge-ink/25'
                }`}
              >
                {item.num}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted">
                {item.tag}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-forge-ink tracking-tight mb-2">
              {item.title}
            </h3>

            <p className="text-sm text-forge-secondary leading-relaxed mb-5">
              {item.body}
            </p>
          </div>

          <Link
            to="/contact"
            onClick={(e) => e.stopPropagation()}
            className="font-mono text-[11px] uppercase tracking-wider text-forge-blue font-semibold inline-flex items-center gap-1.5 group-hover:underline w-fit pt-3 border-t border-forge-border/75"
          >
            <span>{item.cta}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>
    </Reveal>
  )
}

export default function PrinciplesShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7">
        {PRINCIPLES.map((item, idx) => (
          <PrincipleCard
            key={item.num}
            item={item}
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
