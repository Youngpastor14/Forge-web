import { useState } from 'react'
import type { FAQ } from '@/types/content'

interface FAQItemProps {
  faq: FAQ
  index?: number
  numbered?: boolean
  variant?: 'bordered' | 'cards'
  isOpen: boolean
  onToggle: () => void
}

export function FAQItem({
  faq,
  index = 0,
  numbered = false,
  variant = 'bordered',
  isOpen,
  onToggle,
}: FAQItemProps) {
  const num = String(index + 1).padStart(2, '0')
  const isCard = variant === 'cards'

  return (
    <div
      className={
        isCard
          ? 'bg-white/95 backdrop-blur-sm rounded-lg border border-forge-border shadow-card overflow-hidden transition-shadow duration-standard hover:shadow-card-hover'
          : 'border-b border-forge-border last:border-b-0'
      }
    >
      <button
        type="button"
        className={[
          'w-full flex items-center justify-between gap-4 text-left group transition-colors duration-fast',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue/40 focus-visible:ring-offset-2',
          isCard ? 'px-6 py-5 rounded-lg' : 'py-5 rounded-sm',
        ].join(' ')}
        onClick={onToggle}
        aria-expanded={isOpen}
        id={`faq-trigger-${faq.id}`}
        aria-controls={`faq-panel-${faq.id}`}
      >
        <div className="flex items-center gap-4 min-w-0">
          {numbered && (
            <span
              className={[
                'font-mono text-sm font-bold flex-shrink-0 tabular-nums transition-colors duration-fast',
                isOpen ? 'text-forge-blue' : 'text-forge-subtle',
              ].join(' ')}
              aria-hidden="true"
            >
              {num}
            </span>
          )}
          <span className="font-display font-semibold text-base sm:text-body-lg text-forge-ink group-hover:text-forge-blue transition-colors duration-fast text-balance leading-snug pr-2">
            {faq.question}
          </span>
        </div>

        <span
          className={[
            'flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-standard ease-forge',
            isOpen
              ? 'border-forge-blue bg-forge-blue-soft'
              : 'border-forge-border group-hover:border-forge-blue group-hover:bg-forge-blue-soft',
          ].join(' ')}
          aria-hidden="true"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            className={[
              'transition-transform duration-standard ease-forge',
              isOpen ? 'rotate-45 text-forge-blue' : 'text-forge-muted group-hover:text-forge-blue',
            ].join(' ')}
            fill="none"
          >
            <line x1="5" y1="1" x2="5" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="1" y1="5" x2="9" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {/* Smooth CSS Grid row transition (0fr -> 1fr) instead of instant display:none snap */}
      <div
        id={`faq-panel-${faq.id}`}
        role="region"
        aria-labelledby={`faq-trigger-${faq.id}`}
        aria-hidden={!isOpen}
        className={[
          'grid transition-[grid-template-rows,opacity] duration-standard ease-forge',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none',
        ].join(' ')}
      >
        <div className="overflow-hidden">
          <div className={isCard ? 'px-6 pb-5 pt-0 border-t border-forge-border/60' : 'pb-6 pr-10'}>
            <p
              className={[
                'text-body-sm sm:text-body-md text-forge-secondary leading-relaxed whitespace-pre-line',
                isCard ? 'pt-3.5' : '',
                isCard && numbered ? 'sm:pl-8' : '',
              ].join(' ')}
            >
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

interface FAQListProps {
  faqs: FAQ[]
  defaultOpenId?: string | null
  variant?: 'bordered' | 'cards'
  numbered?: boolean
  className?: string
}

export default function FAQList({
  faqs,
  defaultOpenId,
  variant = 'bordered',
  numbered = false,
  className = '',
}: FAQListProps) {
  const initial = defaultOpenId === undefined ? (faqs[0]?.id ?? null) : defaultOpenId
  const [openId, setOpenId] = useState<string | null>(initial)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div
      className={[
        variant === 'cards'
          ? 'space-y-3.5'
          : 'bg-forge-canvas rounded-lg border border-forge-border shadow-card px-6 md:px-8 divide-y divide-forge-border',
        className,
      ].join(' ')}
      role="list"
      aria-label="Frequently asked questions"
    >
      {faqs.map((faq, idx) => (
        <div role="listitem" key={faq.id}>
          <FAQItem
            faq={faq}
            index={idx}
            numbered={numbered}
            variant={variant}
            isOpen={openId === faq.id}
            onToggle={() => toggle(faq.id)}
          />
        </div>
      ))}
    </div>
  )
}
