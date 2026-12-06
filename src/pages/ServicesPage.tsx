import { Link } from 'react-router-dom'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import FAQList from '@/components/ui/FAQList'
import ClientRosterStrip from '@/components/ui/ClientRosterStrip'
import Reveal from '@/components/ui/Reveal'
import MobileServiceStage from '@/components/ui/MobileServiceStage'
import FinalCtaShowcase from '@/components/ui/FinalCtaShowcase'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'
import { SERVICE_DISCIPLINES } from '@/data/services'
import { servicesFaqs } from '@/data/faqs'

// ─── ServicesPage ──────────────────────────────────────────────────────────────
// Unified Apple-grade editorial architecture matching HomePage & AboutPage:
//   1. Hero              — Sunlit office setup + high-contrast left-to-right ticker
//   2. The Real Problem  — Paired comparison showcase card + interactive pipeline
//   3. Services Overview — Linked overview cards (opening /services/:slug) + triage bar
//   4. FAQ               — 12-col split with bordered interactive disclosures
//   5. Closing CTA       — Blended obsidian FinalCtaShowcase monument + ClientRosterStrip
// ─────────────────────────────────────────────────────────────────────────────

const HERO_TICKER_ITEMS = [
  'BRANDS',
  'WEBSITES',
  'GROWTH',
  'FORGING ABSOLUTE CLARITY',
] as const

const SYSTEM_STAGES: {
  num: string
  to: string
  icon: IconName
  label: string
  desc: string
}[] = [
  {
    num: '01',
    to: '/services/strategy',
    icon: 'compass',
    label: 'Position',
    desc: 'Get clear on what you do, who you serve and why it matters.',
  },
  {
    num: '02',
    to: '/services/identity',
    icon: 'layers',
    label: 'Design',
    desc: 'Turn strategy into a distinctive and consistent visual identity.',
  },
  {
    num: '03',
    to: '/services/web',
    icon: 'monitor',
    label: 'Build',
    desc: 'Bring your brand to life online with a high-converting website.',
  },
  {
    num: '04',
    to: '/services/complete',
    icon: 'rocket',
    label: 'Launch',
    desc: 'Go to market with confidence and ongoing support.',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — SUNLIT STUDIO OFFICE SETUP (MOBILE + DESKTOP)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[660px] sm:min-h-[760px] lg:min-h-[88vh] pt-10 sm:pt-14 lg:pt-24 flex flex-col justify-between border-b border-forge-border overflow-hidden bg-white"
        id="hero"
        aria-labelledby="services-hero-heading"
      >
        {/* Full-Bleed Sunlit Studio Office Background (Desktop + Mobile) */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/services/01-hero.webp"
            mobileSrc="/assets/services/01-hero-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-bottom lg:object-center opacity-100"
            fetchPriority="high"
            loading="eager"
          />
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.74) 34%, rgba(255,255,255,0.14) 58%, transparent 80%)',
            }}
          />
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 52% at 50% 34%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.52) 60%, rgba(255,255,255,0.12) 100%)',
            }}
          />
        </div>

        <div className="container-standard relative z-10 w-full flex-1 flex flex-col justify-start lg:justify-center items-center text-center pb-64 sm:pb-72 md:pb-80 lg:pb-28">
          <div className="max-w-2xl w-full flex flex-col items-center">
            <div className="hero-enter-1">
              <SectionEyebrow center>OUR SERVICES</SectionEyebrow>
            </div>

            <h1
              id="services-hero-heading"
              className="hero-enter-2 font-display text-[2.2rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.07] mb-4 sm:mb-6 text-balance"
            >
              From clarity to clients.{' '}
              <br className="hidden sm:inline" />
              <span className="text-forge-blue">That&apos;s the work.</span>
            </h1>

            <p className="hero-enter-3 text-sm sm:text-lg text-forge-secondary max-w-xl mb-6 sm:mb-8 leading-relaxed">
              Strategy, design and technology to help you build a brand that stands out, commands trust and drives measurable growth.
            </p>

            <div className="hero-enter-4 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              <ButtonAnchor href="#services-overview" variant="primary" size="lg">
                Explore Our Services <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonLink
                to="/contact"
                variant="ghost"
                size="lg"
                className="bg-white/90 backdrop-blur-sm"
              >
                Talk to Us <span aria-hidden="true" className="text-xs font-mono">↗</span>
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* High-Contrast Bottom Left-to-Right Marquee Ribbon */}
        <div className="relative z-10 w-full border-t border-white/10 bg-[#0D1117] text-white py-3.5">
          <div className="container-standard">
            <div
              className="group relative w-full overflow-hidden forge-marquee-mask"
              role="region"
              aria-label="Brands, Websites, Growth — Forging Absolute Clarity"
            >
              <div className="forge-marquee-track flex flex-nowrap w-max items-center animate-marquee-ltr group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                {['a', 'b'].map((seq) => (
                  <div
                    key={seq}
                    aria-hidden={seq === 'b' ? 'true' : undefined}
                    className="flex items-center shrink-0"
                  >
                    {[0, 1, 2].map((rep) => (
                      <div key={`${seq}-${rep}`} className="flex items-center shrink-0">
                        {HERO_TICKER_ITEMS.map((item) => (
                          <span
                            key={`${seq}-${rep}-${item}`}
                            className="inline-flex items-center shrink-0"
                          >
                            <span className="whitespace-nowrap font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-white px-4 sm:px-6">
                              {item}
                            </span>
                            <span className="text-[#5C8FFF] text-xs select-none" aria-hidden="true">
                              ·
                            </span>
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="forge-marquee-static hidden flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-white">
                {HERO_TICKER_ITEMS.map((item) => (
                  <span key={`static-${item}`} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. THE REAL PROBLEM — Strategic Positioning & Interactive Pipeline
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 lg:py-28 bg-white border-b border-forge-border overflow-hidden"
        aria-labelledby="real-problem-heading"
      >
        <div className="container-standard">
          {/* Clean Editorial Section Header */}
          <Reveal className="max-w-3xl space-y-5 mb-12 lg:mb-14">
            <SectionEyebrow tone="blue">THE REAL PROBLEM</SectionEyebrow>
            <h2
              id="real-problem-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-forge-ink leading-[1.1] tracking-[-0.03em] text-balance"
            >
              You think you need a logo. You actually need{' '}
              <span className="text-forge-blue">
                clients to understand, in 3 seconds,
              </span>{' '}
              why they should choose you.
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl">
              A good-looking brand is nice. A clear position is what wins deals. We help you move from looking professional to being perceived as the obvious choice.
            </p>
          </Reveal>

          {/* Unified Comparison Showcase Card: Visual Specimen Above + Side-by-Side Columns Directly Below */}
          <Reveal delay={70}>
            <div className="rounded-2xl border border-[#DCE4EF] bg-white shadow-[0_18px_48px_-22px_rgba(13,17,23,0.1)] overflow-hidden mb-14 lg:mb-16">
              {/* Top Specimen Header Inside Card */}
              <div className="px-4 sm:px-8 pt-6 sm:pt-8 pb-2 bg-gradient-to-b from-white via-white to-[#FAFBFD] border-b border-[#DCE4EF]">
                <div className="max-w-[540px] mx-auto">
                  <MobileServiceStage variant="comparison" />
                </div>
              </div>

              {/* Paired Side-by-Side Comparison Panels */}
              <div className="grid grid-cols-2">
                {/* Left Column: Just a Logo (aligns directly beneath left box in asset) */}
                <div className="p-3.5 sm:p-8 lg:p-10 bg-[#FAFBFD] border-r border-[#DCE4EF]">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-forge-muted block mb-1.5 sm:mb-2">
                    JUST A LOGO
                  </span>
                  <h3 className="font-display text-sm sm:text-xl lg:text-2xl font-bold text-forge-ink mb-4 sm:mb-6 leading-snug">
                    Looks nice. Says nothing.
                  </h3>
                  <ul className="space-y-2.5 sm:space-y-3.5 text-[11px] sm:text-sm text-forge-secondary leading-snug sm:leading-normal">
                    {[
                      'Blends into a crowded category',
                      "Doesn't communicate commercial value",
                      'Harder to earn buyer conviction quickly',
                      'Forces price-based competition',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-3">
                        <ForgeIcon
                          name="cross"
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-status-error shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: A Strategic Brand (aligns directly beneath right cobalt box in asset) */}
                <div className="p-3.5 sm:p-8 lg:p-10 bg-[#0D1117] text-white">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#5C8FFF] block mb-1.5 sm:mb-2">
                    A STRATEGIC BRAND
                  </span>
                  <h3 className="font-display text-sm sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 leading-snug">
                    Communicates value. Attracts the right clients.
                  </h3>
                  <ul className="space-y-2.5 sm:space-y-3.5 text-[11px] sm:text-sm text-white/85 font-medium leading-snug sm:leading-normal">
                    {[
                      'Clear and compelling market positioning',
                      'Design that builds instant trust and drives action',
                      'Greater pricing power and stronger deal flow',
                      'A scalable system built for multi-channel growth',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-3">
                        <ForgeIcon
                          name="check"
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5C8FFF] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4-Stage Interactive System Pipeline (Links directly to dedicated sub-pages) */}
          <Reveal delay={130}>
            <div className="rounded-2xl bg-[#F6F8FB] border border-[#DCE4EF] p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#DCE4EF]">
                {SYSTEM_STAGES.map((stage, idx) => (
                  <Link
                    key={stage.label}
                    to={stage.to}
                    className={`group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue rounded-lg ${
                      idx > 0 ? 'pt-5 sm:pt-0 lg:pl-7' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                        {stage.num}
                      </span>
                      <ForgeIcon
                        name={stage.icon}
                        className="w-4 h-4 text-forge-muted group-hover:text-forge-blue transition-colors"
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-forge-ink group-hover:text-forge-blue transition-colors flex items-center gap-1.5">
                      <span>{stage.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      >
                        →
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed mt-1.5">
                      {stage.desc}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="text-center pt-6 mt-6 border-t border-[#DCE4EF] font-mono text-[11px] font-semibold tracking-widest uppercase text-forge-muted">
                — A COMPLETE SYSTEM FOR REAL GROWTH —
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. SERVICES OVERVIEW — Studio Grid & Starting Triage
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="services-overview"
        className="py-20 lg:py-28 bg-[#F6F8FB] border-b border-forge-border overflow-hidden scroll-mt-20"
        aria-labelledby="services-overview-heading"
      >
        <div className="container-standard">
          {/* Clean Balanced 12-Col Typographic Header (Directly followed by Service Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 lg:mb-14">
            <Reveal className="lg:col-span-7 space-y-4">
              <SectionEyebrow tone="blue">OUR SERVICES</SectionEyebrow>
              <h2
                id="services-overview-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.09] text-balance"
              >
                A complete system for a{' '}
                <span className="text-forge-blue">stronger brand.</span>
              </h2>
            </Reveal>

            <Reveal delay={60} className="lg:col-span-5 space-y-3">
              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
                From strategy to execution, we help you build a brand that is clear, credible and built to grow. Choose the discipline you need or commission the complete system.
              </p>
              <div className="font-mono text-[11px] font-semibold text-forge-muted tracking-widest uppercase">
                STRATEGY · DESIGN · TECHNOLOGY · GROWTH
              </div>
            </Reveal>
          </div>

          {/* 4-Card Architectural Showcase Grid (Each card opens its dedicated sub-page) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {SERVICE_DISCIPLINES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 70} className="flex">
                <Link
                  to={`/services/${service.id}`}
                  aria-label={`${service.name} — Explore details and send an enquiry`}
                  className={`group bg-white rounded-2xl overflow-hidden border shadow-[0_12px_30px_-18px_rgba(13,17,23,0.08)] hover:shadow-elevated hover:-translate-y-1 transition-all duration-standard ease-forge flex flex-col w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue ${
                    service.flagship
                      ? 'border-forge-blue ring-1 ring-forge-blue/30'
                      : 'border-[#DCE4EF]'
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden bg-forge-container">
                    <img
                      src={service.overviewImg}
                      alt={service.overviewImgAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${service.heroFocalClass} group-hover:scale-105 transition-transform duration-500 ease-forge`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 space-y-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                          {service.indexNum}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                            service.flagship ? 'text-forge-blue' : 'text-forge-muted'
                          }`}
                        >
                          {service.flagship ? 'FLAGSHIP SYSTEM' : service.timeline}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-forge-ink group-hover:text-forge-blue transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm text-forge-secondary mt-2 leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-forge-border space-y-3.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs text-forge-muted">
                          {service.priceLabel}
                        </span>
                        <span className="font-display text-lg font-bold text-forge-ink tabular-nums">
                          {service.price}
                        </span>
                      </div>

                      <div
                        className={`pt-3 border-t border-forge-border/70 flex items-center justify-between text-xs sm:text-sm font-semibold transition-colors duration-fast ${
                          service.flagship
                            ? 'text-forge-blue'
                            : 'text-forge-ink group-hover:text-forge-blue'
                        }`}
                      >
                        <span className="whitespace-nowrap">See details &amp; enquire</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-fast group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Triage Strip */}
          <Reveal delay={140}>
            <div className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#DCE4EF] shadow-[0_12px_30px_-18px_rgba(13,17,23,0.07)]">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-muted block mb-1.5">
                  NOT SURE WHAT YOU NEED?
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-forge-ink">
                  Let&apos;s find the right starting point.
                </h3>
                <p className="text-sm sm:text-base text-forge-secondary mt-1 max-w-xl leading-relaxed">
                  Talk to us and we&apos;ll recommend the best solution for your goals, budget and timeline.
                </p>
              </div>
              <ButtonLink to="/contact" variant="inverse" size="md" className="shrink-0">
                Talk to Us <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. FAQ — SERVICES DISCLOSURES
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="w-full py-20 lg:py-28 bg-white border-b border-forge-border"
        aria-labelledby="services-faq-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <SectionEyebrow tone="blue">COMMON QUESTIONS</SectionEyebrow>
              <h2
                id="services-faq-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-forge-ink leading-[1.1] tracking-[-0.03em] mb-4 text-balance"
              >
                Questions about our{' '}
                <span className="text-forge-blue">services.</span>
              </h2>
              <p className="text-base text-forge-secondary leading-relaxed mb-8">
                Everything you need to know before deciding on the right engagement.
              </p>
              <ButtonLink to="/contact" variant="inverse" size="md">
                Ask Us Directly <span aria-hidden="true">↗</span>
              </ButtonLink>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <FAQList faqs={servicesFaqs} variant="bordered" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. CLOSING CTA — UNIFIED MONUMENT SHOWCASE
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 sm:py-28 lg:py-32 border-t border-[#D6E1EF] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #D8E4EC 0%, #E1EBF2 42%, #EEF2F6 78%, #E7ECF2 100%)',
        }}
        id="contact"
        aria-labelledby="services-cta-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 82% 50%, rgba(21, 87, 255, 0.06) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="container-standard relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <SectionEyebrow className="mb-0">LET&apos;S BUILD TOGETHER</SectionEyebrow>
                <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
                  For Brands That Mean More
                </span>
              </div>

              <h2
                id="services-cta-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] text-forge-ink leading-[1.07] mb-6 text-balance"
              >
                Ready to build a brand that{' '}
                <span className="text-forge-blue">moves your business?</span>
              </h2>

              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-9">
                Whether you need strategy, a standout identity, a high-converting website or the complete package, we&apos;re here to help you build with clarity and confidence.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10 sm:mb-12">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Start a Project <span aria-hidden="true">↗</span>
                </ButtonLink>
                <ButtonLink
                  to="/work"
                  variant="ghost"
                  size="lg"
                  className="bg-white/90 backdrop-blur-sm"
                >
                  View Our Work
                </ButtonLink>
              </div>

              {/* Single-Line Hairline Trust Pillars */}
              <div className="pt-7 border-t border-[#CFDCEB] flex flex-wrap sm:flex-nowrap items-center gap-x-4 xl:gap-x-5 gap-y-3">
                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="zap" className="w-4 h-4 text-forge-blue shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    24-Hour Response
                  </span>
                </div>

                <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="shield" className="w-4 h-4 text-forge-blue shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    Clear Scope
                  </span>
                </div>

                <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="trending" className="w-4 h-4 text-forge-blue shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    Built For Growth
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FinalCtaShowcase />
            </div>
          </div>

          <ClientRosterStrip
            label="TRUSTED BY BUILDERS ACROSS AFRICA & BEYOND"
            className="mt-12 lg:mt-16 border-t border-[#CFDCEB]"
          />
        </div>
      </section>
    </>
  )
}
