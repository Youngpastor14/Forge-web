import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import MetricCard from '@/components/ui/MetricCard'
import ClientRosterStrip from '@/components/ui/ClientRosterStrip'
import ReviewGrid from '@/components/ui/ReviewGrid'
import PrinciplesShowcase from '@/components/ui/PrinciplesShowcase'
import PhilosophyStackAnimation from '@/components/ui/PhilosophyStackAnimation'
import Reveal from '@/components/ui/Reveal'
import { ButtonLink, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'
import { FOUNDER, PROOF_METRICS } from '@/data/brand'

// ─── AboutPage ─────────────────────────────────────────────────────────────────
// Unified Apple-grade editorial flow:
//   1. Hero           — Clean 12-col split: narrative left + blended blueprint monolith right
//   2. Why We Exist   — Positioning problem + crisp typographic contrast
//   3. Our Story      — Concrete monolith header + 3-stage trajectory + fixed PROOF_METRICS
//   4. Philosophy     — Strategy before aesthetics split with 3D stacked system sculpture
//   5. Founder        — Ayobami Egbewole narrative, portrait, quote & outside work
//   6. Principles     — 6 bespoke 3D principle sculptures via PrinciplesShowcase + conviction bar
//   7. Partner Fit    — Clean side-by-side alignment comparison matrix
//   8. Testimonials   — Interactive sliding ReviewGrid carousel + Client Roster
//   9. Our Mission    — 12-col mission breakdown + high-contrast Our Promise band
//  10. Closing CTA    — Seamlessly blended Fortex Forge obsidian monument + single-line pillars
// ─────────────────────────────────────────────────────────────────────────────

const goodFit = [
  {
    title: "You're building something real",
    body: 'Genuine product or service with real commitment.',
  },
  {
    title: 'You value strategy over vanity',
    body: 'Clarity, direction, and results — not just a quick logo.',
  },
  {
    title: "You're ready to invest in growth",
    body: 'Recognizing strong branding as compounding equity.',
  },
  {
    title: 'You want an honest partner',
    body: 'Open to feedback, challenge, and strategic craft.',
  },
  {
    title: 'You care about lasting impact',
    body: 'Building for long-term market leadership.',
  },
]

const notFit = [
  {
    title: 'You just need a cheap, fast logo',
    body: 'We craft strategic systems, not quick templates.',
  },
  {
    title: 'You expect overnight magic',
    body: 'Durable brands take intentional craft and rigor.',
  },
  {
    title: "You're closed to honest feedback",
    body: 'Growth requires challenging old assumptions.',
  },
  {
    title: 'You view branding as mere cost',
    body: 'We partner with founders who invest in positioning.',
  },
  {
    title: "You aren't ready to push forward",
    body: 'Momentum demands decisive founder commitment.',
  },
]

const journeyStages = [
  {
    num: '01',
    title: 'We Noticed the Pattern',
    body: 'Outstanding African businesses were losing ground simply because their branding failed to match their product excellence.',
  },
  {
    num: '02',
    title: 'We Built the Solution',
    body: 'We combined ruthless positioning with uncompromising design craft so brands communicate their true stature immediately.',
  },
  {
    num: '03',
    title: 'Creating a Bigger Future',
    body: 'Today we partner with ambitious founders across tech, commerce, and services to build category-defining brands.',
  },
]

const outsideWork: { icon: IconName; label: string }[] = [
  { icon: 'book', label: 'Reading' },
  { icon: 'code', label: 'Building' },
  { icon: 'headphones', label: 'Good Music' },
  { icon: 'globe', label: 'Exploring' },
]

const missionPoints: { icon: IconName; title: string; body: string }[] = [
  { icon: 'compass', title: 'Greater Clarity', body: 'Helping you see the bigger picture and make better decisions.' },
  { icon: 'trending', title: 'More Opportunities', body: 'Positioning your brand to attract the right people, clients and investors.' },
  { icon: 'users', title: 'Lasting Impact', body: 'Building brands that grow, create value and stand the test of time.' },
]

const HERO_BLUEPRINT_MASK =
  'radial-gradient(ellipse 78% 80% at 56% 50%, #000 48%, rgba(0,0,0,0.78) 68%, rgba(0,0,0,0.22) 86%, transparent 99%)'

export default function AboutPage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — THE BLUEPRINT (Clean 12-Col Split)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-12 sm:py-16 lg:py-24 border-b border-forge-border overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #F6F8FB 0%, #EEF2F7 62%, #E6ECF4 100%)',
        }}
        id="hero"
        aria-labelledby="about-hero-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="hero-enter-1">
                <SectionEyebrow center className="lg:justify-start lg:text-left">
                  THE THINKING BEHIND THE FORGE.
                </SectionEyebrow>
              </div>

              <h1
                id="about-hero-heading"
                className="hero-enter-2 font-display text-4xl sm:text-5xl lg:text-[58px] xl:text-[62px] leading-[1.06] font-bold text-forge-ink mb-6 tracking-[-0.03em]"
              >
                Most agencies design first, think later.{' '}
                <br />
                <span className="text-forge-blue">We do the opposite.</span>
              </h1>

              <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-8 sm:mb-10">
                Strategy before aesthetics. Clarity before execution. Because a pretty brand on a confused business is just expensive confusion.
              </p>

              <div className="hero-enter-4 flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <ButtonAnchor href="#story" variant="primary" size="lg">
                  Our Story <span className="text-sm font-mono" aria-hidden="true">↗</span>
                </ButtonAnchor>
                <span className="font-mono text-[11px] uppercase tracking-widest text-forge-muted font-semibold">
                  Strategy · Structure · Clarity
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="relative w-full aspect-[16/10] sm:aspect-[4/3] select-none overflow-hidden"
                style={{
                  WebkitMaskImage: HERO_BLUEPRINT_MASK,
                  maskImage: HERO_BLUEPRINT_MASK,
                }}
              >
                <img
                  src="/assets/about/01-hero.webp"
                  alt="Architectural drafting blueprint geometry framing a sculpted dark obsidian Fortex Forge mark"
                  className="w-full h-full object-cover object-right mix-blend-multiply pointer-events-none select-none"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. WHY WE EXIST
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 lg:py-28 bg-white border-b border-forge-border"
        id="story"
        aria-labelledby="why-exist-heading"
      >
        <div className="container-standard">
          <SectionEyebrow>WHY WE EXIST</SectionEyebrow>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <h2
                id="why-exist-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-forge-ink tracking-[-0.03em]"
              >
                Talent isn&apos;t the problem.{' '}
                <br className="hidden sm:inline" />
                <span>Unclear positioning is.</span>
              </h2>
              <p className="mt-6 text-base lg:text-lg text-forge-secondary leading-relaxed max-w-xl">
                We started Fortex Forge because we kept seeing the same pattern. Talented founders. Solid products. Zero traction.
              </p>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-forge-border pt-8 lg:pt-0 lg:pl-12">
              <p className="text-forge-secondary leading-relaxed text-sm lg:text-base">
                Not because the business was weak. Because the brand looked forgettable. Investors passed. Clients ghosted. Competitors with worse products closed deals faster.{' '}
                <strong className="text-forge-ink font-semibold">All because of one thing: unclear positioning.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. OUR STORY (Architectural Backdrop + Trajectory + Locked Metrics)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 lg:py-28 bg-[#FAFBFD] border-b border-forge-border overflow-hidden"
        aria-labelledby="our-story-heading"
      >
        {/* Architectural concrete wall subtly anchored top-right so copy & cards never collide */}
        <div
          className="hidden lg:block absolute top-0 right-0 w-[62%] h-[520px] pointer-events-none select-none z-0 overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(to left, #000 52%, transparent 98%), linear-gradient(to bottom, #000 68%, transparent 100%)',
            maskImage:
              'linear-gradient(to left, #000 52%, transparent 98%), linear-gradient(to bottom, #000 68%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
            maskComposite: 'intersect',
          }}
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/about/02-story.webp"
            mobileSrc="/assets/about/02-story-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-right-top mix-blend-multiply opacity-95"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-standard relative z-10 w-full">
          <div className="flex items-center justify-between gap-8 mb-8 lg:mb-12">
            <SectionEyebrow className="mb-0">OUR STORY</SectionEyebrow>

            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
              People · Ideas · Opportunities
            </span>
          </div>

          <div className="max-w-xl lg:max-w-2xl mb-14 lg:mb-20">
            <h2
              id="our-story-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-forge-ink mb-6 tracking-[-0.03em]"
            >
              Built from a simple{' '}
              <span className="text-forge-blue">but powerful belief.</span>
            </h2>

            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
              Fortex Forge was founded to help ambitious founders and business owners build brands with clarity, strategy, and purpose — bridging the gap between real product value and how the market perceives it.
            </p>
          </div>

          {/* 3-stage trajectory folded cleanly below header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {journeyStages.map((s, idx) => (
              <Reveal key={s.num} delay={idx * 75} className="flex">
                <div className="p-6 lg:p-7 rounded-2xl bg-white border border-[#DCE4EF] shadow-[0_10px_28px_-16px_rgba(13,17,23,0.08)] hover:shadow-[0_18px_40px_-16px_rgba(21,87,255,0.12)] transition-shadow duration-300 w-full">
                  <span className="font-mono text-xs font-bold text-forge-blue block mb-2.5 tabular-nums">
                    {s.num}
                  </span>
                  <h3 className="font-display font-bold text-lg text-forge-ink mb-2">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Canonical Proof Metrics (Static, exact figures) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-forge-border">
            {PROOF_METRICS.map((stat, idx) => (
              <MetricCard
                key={stat.label}
                variant="inline"
                value={stat.value}
                label={stat.label}
                footnote={stat.body}
                accent={idx === 2}
              />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold border-t border-forge-border pt-6 mt-12 gap-4">
            <span>Real Businesses · Real Growth</span>
            <span>Built On Purpose · Driven By Impact</span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. OUR PHILOSOPHY (Unobstructed Mobile Header + Layered Visual Stage)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 border-b border-forge-border overflow-hidden lg:min-h-[780px] flex flex-col justify-between"
        style={{
          background:
            'linear-gradient(180deg, #E8EEF5 0%, #EEF3F8 58%, #F4F7FA 100%)',
        }}
        id="philosophy"
        aria-labelledby="philosophy-heading"
      >
        <div className="container-standard relative z-10 w-full my-auto">
          {/* Headline & Intro stay cleanly above the visual stage on mobile */}
          <div className="relative z-10 max-w-xl lg:max-w-[540px] mb-6 sm:mb-8">
            <SectionEyebrow>OUR PHILOSOPHY</SectionEyebrow>

            <h2
              id="philosophy-heading"
              className="text-4xl sm:text-5xl lg:text-[52px] font-display font-bold leading-[1.08] text-forge-ink mb-4 sm:mb-6 tracking-[-0.03em]"
            >
              Strategy before aesthetics.{' '}
              <br />
              <span className="text-forge-blue">Always.</span>
            </h2>

            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
              A beautiful brand without a clear position is just decoration. We start with strategy, so every visual decision has a purpose, every message is aligned, and every touchpoint moves your business forward.
            </p>
          </div>

          {/* Lower Visual Stage on mobile (ONLY 01/02/03 + CTA over left sky of full-width wide sculpture); spans full section on lg+ */}
          <div className="relative -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 min-h-[280px] sm:min-h-[360px] flex items-center lg:static lg:min-h-0 lg:block">
            <div
              className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute inset-y-0 right-0 w-full lg:left-auto lg:max-w-[1320px] flex items-center justify-end">
                <PhilosophyStackAnimation />
              </div>

              {/* Subtle sky legibility blend on left text column for small viewports */}
              <div
                className="absolute inset-0 lg:hidden"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(233,240,248,0.92) 0%, rgba(233,240,248,0.68) 34%, rgba(233,240,248,0.06) 50%, transparent 62%)',
                }}
              />
            </div>

            <div className="relative z-10 max-w-[154px] min-[400px]:max-w-[172px] sm:max-w-[260px] lg:max-w-[520px] py-4 lg:py-0">
              <div className="divide-y divide-[#D3DCE8]/85 lg:divide-y-0 lg:grid lg:grid-cols-3 lg:gap-6 pt-3 lg:pt-5 border-t border-[#D3DCE8] mb-5 sm:mb-9">
                {[
                  { num: '01', title: 'Clarity', body: 'We define what makes you different.' },
                  { num: '02', title: 'Coherence', body: 'We align your story across every touchpoint.' },
                  { num: '03', title: 'Commercial Impact', body: 'We design for real business results.' },
                ].map((p) => (
                  <div key={p.num} className="py-2 first:pt-1 last:pb-1 lg:py-0">
                    <span className="font-mono text-[10px] sm:text-xs text-forge-blue font-bold block mb-0.5 sm:mb-1.5 tabular-nums">
                      {p.num}
                    </span>
                    <h3 className="font-display font-bold text-[11px] sm:text-sm uppercase tracking-wider text-forge-ink mb-0.5 sm:mb-1">
                      {p.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-forge-muted leading-snug sm:leading-relaxed">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>

              <ButtonAnchor href="#principles" variant="inverse" className="w-fit text-[11px] sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3">
                See Our Principles <span className="text-xs font-mono" aria-hidden="true">↗</span>
              </ButtonAnchor>
            </div>
          </div>
        </div>

        <div className="container-standard relative z-10 w-full mt-10 sm:mt-14">
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold border-t border-[#D3DCE8] pt-6 gap-4">
            <span>Deeper Thinking · Stronger Brands</span>
            <span>Built For What Comes Next</span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. WHO'S BEHIND THIS (FOUNDER — Clean Uncluttered Editorial Canvas)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 lg:py-28 bg-white border-b border-forge-border overflow-hidden"
        id="founder"
        aria-labelledby="founder-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <div className="flex items-center justify-between gap-8 mb-10 lg:mb-14">
            <SectionEyebrow className="mb-0">WHO&apos;S BEHIND THIS</SectionEyebrow>

            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
              Same Vision · Bigger Businesses
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <h2
                id="founder-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-forge-ink mb-6 tracking-[-0.03em]"
              >
                A founder who believes in a clearer future for{' '}
                <span className="text-forge-blue">African businesses.</span>
              </h2>

              <div className="space-y-4 text-base text-forge-secondary leading-relaxed mb-8 max-w-xl">
                <p>
                  I started Fortex Forge because I kept seeing talented founders with great ideas lose opportunities simply because their brand didn&apos;t communicate the value they had built.
                </p>
                <p>
                  My goal is simple: help ambitious businesses position themselves clearly, look credible and grow with intention.
                </p>
              </div>

              <div className="pt-5 border-t border-forge-border flex items-center gap-4">
                <img
                  src={FOUNDER.portraitSrc}
                  alt={FOUNDER.portraitAlt}
                  className="w-16 h-16 rounded-xl object-cover object-top border border-forge-border ring-2 ring-forge-blue/15 shadow-subtle shrink-0"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <div
                    className="text-2xl sm:text-3xl text-forge-ink -rotate-1 mb-0.5 leading-tight font-serif"
                    style={{ fontStyle: 'italic' }}
                  >
                    {FOUNDER.name}
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-forge-muted font-bold">
                    {FOUNDER.role} · {FOUNDER.studio}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6">
              <Reveal delay={60}>
                <blockquote className="p-6 sm:p-8 bg-[#F8FAFC] rounded-2xl border border-[#DCE4EF] shadow-[0_10px_28px_-16px_rgba(13,17,23,0.06)]">
                  <span className="text-3xl text-forge-blue leading-none font-serif block mb-2" aria-hidden="true">
                    “
                  </span>
                  <p className="font-display font-semibold text-lg sm:text-xl text-forge-ink leading-snug mb-4">
                    Great businesses already exist. I just help the world understand them.
                  </p>
                  <footer className="font-mono text-[11px] uppercase tracking-wider text-forge-muted">
                    — {FOUNDER.name}
                  </footer>
                </blockquote>
              </Reveal>

              <Reveal delay={120}>
                <div className="p-6 sm:p-7 bg-[#F8FAFC] rounded-2xl border border-[#DCE4EF] shadow-[0_10px_28px_-16px_rgba(13,17,23,0.06)]">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-forge-muted font-bold block mb-4">
                    OUTSIDE THE STUDIO
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {outsideWork.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-[#E2E8F0]"
                      >
                        <ForgeIcon name={item.icon} className="w-4 h-4 text-forge-blue" />
                        <span className="font-mono text-[10px] text-forge-ink uppercase font-semibold">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. OUR PRINCIPLES (6 Bespoke 3D Sculptures Gallery)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 lg:py-28 border-b border-forge-border overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #F7FAFD 0%, #FFFFFF 45%, #F6F9FC 100%)',
        }}
        id="principles"
        aria-labelledby="principles-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 lg:mb-14 items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow>OUR PRINCIPLES</SectionEyebrow>
              <h2
                id="principles-heading"
                className="text-4xl sm:text-5xl font-display font-bold text-forge-ink leading-tight tracking-[-0.03em]"
              >
                The beliefs that guide everything{' '}
                <span className="text-forge-blue">we do.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-forge-secondary leading-relaxed">
                These aren&apos;t just nice words. They shape how we think, how we work and what we deliver. They&apos;re the reason Fortex Forge exists, and the standard we hold ourselves to.
              </p>
              <div className="font-mono text-[11px] uppercase tracking-wider text-forge-muted mt-3 font-semibold">
                Principles → Progress
              </div>
            </div>
          </div>

          <PrinciplesShowcase />

          <div className="mt-14 py-7 border-t border-b border-forge-border flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <span className="text-3xl text-forge-blue font-serif" aria-hidden="true">
                “
              </span>
              <p className="font-display font-semibold text-lg text-forge-ink">
                Principles turn good intentions into great outcomes.
              </p>
            </div>
            <div className="font-mono text-xs text-forge-muted uppercase tracking-wider font-semibold">
              Same Principles · Bigger Impact
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          7. PARTNER FIT (WHO THIS WORKS FOR — Unified Compact Card)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-12 sm:py-16 lg:py-24 bg-[#F4F7FB] border-b border-forge-border overflow-hidden"
        id="audience"
        aria-labelledby="partner-fit-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <div className="flex items-center justify-between gap-8 mb-3 sm:mb-6">
            <SectionEyebrow className="mb-0">WHO THIS WORKS FOR</SectionEyebrow>

            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
              Same Vision · Bigger Possibilities
            </span>
          </div>

          <div className="max-w-3xl mb-5 sm:mb-8">
            <h2
              id="partner-fit-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-forge-ink leading-tight mb-2 tracking-[-0.03em]"
            >
              The right partners build further.{' '}
              <span className="text-forge-blue">Together.</span>
            </h2>
            <p className="text-xs sm:text-base text-forge-secondary leading-relaxed">
              We work with ambitious founders who treat a clear brand as a decisive growth advantage.
            </p>
          </div>

          <Reveal>
            <div className="bg-white rounded-2xl border border-[#DCE4EF] shadow-[0_14px_38px_-18px_rgba(21,87,255,0.1)] overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-forge-border">
              {/* Good fit half */}
              <div className="p-4 sm:p-6 lg:p-8 bg-white">
                <div className="flex items-center gap-2.5 pb-2.5 sm:pb-4 border-b border-forge-border mb-3 sm:mb-5">
                  <div className="w-6 h-6 rounded-md bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0" aria-hidden="true">
                    <ForgeIcon name="check" className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-wider font-bold text-forge-ink">
                    YOU&apos;RE A GOOD FIT IF
                  </h3>
                </div>
                <ul className="space-y-2 sm:space-y-3.5">
                  {goodFit.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <ForgeIcon name="check" className="w-3.5 h-3.5 text-forge-blue mt-0.5 shrink-0" />
                      <div className="text-xs sm:text-sm leading-snug">
                        <span className="font-display font-bold text-forge-ink">{item.title}</span>
                        <span className="text-forge-secondary"> — {item.body}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Not right fit half */}
              <div className="p-4 sm:p-6 lg:p-8 bg-[#FAFBFD]">
                <div className="flex items-center gap-2.5 pb-2.5 sm:pb-4 border-b border-forge-border mb-3 sm:mb-5">
                  <div className="w-6 h-6 rounded-md bg-forge-container text-forge-muted flex items-center justify-center shrink-0" aria-hidden="true">
                    <ForgeIcon name="cross" className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-wider font-bold text-forge-muted">
                    PROBABLY NOT A FIT IF
                  </h3>
                </div>
                <ul className="space-y-2 sm:space-y-3.5">
                  {notFit.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5">
                      <ForgeIcon name="cross" className="w-3.5 h-3.5 text-forge-muted mt-0.5 shrink-0" />
                      <div className="text-xs sm:text-sm leading-snug">
                        <span className="font-display font-bold text-forge-ink">{item.title}</span>
                        <span className="text-forge-muted"> — {item.body}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          8. TESTIMONIALS (Interactive Sliding Review Carousel + Client Roster)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 lg:py-28 bg-white border-b border-forge-border overflow-hidden"
        id="testimonials"
        aria-labelledby="testimonials-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <div className="flex items-center justify-between gap-8 mb-10 lg:mb-12">
            <SectionEyebrow className="mb-0">WHAT OUR CLIENTS SAY</SectionEyebrow>

            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
              Great Businesses · Brighter Futures
            </span>
          </div>

          <div className="max-w-2xl mb-12">
            <h2
              id="testimonials-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-forge-ink tracking-[-0.03em] mb-4"
            >
              Real people.{' '}
              <span className="text-forge-blue">Real progress.</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
              We&apos;re proud to have partnered with ambitious founders and business owners who trust us to bring their vision to life.
            </p>
          </div>

          <ReviewGrid className="mb-14" />

          <ClientRosterStrip variant="stacked" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          9. OUR MISSION & PROMISE (Split Narrative + Dark Promise Band)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative pt-20 lg:pt-28 bg-[#FAFBFD] border-b border-forge-border overflow-hidden"
        id="mission"
        aria-labelledby="mission-heading"
      >
        <div className="container-standard relative z-10 w-full pb-20 lg:pb-24">
          <div className="flex items-center justify-between gap-8 mb-10 lg:mb-12">
            <SectionEyebrow className="mb-0">OUR MISSION</SectionEyebrow>

            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
              Brands With Purpose · A Brighter Tomorrow
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <h2
                id="mission-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-forge-ink mb-6 tracking-[-0.03em]"
              >
                To build brands{' '}
                <span className="text-forge-blue">that create real opportunities.</span>
              </h2>
              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
                We exist to help ambitious founders and business owners turn bold ideas into credible, high-performing brands through strategy, design and technology.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {missionPoints.map((m, idx) => (
                <Reveal key={m.title} delay={idx * 70}>
                  <div className="p-6 rounded-2xl border border-[#DCE4EF] bg-white flex items-start sm:items-center gap-5 shadow-[0_10px_28px_-16px_rgba(13,17,23,0.07)]">
                    <div
                      className="w-11 h-11 rounded-xl bg-[#F4F7FF] border border-forge-blue/15 flex items-center justify-center text-forge-blue shrink-0"
                      aria-hidden="true"
                    >
                      <ForgeIcon name={m.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-forge-ink mb-1">{m.title}</h3>
                      <p className="text-sm text-forge-secondary leading-relaxed">{m.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Pure Black Studio Obsidian Promise Section */}
        <div className="w-full relative overflow-hidden bg-black text-white py-16 sm:py-20 lg:py-24 border-t border-white/10">
          <div className="container-standard relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow tone="light" className="mb-4">
                OUR PROMISE
              </SectionEyebrow>
              <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] text-white leading-[1.08] tracking-[-0.03em]">
                You bring the vision.{' '}
                <br className="hidden sm:inline" />
                <span className="text-[#3B74FF]">We&apos;ll help you forge what&apos;s next.</span>
              </h3>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-white/75 leading-relaxed lg:pb-1">
                We&apos;re not just another agency. We&apos;re a long-term partner invested in your growth — committed to delivering work that creates real opportunities and a brighter tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          10. CLOSING CTA — CLEAN CENTERED DECISION SECTION
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 border-t border-[#D6E1EF] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #D8E4EC 0%, #E1EBF2 42%, #EEF2F6 78%, #E7ECF2 100%)',
        }}
        id="contact"
        aria-labelledby="about-cta-heading"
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
              <SectionEyebrow center className="mb-0">READY FOR WHAT&apos;S NEXT?</SectionEyebrow>
              <span className="text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
                Same Vision · Bigger Possibilities
              </span>
            </div>

            <h2
              id="about-cta-heading"
              className="text-3xl sm:text-5xl lg:text-[52px] font-display font-bold text-forge-ink leading-[1.08] mb-5 tracking-[-0.03em] text-balance"
            >
              Ready to stop losing to{' '}
              <span className="text-forge-blue">worse competitors?</span>
            </h2>

            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mx-auto mb-8">
              You have a great idea, a solid product, and real potential. Now it&apos;s time to build a brand that reflects it — one that creates trust, opens doors and drives growth.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-10">
              <ButtonLink to="/contact" variant="inverse" size="lg">
                Let&apos;s Talk <span className="text-xs font-mono" aria-hidden="true">↗</span>
              </ButtonLink>
              <ButtonLink to="/services" variant="ghost" size="lg" className="bg-white/90 backdrop-blur-sm">
                View Our Services
              </ButtonLink>
            </div>

            <div className="pt-7 border-t border-[#CFDCEB] flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="calendar" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.04em] text-forge-ink whitespace-nowrap">
                  30-Min Discovery Call
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="file" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.04em] text-forge-ink whitespace-nowrap">
                  Clear Roadmap &amp; Proposal
                </span>
              </div>

              <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

              <div className="flex items-center gap-2 shrink-0">
                <ForgeIcon name="users" className="w-4 h-4 text-forge-blue shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.04em] text-forge-ink whitespace-nowrap">
                  No Obligation · Just Clarity
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
