import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '@/data/projects'
import { FOUNDER, PROOF_METRICS } from '@/data/brand'
import type { ProjectCategory } from '@/types/content'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import ClientRosterStrip from '@/components/ui/ClientRosterStrip'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'

// ─── WorkPage ──────────────────────────────────────────────────────────────────
// Unified Apple-grade editorial showcase architecture matching Services & About:
//   1. Hero              — Single-viewport sunlit studio photography + L->R ticker
//   2. Proof & Spotlight — Studio impact metrics + Haven Flagship card (/work/haven)
//   3. All Work          — Zero-pill segmented filter + 6 linked case study cards
//   4. Our Approach      — Paired Vanity vs Real Results matrix + 4 strategic pillars
//   5. Closing CTA       — Clean centered closing decision band + ClientRosterStrip
// ─────────────────────────────────────────────────────────────────────────────

const WORK_TICKER_ITEMS = [
  'BRANDS',
  'WEBSITES',
  'PRODUCTS',
  'REAL RESULTS',
  'BUILT FOR GROWTH',
] as const

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Brand Strategy',
  'Identity',
  'Website',
  'Product',
]

const APPROACH_PILLARS: { num: string; icon: IconName; title: string; desc: string }[] = [
  {
    num: '01',
    icon: 'target',
    title: 'Business First',
    desc: 'We start with your actual commercial goals, never surface-level design trends.',
  },
  {
    num: '02',
    icon: 'chart',
    title: 'Clarity Over Noise',
    desc: "We simplify messaging, sharpen positioning, and cut everything that doesn't convert.",
  },
  {
    num: '03',
    icon: 'users',
    title: 'Built for Real Buyers',
    desc: 'We design for the high-trust clients you need to reach, not design-award judges.',
  },
  {
    num: '04',
    icon: 'trending',
    title: 'Systems That Compound',
    desc: 'Every identity and web flagship is engineered to scale alongside your company.',
  },
]

const featuredProject = projects.find((p) => p.isFeatured) ?? projects[0]

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter))

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — FULL-BLEED STUDIO SCENE FITTING ABOVE THE FOLD
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[560px] h-[calc(100svh-64px)] sm:h-[calc(100svh-72px)] max-h-[760px] lg:max-h-[800px] flex flex-col justify-between border-b border-forge-border overflow-hidden bg-white"
        id="hero"
        aria-labelledby="work-hero-heading"
      >
        {/* Full-Bleed Studio Scene shifted upward so laptop, wall card & desk sit clearly above ticker */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/assets/work/01-portfolio-hero-mobile.webp"
            alt=""
            className="lg:hidden w-full h-full object-cover object-[50%_76%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <img
            src="/assets/work/01-portfolio-hero.webp"
            alt=""
            className="hidden lg:block w-full h-full object-cover object-[center_64%]"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          {/* Mobile top-wall scrim protecting copy without washing out desk or laptop */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 28%, rgba(255,255,255,0.08) 45%, transparent 60%)',
            }}
          />
          {/* Desktop upper-left wall scrim ending cleanly before mug & laptop */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 58% at 18% 30%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.48) 54%, rgba(255,255,255,0) 100%)',
            }}
          />
        </div>

        {/* Hero Copy — Compact top-aligned composition so full hero + bottom marquee fit in one view */}
        <div className="container-standard relative z-10 w-full flex-1 flex flex-col justify-start items-center lg:items-start text-center lg:text-left pt-5 sm:pt-7 lg:pt-10 xl:pt-12 pb-4 sm:pb-6 lg:pb-8">
          <div className="max-w-md lg:max-w-[430px] xl:max-w-[455px] w-full flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow center className="lg:justify-start lg:text-left mb-2 sm:mb-2.5">
                OUR WORK
              </SectionEyebrow>
            </div>

            <h1
              id="work-hero-heading"
              className="hero-enter-2 font-display text-[1.75rem] sm:text-4xl lg:text-[2.85rem] xl:text-[3.2rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.08] mb-2.5 sm:mb-3.5 text-balance"
            >
              Ideas, brands and websites{' '}
              <span className="text-forge-blue">brought to life.</span>
            </h1>

            <p className="hero-enter-3 text-[13.5px] sm:text-[15px] lg:text-[16px] text-forge-secondary max-w-[330px] sm:max-w-md lg:max-w-[395px] mb-3.5 sm:mb-5 leading-relaxed">
              A curated look at the brands, identities, and digital platforms we&apos;ve helped build—from early positioning to measurable traction.
            </p>

            <div className="hero-enter-4 flex flex-nowrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <ButtonAnchor
                href="#selected-work"
                variant="primary"
                size="md"
                className="px-4 py-2 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap"
              >
                Explore Our Work <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonLink
                to="/contact"
                variant="ghost"
                size="md"
                className="bg-white/95 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm sm:px-6 sm:py-3 whitespace-nowrap"
              >
                Start a Project <span aria-hidden="true" className="text-xs font-mono">↗</span>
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
              aria-label="Brands, Websites, Products, Real Results"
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
                        {WORK_TICKER_ITEMS.map((item) => (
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
                {WORK_TICKER_ITEMS.map((item) => (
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
          2. PROOF METRICS + FLAGSHIP CASE STUDY SPOTLIGHT (HAVEN)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="selected-work"
        className="py-16 lg:py-24 bg-[#F6F8FB] border-b border-forge-border scroll-mt-20"
        aria-labelledby="selected-work-heading"
      >
        <div className="container-standard">
          {/* Quantitative Impact Header Row + Client Marquee */}
          <div className="rounded-2xl bg-white border border-[#DCE4EF] p-6 sm:p-8 lg:p-10 shadow-[0_12px_30px_-18px_rgba(13,17,23,0.07)] mb-12 lg:mb-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pb-8 border-b border-[#DCE4EF]">
              {PROOF_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'md:border-l md:border-[#DCE4EF] md:pl-8' : ''}
                >
                  <div
                    className={`font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] tabular-nums ${
                      idx === 2 ? 'text-forge-blue' : 'text-forge-ink'
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-ink mt-1.5">
                    {metric.label}
                  </div>
                  <p className="text-xs sm:text-sm text-forge-secondary mt-1">
                    {metric.body}
                  </p>
                </div>
              ))}
            </div>
            <ClientRosterStrip className="pt-6 border-t-0" />
          </div>

          {/* Section Heading */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
            <Reveal className="lg:col-span-7 space-y-4">
              <SectionEyebrow tone="blue">FEATURED CASE STUDY</SectionEyebrow>
              <h2
                id="selected-work-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.09] text-balance"
              >
                Real businesses.{' '}
                <span className="text-forge-blue">Measurable traction.</span>
              </h2>
            </Reveal>

            <Reveal delay={60} className="lg:col-span-5">
              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
                Every engagement pairs sharper market positioning with cohesive visual and digital craft—built to win buyer conviction inside 3 seconds.
              </p>
            </Reveal>
          </div>

          {/* Flagship Spotlight Card — Haven (Matches Service Page Haven Asset) */}
          <Reveal delay={80}>
            <Link
              to={`/work/${featuredProject.id}`}
              aria-label={`${featuredProject.client} case study — ${featuredProject.title}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-[#DCE4EF] shadow-[0_18px_48px_-24px_rgba(13,17,23,0.1)] hover:border-forge-blue/40 hover:shadow-elevated transition-all duration-standard"
            >
              <div className="lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#EEF2F7]">
                <img
                  src={featuredProject.coverImage}
                  alt={`${featuredProject.client} — ${featuredProject.tagline}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-forge"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-forge-muted">
                    <span className="font-bold text-forge-blue">FLAGSHIP · 01</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.industry ?? 'Real Estate'}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] group-hover:text-forge-blue transition-colors">
                      {featuredProject.client} — {featuredProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-forge-secondary leading-relaxed mt-3">
                      {featuredProject.summary}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {featuredProject.outcome && (
                    <div className="pt-5 border-t border-[#DCE4EF]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-blue block mb-1.5">
                        OUTCOME
                      </span>
                      <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed">
                        {featuredProject.outcome}
                      </p>
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#DCE4EF] flex items-center justify-between text-sm font-semibold text-forge-blue">
                    <span>Read full Haven case study</span>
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
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. ALL PROJECTS DIRECTORY — Segmented Filter + 6 Sub-Page Cards
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="all-projects"
        className="py-20 lg:py-28 bg-white border-b border-forge-border scroll-mt-20"
        aria-labelledby="all-projects-heading"
      >
        <div className="container-standard">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Reveal className="max-w-xl space-y-3">
              <SectionEyebrow tone="blue">PORTFOLIO DIRECTORY</SectionEyebrow>
              <h2
                id="all-projects-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.09] text-balance"
              >
                Every project starts with clarity.{' '}
                <span className="text-forge-blue">Select one to explore.</span>
              </h2>
            </Reveal>

            {/* Standalone Discipline Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-2 self-start lg:self-auto"
              role="group"
              aria-label="Filter projects by discipline"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-all whitespace-nowrap shrink-0 ${
                    activeFilter === cat
                      ? 'bg-[#0D1117] border-[#0D1117] text-white shadow-sm'
                      : 'bg-[#F6F8FB] border-[#DCE4EF] text-forge-secondary hover:text-forge-ink hover:border-forge-ink/30'
                  }`}
                  aria-pressed={activeFilter === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div
              key={activeFilter}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={Math.min(idx, 5) * 60} className="flex">
                  <Link
                    to={`/work/${project.id}`}
                    aria-label={`${project.client} — View complete case study`}
                    className="group w-full rounded-2xl overflow-hidden border border-[#DCE4EF] bg-[#FAFBFD] hover:bg-white hover:border-forge-blue/40 hover:shadow-elevated hover:-translate-y-1 transition-all duration-standard ease-forge flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-blue"
                  >
                    <div
                      className={`aspect-video w-full overflow-hidden ${
                        project.coverBg ?? 'bg-forge-ink'
                      }`}
                    >
                      <img
                        src={project.coverImage}
                        alt={`${project.client} — ${project.tagline}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${
                          project.coverContain
                            ? 'object-contain p-3 sm:p-4'
                            : 'object-cover object-center group-hover:scale-105'
                        } transition-transform duration-500 ease-forge`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1 space-y-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                          <span className="font-mono font-bold tracking-widest text-forge-blue tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-forge-muted truncate">
                            {project.tags[0] ?? project.categories[0]}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-forge-ink group-hover:text-forge-blue transition-colors">
                          {project.client}
                        </h3>
                        <p className="text-sm text-forge-secondary mt-2 leading-relaxed line-clamp-2">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#DCE4EF] flex items-center justify-between text-xs sm:text-sm font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                        <span className="whitespace-nowrap">Explore case study</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-fast group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-forge-muted text-sm space-y-4">
              <p>No projects found in &ldquo;{activeFilter}&rdquo;.</p>
              <Button variant="inverse" size="sm" onClick={() => setActiveFilter('All')}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. OUR APPROACH — Paired Comparison + 4 Studio Standards
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 lg:py-28 bg-[#FAFBFD] border-b border-forge-border overflow-hidden"
        aria-labelledby="approach-heading"
      >
        <div className="container-standard">
          <Reveal className="max-w-3xl space-y-5 mb-12 lg:mb-14">
            <SectionEyebrow tone="blue">OUR APPROACH</SectionEyebrow>
            <h2
              id="approach-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-forge-ink leading-[1.1] tracking-[-0.03em] text-balance"
            >
              We measure success differently.{' '}
              <span className="text-forge-blue">Because it matters.</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl">
              A sharp visual surface means nothing if it fails to win commercial conviction. We design every engagement to perform under real buyer scrutiny.
            </p>
          </Reveal>

          {/* Paired Comparison Surface (Zero nested card clutter) */}
          <Reveal delay={70}>
            <div className="rounded-2xl border border-[#DCE4EF] bg-white shadow-[0_18px_48px_-22px_rgba(13,17,23,0.1)] overflow-hidden mb-10 lg:mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left: Vanity Work */}
                <div className="p-6 sm:p-8 lg:p-10 bg-[#FAFBFD] border-b md:border-b-0 md:border-r border-[#DCE4EF]">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-forge-muted block mb-2">
                    VANITY WORK
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-forge-ink mb-6 leading-snug">
                    Looks good. Little commercial impact.
                  </h3>
                  <ul className="space-y-3.5 text-sm text-forge-secondary">
                    {[
                      'No clear category positioning or differentiation',
                      'Blends into competitors with identical stock layouts',
                      "Fails to communicate why a buyer should care now",
                      'Attracts price-shopping instead of high-trust deals',
                      'Outdated within a year without system discipline',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <ForgeIcon
                          name="cross"
                          className="w-4 h-4 text-status-error shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Real Results */}
                <div className="p-6 sm:p-8 lg:p-10 bg-[#0D1117] text-white">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#5C8FFF] block mb-2">
                    REAL RESULTS
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6 leading-snug">
                    Looks authoritative. Performs better.
                  </h3>
                  <ul className="space-y-3.5 text-sm text-white/85 font-medium">
                    {[
                      'Sharp positioning and immediate market clarity',
                      'Distinctive visual system built for instant authority',
                      'Tailored messaging engineered around buyer trust',
                      'Conversion-ready digital architecture across devices',
                      'Measurable lead flow that compounds over time',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <ForgeIcon
                          name="check"
                          className="w-4 h-4 text-[#5C8FFF] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4-Column Hairline Studio Standards + Compact Founder Note */}
          <Reveal delay={120}>
            <div className="rounded-2xl bg-white border border-[#DCE4EF] p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#DCE4EF]">
                {APPROACH_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={idx > 0 ? 'pt-5 sm:pt-0 lg:pl-7' : ''}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                        {pillar.num}
                      </span>
                      <ForgeIcon name={pillar.icon} className="w-4 h-4 text-forge-muted" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-forge-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed mt-1.5">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-6 mt-6 border-t border-[#DCE4EF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={FOUNDER.portraitSrc}
                    alt={FOUNDER.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top border border-[#DCE4EF] shrink-0"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="font-display text-sm sm:text-base font-bold text-forge-ink">
                      &ldquo;Beautiful work is easy. Meaningful work takes strategy.&rdquo;
                    </p>
                    <span className="text-xs text-forge-muted">
                      {FOUNDER.name} — {FOUNDER.role}, {FOUNDER.studio}
                    </span>
                  </div>
                </div>
                <ButtonLink to="/services" variant="ghost" size="sm" className="shrink-0">
                  Explore Services →
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. CLOSING CTA — CLEAN CENTERED DECISION SECTION
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 border-t border-[#D6E1EF] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #D8E4EC 0%, #E1EBF2 42%, #EEF2F6 78%, #E7ECF2 100%)',
        }}
        id="contact"
        aria-labelledby="work-cta-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 50% 42%, rgba(21, 87, 255, 0.06) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="container-standard relative z-10 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex flex-col items-center gap-2 mb-5">
              <SectionEyebrow center className="mb-0">LET&apos;S BUILD YOURS</SectionEyebrow>
              <span className="text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
                Forging Absolute Clarity
              </span>
            </div>

            <h2
              id="work-cta-heading"
              className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] text-forge-ink leading-[1.08] mb-5 text-balance"
            >
              Your brand could{' '}
              <span className="text-forge-blue">do this too.</span>
            </h2>

            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mx-auto mb-8">
              Strategy. Design. Technology. Real business traction. Let&apos;s turn your offer into a brand buyers trust immediately—and a website engineered to convert them.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-10">
              <ButtonLink to="/contact" variant="primary" size="lg">
                Start a Project <span aria-hidden="true">↗</span>
              </ButtonLink>
              <ButtonLink
                to="/services"
                variant="ghost"
                size="lg"
                className="bg-white/90 backdrop-blur-sm"
              >
                Explore Services
              </ButtonLink>
            </div>

            <div className="pt-7 border-t border-[#CFDCEB] flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="users" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                  Strategic Partner
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="chart" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                  Built For Growth
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="shield" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                  Real Impact
                </span>
              </div>
            </div>
          </div>

          <ClientRosterStrip
            label="TRUSTED BY BUILDERS ACROSS AFRICA & BEYOND"
            className="mt-12 lg:mt-14 border-t border-[#CFDCEB]"
          />
        </div>
      </section>
    </>
  )
}
