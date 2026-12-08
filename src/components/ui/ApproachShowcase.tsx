import { useState, type MouseEvent } from 'react'
import Reveal from '@/components/ui/Reveal'
import positioningImg from '@/assets/images/approach_positioning_clear_1796669670245.jpg'
import valtoraIdentityImg from '@/assets/images/service_identity_valtora_card_1796562208987.jpg'
import websiteImg from '@/assets/images/approach_website_1796422964377.jpg'

interface ApproachItem {
  num: string
  title: string
  subtitle: string
  body: string
  imgSrc: string
  imgAlt: string
  imgToneClass: string
}

const APPROACH_ITEMS: ApproachItem[] = [
  {
    num: '01',
    title: 'Positioning',
    subtitle: 'FIND YOUR EDGE',
    body: 'We help you get clear on what you do, who you serve and what makes you different — so you stop competing on price.',
    imgSrc: positioningImg,
    imgAlt:
      'Cobalt frosted-glass king piece standing ahead of muted slate pieces on a Market Position strategy quadrant card',
    imgToneClass: 'brightness-[1.01] contrast-[1.02]',
  },
  {
    num: '02',
    title: 'Identity',
    subtitle: 'EXPRESS YOUR VALUE',
    body: 'We design visual identities and content systems that communicate your value instantly and make you memorable.',
    imgSrc: valtoraIdentityImg,
    imgAlt:
      'Tangible visual identity system showcase featuring brand guidelines book, typography specimens, stationery, and digital tablet mockups',
    imgToneClass: 'brightness-[1.01] contrast-[1.02]',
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
        {/* Full-bleed edge-to-edge discipline viewport */}
        <div className="relative w-full aspect-[1200/896] overflow-hidden bg-[#F4F7FA] select-none">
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
              className={`w-full h-full object-cover object-center pointer-events-none select-none ${item.imgToneClass}`}
            />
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
