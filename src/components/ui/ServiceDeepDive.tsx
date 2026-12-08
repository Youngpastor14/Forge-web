import SectionEyebrow from '@/components/ui/SectionEyebrow'
import MetricCard from '@/components/ui/MetricCard'
import MobileServiceStage from '@/components/ui/MobileServiceStage'
import Reveal from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { FOUNDER, GOOGLE_REVIEWS, PROOF_METRICS } from '@/data/brand'
import type { ServiceDiscipline } from '@/data/services'

export type { ServiceDiscipline }

interface ServiceDeepDiveProps {
  service: ServiceDiscipline
  reverse?: boolean
  tone?: 'white' | 'canvas' | 'mist'
}

const TONE_CLASS: Record<NonNullable<ServiceDeepDiveProps['tone']>, string> = {
  white: 'bg-white',
  canvas: 'bg-[#FAFBFD]',
  mist: 'bg-[#EDF2F8]',
}

export default function ServiceDeepDive({
  service,
  reverse = false,
  tone = 'white',
}: ServiceDeepDiveProps) {
  const featuredReview =
    GOOGLE_REVIEWS.find((r) => r.id === 'sanusi-taofeek') ?? GOOGLE_REVIEWS[0]

  return (
    <section
      id={service.anchor}
      aria-labelledby={service.headingId}
      className={[
        'relative py-20 lg:py-28 border-b border-forge-border overflow-hidden scroll-mt-20',
        TONE_CLASS[tone],
      ].join(' ')}
    >
      <div className="container-standard relative z-10 w-full">
        {/* Clean 12-Column Editorial Split: Narrative + Kinetic Studio Object */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12 lg:mb-16">
          {/* Narrative & Capabilities Column */}
          <div
            className={[
              'lg:col-span-6 space-y-6',
              reverse ? 'lg:order-2' : 'lg:order-1',
            ].join(' ')}
          >
            <Reveal>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                  {service.indexNum}
                </span>
                <span className="w-6 h-px bg-forge-border" aria-hidden="true" />
                <SectionEyebrow className="mb-0" tone="blue">
                  {service.eyebrow}
                </SectionEyebrow>
              </div>

              <h2
                id={service.headingId}
                className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.1] text-balance"
              >
                {service.headlinePrefix}
                <span className="text-forge-blue">{service.headlineAccent}</span>
              </h2>

              <p className="text-base sm:text-lg text-forge-secondary mt-4 leading-relaxed">
                {service.body}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div
                className={
                  service.pillarsColumns === 2
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2'
                    : 'divide-y divide-forge-border/85 border-y border-forge-border/85'
                }
              >
                {service.pillars.map((p) =>
                  service.pillarsColumns === 2 ? (
                    <div
                      key={p.label}
                      className="p-4 rounded-xl bg-white border border-[#DCE4EF] flex items-start gap-3 shadow-[0_8px_24px_-16px_rgba(13,17,23,0.08)]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0 mt-0.5">
                        <ForgeIcon name={p.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-forge-ink">
                          {p.label}
                        </h3>
                        <p className="text-xs text-forge-secondary leading-normal mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={p.label}
                      className="py-4 flex items-start gap-3.5 first:pt-4 last:pb-4"
                    >
                      <div className="w-8 h-8 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0 mt-0.5">
                        <ForgeIcon name={p.icon} className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm sm:text-base font-bold text-forge-ink">
                          {p.label}
                        </h3>
                        <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </Reveal>
          </div>

          {/* Interactive Kinetic Visual Stage */}
          <div
            className={[
              'lg:col-span-6',
              reverse ? 'lg:order-1' : 'lg:order-2',
            ].join(' ')}
          >
            <MobileServiceStage variant={service.stageVariant} />
          </div>
        </div>

        {/* Full-Width Authoritative Spec & Proof Anchor Bar */}
        <Reveal delay={120}>
          {service.showWebProof ? (
            <div className="bg-[#FAFBFD] rounded-2xl p-6 sm:p-8 border border-[#DCE4EF] shadow-[0_14px_34px_-18px_rgba(13,17,23,0.08)]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 pb-6 border-b border-forge-border">
                {PROOF_METRICS.map((m, idx) => (
                  <MetricCard
                    key={m.label}
                    variant="inline"
                    value={m.value}
                    label={m.label}
                    accent={idx === 0 || idx === 2}
                  />
                ))}
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs sm:text-sm italic text-forge-ink leading-relaxed">
                    “{featuredReview.quote}”
                  </p>
                  <p className="text-xs text-forge-muted font-semibold mt-1.5">
                    {featuredReview.author} · {featuredReview.role} · 5.0★ {featuredReview.source}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                  <div className="text-left sm:text-right">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-forge-muted block">
                      {service.timeline}
                    </span>
                    <span className="font-display text-base font-bold text-forge-ink tabular-nums">
                      From {service.price}
                    </span>
                  </div>
                  <ButtonLink to={`/services/${service.id}`} variant="inverse" size="md" className="shrink-0">
                    {service.ctaLabel} <span aria-hidden="true">→</span>
                  </ButtonLink>
                </div>
              </div>
            </div>
          ) : service.showCompleteSpecs ? (
            <div className="bg-[#0D1117] text-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-white/10 shadow-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:flex-1">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 block">
                    TIMELINE
                  </span>
                  <p className="font-display text-lg font-bold text-white mt-1.5">
                    {service.timeline}
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">End-to-end delivery</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5C8FFF] block">
                    COMPLETE SYSTEM
                  </span>
                  <p className="font-display text-lg font-bold text-white mt-1.5 tabular-nums">
                    From {service.price}
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">{service.deliverables}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 block">
                    ORIENTATION
                  </span>
                  <p className="font-display text-lg font-bold text-white mt-1.5">
                    Built for Growth
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">Attract, engage &amp; convert</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/55 block">
                    IDEAL FOR
                  </span>
                  <p className="font-display text-lg font-bold text-white mt-1.5">
                    Serious Founders
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">Ventures &amp; scale-ups</p>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-start sm:items-end w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/15 lg:pl-8">
                <ButtonLink to={`/services/${service.id}`} variant="primary" size="md" className="w-full sm:w-auto justify-center">
                  {service.ctaLabel} <span aria-hidden="true">→</span>
                </ButtonLink>
                <span className="text-xs text-white/60 mt-2">
                  One cohesive team from strategy to launch.
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DCE4EF] shadow-[0_14px_34px_-18px_rgba(13,17,23,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                      TIMELINE
                    </span>
                    <p className="font-display text-lg font-bold text-forge-ink mt-1">
                      {service.timeline}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                      INVESTMENT
                    </span>
                    <p className="font-display text-lg font-bold text-forge-ink mt-1 tabular-nums">
                      From {service.price}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                      DELIVERABLES
                    </span>
                    <p className="text-xs text-forge-secondary mt-1 leading-relaxed">
                      {service.deliverables}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t lg:border-t-0 lg:border-l border-forge-border pt-6 lg:pt-0 lg:pl-8">
                  <div className="flex items-center gap-4">
                    <img
                      src={FOUNDER.portraitSrc}
                      alt={FOUNDER.portraitAlt}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-forge-blue/20 shrink-0"
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <p className="text-xs sm:text-sm italic text-forge-ink max-w-sm leading-relaxed">
                        “{service.founderQuote}”
                      </p>
                      <p className="text-[11px] text-forge-muted font-medium mt-1">
                        {FOUNDER.name} · {FOUNDER.role}, {FOUNDER.studio}
                      </p>
                    </div>
                  </div>
                  <ButtonLink to={`/services/${service.id}`} variant="inverse" size="sm" className="shrink-0">
                    {service.ctaLabel} <span aria-hidden="true">→</span>
                  </ButtonLink>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
