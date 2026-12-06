import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import MetricCard from '@/components/ui/MetricCard'
import FAQList from '@/components/ui/FAQList'
import ClientRosterStrip from '@/components/ui/ClientRosterStrip'
import ReviewGrid from '@/components/ui/ReviewGrid'
import Reveal from '@/components/ui/Reveal'
import StoneCarveHero from '@/components/ui/StoneCarveHero'
import ApproachShowcase from '@/components/ui/ApproachShowcase'
import ProcessShowcase from '@/components/ui/ProcessShowcase'
import ConsequenceShowcase from '@/components/ui/ConsequenceShowcase'
import FinalCtaShowcase from '@/components/ui/FinalCtaShowcase'
import { ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { PROOF_METRICS } from '@/data/brand'
import { homeFaqs } from '@/data/faqs'

// ─── HomePage ─────────────────────────────────────────────────────────────────
// Sections:
//   1. Hero           — atmospheric split composition, monolith asset right side
//   2. HiddenCost     — left-copy / right fractured-mark asset, blueprint notes
//   3. TrustAndProof  — rock-frame base, 3 metric cards, Google reviews
//   4. OurApproach    — transformation artwork + 3-discipline grid
//   5. Process        — 4-stage numbered timeline + artwork backbone
//   6. Consequences   — escalation monoliths + 3-period cards + CTA
//   7. FAQ            — split: FAQList left (7-col), editorial quote/CTA right (5-col)
//   8. FinalCTA       — brand monument asset right, dual CTA, trust badges
// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-0 lg:min-h-[760px] flex flex-col justify-between pt-6 sm:pt-10 lg:pt-10 pb-8 sm:pb-10 overflow-hidden bg-forge-canvas"
        id="hero"
        aria-labelledby="hero-heading"
      >
        <div className="container-standard w-full relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
            <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="hero-enter-1">
                <SectionEyebrow center className="lg:justify-start lg:text-left">BRANDING. STRATEGY. GROWTH.</SectionEyebrow>
              </div>

              <h1
                id="hero-heading"
                className="hero-enter-2 font-display text-3xl sm:text-4xl lg:text-[3rem] xl:text-[3.4rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.08] mb-4 sm:mb-6 text-balance"
              >
                Customers decide about your business{' '}
                <span className="text-forge-blue">before you say a word.</span>
              </h1>

              <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-6 sm:mb-8 mx-auto lg:mx-0">
                We shape that first impression so it works in your favor, and build the website that turns it into inquiries.
              </p>

              <div className="hero-enter-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Fix This Now <span aria-hidden="true" className="text-xs">↗</span>
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:-mr-8 xl:-mr-12">
              <StoneCarveHero />
            </div>
          </div>
        </div>

        {/* Single canonical Client Proof Ribbon on HomePage */}
        <div className="container-standard w-full relative z-10 mt-5 sm:mt-6 hero-enter-4">
          <ClientRosterStrip />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. HIDDEN COST
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-16 sm:py-24 lg:py-32 bg-forge-canvas relative border-t border-forge-border overflow-hidden"
        id="services"
        aria-labelledby="hidden-cost-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/home/02-hidden-cost.webp"
            mobileSrc="/assets/home/02-hidden-cost-mobile.webp"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom sm:object-right-bottom mix-blend-multiply opacity-100"
            loading="lazy"
            decoding="async"
          />

          {/* Blueprint annotations — large screens only, decorative */}
          <div className="hidden lg:block absolute right-[28%] top-[14%] text-[10px] font-mono font-bold text-forge-subtle tracking-wider leading-tight">
            MISALIGNED<br />MESSAGE<br /><span className="text-forge-blue">+</span>
          </div>
          <div className="hidden lg:block absolute right-[4%] top-[16%] text-[10px] font-mono font-bold text-forge-subtle tracking-wider leading-tight">
            CONFUSED<br />POSITIONING<br /><span className="text-forge-blue">+</span>
          </div>
          <div className="hidden lg:block absolute right-[3%] top-[34%] text-[10px] font-mono font-bold text-forge-subtle tracking-wider leading-tight">
            INCONSISTENT<br />IDENTITY<br /><span className="text-forge-blue">+</span>
          </div>
          <div className="hidden lg:block absolute right-[44%] top-[48%] text-[10px] font-mono font-bold text-forge-subtle tracking-wider text-right leading-tight">
            LOST<br />OPPORTUNITIES<br /><span className="text-forge-blue">+</span>
          </div>
          <div className="hidden lg:block absolute right-[4%] bottom-[28%] text-[10px] font-mono font-bold text-forge-subtle tracking-wider leading-tight">
            UNTAPPED<br />POTENTIAL<br /><span className="text-forge-blue">+</span>
          </div>
        </div>

        <div className="container-standard relative z-10 pb-24 sm:pb-32 lg:pb-0">
          <div className="max-w-xl lg:max-w-2xl bg-white/75 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 lg:p-8 border border-white/60 shadow-[0_8px_32px_rgba(255,255,255,0.45)]">
            <Reveal>
              <SectionEyebrow>THE HIDDEN COST</SectionEyebrow>

              <h2
                id="hidden-cost-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-forge-ink leading-[1.12] mb-6"
              >
                Your business is working harder{' '}
                <span className="text-forge-blue">than your brand.</span>
              </h2>

              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-10">
                You have a great product, a capable team and real potential. But when your brand doesn't communicate that clearly, you lose opportunities, trust and revenue every month.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-forge-border mb-10">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-forge-ink">Lost Revenue</h3>
                  <p className="text-xs text-forge-secondary leading-normal">Potential clients choose clearer competitors.</p>
                </div>
                <div className="space-y-1 sm:border-l sm:border-forge-border sm:pl-6">
                  <h3 className="font-display font-bold text-sm text-forge-ink">Weaker Perception</h3>
                  <p className="text-xs text-forge-secondary leading-normal">You look smaller than you actually are.</p>
                </div>
                <div className="space-y-1 sm:border-l sm:border-forge-border sm:pl-6">
                  <h3 className="font-display font-bold text-sm text-forge-ink">Higher Acquisition Cost</h3>
                  <p className="text-xs text-forge-secondary leading-normal">You spend more to convince people.</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <ButtonLink to="/contact" variant="inverse">
                Stop Leaving Money Behind <span aria-hidden="true" className="text-xs">↗</span>
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. TRUST & PROOF
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-24 lg:py-32 bg-forge-surface border-t border-forge-border relative overflow-hidden"
        id="work"
        aria-labelledby="trust-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/home/03-trust-and-proof.webp"
            mobileSrc="/assets/home/03-trust-and-proof-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-bottom mix-blend-multiply opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-standard text-center relative z-10 pb-12 sm:pb-16 lg:pb-24">
          <Reveal className="max-w-3xl mx-auto mb-14 bg-white/75 backdrop-blur-[3px] rounded-2xl px-6 py-5 sm:px-8 sm:py-6 border border-white/60">
            <SectionEyebrow center>TRUST &amp; PROOF</SectionEyebrow>
            <h2
              id="trust-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-forge-ink leading-tight mb-6"
            >
              Clarity creates{' '}
              <span className="text-forge-blue">real business outcomes.</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
              We partner with ambitious businesses across Africa and beyond to build brands that attract the right clients, communicate with confidence and drive measurable growth.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto mb-14 text-left">
            {PROOF_METRICS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 80} className="flex">
                <MetricCard
                  value={stat.value}
                  label={stat.label}
                  footnote={stat.body}
                  bg="glass"
                  accent={idx === 2}
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>

          <ReviewGrid className="max-w-5xl mx-auto mb-14" />

          <div className="flex flex-col items-center justify-center pt-2">
            <ButtonLink to="/work" variant="ghost" className="bg-white/90 backdrop-blur-sm">
              See Our Work <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. OUR APPROACH (WHAT ACTUALLY WORKS)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 border-t border-forge-border overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #EFF3F8 0%, #E5EBF2 48%, #EDF1F7 100%)',
        }}
        id="approach"
        aria-labelledby="what-works-heading"
      >
        <div className="container-standard relative z-10 w-full">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
              <SectionEyebrow center>OUR APPROACH</SectionEyebrow>
              <h2
                id="what-works-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] text-forge-ink mb-4 leading-[1.1]"
              >
                What Actually <span className="text-forge-blue">Works.</span>
              </h2>
              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-2xl mx-auto">
                We don't just make things look good. We build strategic systems that help you attract, convince and retain the right clients.
              </p>
            </div>
          </Reveal>

          <ApproachShowcase />

          <div className="text-center pb-2">
            <ButtonLink to="/contact" variant="primary" size="lg">
              Let's Build Your System <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. PROCESS (HOW WE WORK)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 border-t border-forge-border overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #F7FAFD 0%, #FFFFFF 52%, #F5F8FC 100%)',
        }}
        id="process"
        aria-labelledby="process-heading"
      >
        <div className="container-wide relative z-10 w-full">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 lg:mb-14">
              <div className="max-w-2xl">
                <SectionEyebrow>HOW WE WORK</SectionEyebrow>
                <h2
                  id="process-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] text-forge-ink leading-[1.06]"
                >
                  A clear process.{' '}
                  <br />
                  A <span className="text-forge-blue">stronger outcome.</span>
                </h2>
              </div>

              <div className="max-w-md space-y-3 pb-1">
                <p className="text-forge-secondary text-sm sm:text-base leading-relaxed">
                  Across our structured 6–8 week delivery process, we take you from confusion to a clear, credible brand that attracts the right clients and positions you for real growth.
                </p>
                <div className="flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-forge-muted">
                  <span>6–8 Weeks</span>
                  <span aria-hidden="true">·</span>
                  <span>Same Principles</span>
                  <span aria-hidden="true">·</span>
                  <span>Real Progress</span>
                </div>
              </div>
            </div>
          </Reveal>

          <ProcessShowcase />

          <div className="text-center mt-10 sm:mt-12">
            <ButtonLink to="/contact" variant="primary" size="lg">
              Start Your Transformation <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. CONSEQUENCES
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 sm:py-28 lg:py-32 border-t border-[#DCE5F2] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #F3F6FB 0%, #E7EEF7 50%, #DDE6F3 100%)',
        }}
        id="consequences"
        aria-labelledby="consequences-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 88% 42%, rgba(21, 87, 255, 0.08) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="container-standard relative z-10 w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow>THE CONSEQUENCE</SectionEyebrow>
              <h2
                id="consequences-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] text-forge-ink leading-[1.08] mb-5"
              >
                The longer you wait,{' '}
                <br />
                <span className="text-forge-blue">the more it costs you.</span>
              </h2>
              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl">
                An unclear brand doesn't just slow growth — it quietly takes opportunities, revenue and market position while you focus on everything else.
              </p>
            </div>

            <div className="hidden lg:block text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold pb-1">
              Inaction Today · Harder Tomorrow
            </div>
          </div>

          <ConsequenceShowcase />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          7. FAQ (FREQUENTLY ASKED QUESTIONS)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-16 sm:py-24 lg:py-32 bg-forge-canvas border-t border-forge-border relative overflow-hidden min-h-0 lg:min-h-[880px]"
        id="faq"
        aria-labelledby="faq-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/home/07-faq.webp"
            mobileSrc="/assets/home/07-faq-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-right mix-blend-multiply opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-standard relative z-10 w-full mb-auto">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-12">
              <div className="bg-white/75 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 border border-white/60">
                <SectionEyebrow>FREQUENTLY ASKED QUESTIONS</SectionEyebrow>
                <h2
                  id="faq-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] text-forge-ink leading-[1.1] mb-4"
                >
                  You have questions.{' '}
                  <br />
                  <span className="text-forge-blue">We have answers.</span>
                </h2>
                <p className="text-base sm:text-lg text-forge-secondary max-w-xl">
                  Here are some of the most common questions we get from founders and business owners.
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-2 text-[10px] uppercase tracking-widest text-forge-subtle font-bold pt-2">
                <span className="w-[2px] h-3 bg-forge-border" aria-hidden="true" />
                <span>CLEAR ANSWERS. CONFIDENT DECISIONS.</span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7">
              <FAQList faqs={homeFaqs} variant="cards" numbered />
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5 flex flex-col justify-between pt-6 lg:pt-12 lg:pl-6">
              <div className="max-w-sm mb-12 bg-white/75 backdrop-blur-[3px] rounded-2xl p-5 sm:p-6 border border-white/60">
                <div className="w-[2px] h-6 bg-forge-blue mb-4" aria-hidden="true" />
                <blockquote className="font-display font-medium text-2xl sm:text-3xl text-forge-ink leading-snug mb-4">
                  "A clear process leads to a better experience for everyone."
                </blockquote>
                <p className="text-xs font-bold uppercase tracking-widest text-forge-subtle">
                  — FORTEX FORGE
                </p>
              </div>

              <div className="pt-4 lg:pt-16">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Still Have a Question? <span aria-hidden="true">↗</span>
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          8. FINAL CTA (READY TO BUILD)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-20 sm:py-28 lg:py-32 border-t border-[#D6E1EF] overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #D8E4EC 0%, #E1EBF2 42%, #EEF2F6 78%, #E7ECF2 100%)',
        }}
        id="contact"
        aria-labelledby="final-cta-heading"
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
                <SectionEyebrow className="mb-0">READY TO BUILD</SectionEyebrow>
                <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-widest text-forge-muted font-semibold">
                  Better Brands · Brighter Opportunities
                </span>
              </div>

              <h2
                id="final-cta-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.035em] text-forge-ink leading-[1.07] mb-6"
              >
                Clarity isn&apos;t a luxury.{' '}
                <br />
                <span className="text-forge-blue">It&apos;s a growth tool.</span>
              </h2>

              <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-9">
                Let&apos;s build a brand that attracts the right clients, builds trust and creates real opportunities for your business.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10 sm:mb-12">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Let&apos;s Talk <span aria-hidden="true">↗</span>
                </ButtonLink>
                <ButtonLink to="/work" variant="ghost" size="lg" className="bg-white/90 backdrop-blur-sm">
                  View Our Work
                </ButtonLink>
              </div>

              <div className="pt-7 border-t border-[#CFDCEB] flex flex-wrap sm:flex-nowrap items-center gap-x-4 xl:gap-x-5 gap-y-3">
                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="users" className="w-4 h-4 text-forge-ink/80 shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    Strategy-Led Approach
                  </span>
                </div>

                <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="shield" className="w-4 h-4 text-forge-ink/80 shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    Proven Results
                  </span>
                </div>

                <div className="hidden sm:block w-px h-4 bg-[#CFDCEB] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 shrink-0">
                  <ForgeIcon name="chart" className="w-4 h-4 text-forge-ink/80 shrink-0" />
                  <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.05em] text-forge-ink whitespace-nowrap">
                    A Partner In Your Growth
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FinalCtaShowcase />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
