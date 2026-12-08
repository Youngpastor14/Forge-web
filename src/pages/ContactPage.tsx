import { useState, useEffect, useRef, type FormEvent } from 'react'
import { useFormspree } from '@/hooks/useFormspree'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import FinalCtaShowcase from '@/components/ui/FinalCtaShowcase'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { CONTACT_EMAIL, DELIVERY_TIMELINE } from '@/data/brand'

// ─── ContactPage ──────────────────────────────────────────────────────────────
// Unified Apple-grade editorial showcase & conversion architecture:
//   1. Hero              — Original sunlit studio photography + L->R obsidian ticker
//   2. What Happens Next — Hairline 5-step roadmap + single Studio Assurance bar
//   3. Project Diagnostic— 12-col sticky editorial workbench + 3-step Formspree brief
//   4. Direct Channels   — Email (with copy), WhatsApp & LinkedIn channel cards
//   5. Closing Decision  — Blended sky-slate FinalCtaShowcase + direct conversion CTAs
// ─────────────────────────────────────────────────────────────────────────────

const CONTACT_TICKER_ITEMS = [
  '24H RESPONSE',
  '30-MIN STRATEGY CALL',
  'NDA PROTECTED',
  'CLEAR SCOPE & ROADMAP',
  'BUILT FOR FOUNDERS',
] as const

type BillingCurrency = 'NGN' | 'USD'

interface BudgetTier {
  id: '50k-100k' | '100k-500k' | '500k-1m' | '1m-5m' | '5m-plus' | 'discuss'
  ngnLabel: string
  usdLabel: string
  sub: string
}

function detectPreferredCurrency(): BillingCurrency {
  if (typeof window === 'undefined') return 'USD'
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    const lang = (navigator.language || '').toLowerCase()
    const langs = (navigator.languages || []).map((l) => l.toLowerCase())

    const isNigeriaLocale =
      tz === 'Africa/Lagos' ||
      lang.endsWith('-ng') ||
      langs.some((l) => l.endsWith('-ng'))

    return isNigeriaLocale ? 'NGN' : 'USD'
  } catch {
    return 'USD'
  }
}

interface FormState {
  fullName: string
  workEmail: string
  phone: string
  companyName: string
  website: string
  businessType: string
  scopes: string[]
  primaryBarrier: string
  projectNotes: string
  currency: BillingCurrency
  budgetRange: BudgetTier['id']
  launchWindow: string
}

function createInitialForm(): FormState {
  return {
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    website: '',
    businessType: '',
    scopes: [],
    primaryBarrier: '',
    projectNotes: '',
    currency: detectPreferredCurrency(),
    budgetRange: '500k-1m',
    launchWindow: '6-8-weeks',
  }
}

const SCOPE_OPTIONS = [
  { id: 'brand-strategy', label: 'Brand Strategy & Positioning' },
  { id: 'visual-identity', label: 'Visual Identity & System' },
  { id: 'web-design', label: 'Website Design & Development' },
  { id: 'complete-brand-web', label: 'Complete Brand + Web System' },
  { id: 'rebranding', label: 'Rebranding & Evolution' },
]

const BARRIER_OPTIONS = [
  { value: 'low-conversion', label: 'Low conversion & trust' },
  { value: 'outdated-brand', label: 'Outdated brand identity' },
  { value: 'unclear-positioning', label: 'Unclear market positioning' },
  { value: 'scaling', label: 'Scaling into new markets or capital raise' },
  { value: 'other', label: 'Other complex growth challenge' },
]

const BUDGET_TIERS: BudgetTier[] = [
  {
    id: '50k-100k',
    ngnLabel: '₦50k – ₦100k',
    usdLabel: '$500 – $1,000',
    sub: 'Starter Brand Identity Basics',
  },
  {
    id: '100k-500k',
    ngnLabel: '₦100k – ₦500k',
    usdLabel: '$1,000 – $3,500',
    sub: 'Focused Identity or Landing Site',
  },
  {
    id: '500k-1m',
    ngnLabel: '₦500k – ₦1M',
    usdLabel: '$3,500 – $7,500',
    sub: 'Full Visual Identity & Website',
  },
  {
    id: '1m-5m',
    ngnLabel: '₦1M – ₦5M',
    usdLabel: '$7,500 – $20,000',
    sub: 'Complete Brand + Web System',
  },
  {
    id: '5m-plus',
    ngnLabel: '₦5M+',
    usdLabel: '$20,000+',
    sub: 'Enterprise Strategy & Flagship',
  },
  {
    id: 'discuss',
    ngnLabel: "Let's discuss scope",
    usdLabel: "Let's discuss scope",
    sub: 'Open advisory consultation',
  },
]

const LAUNCH_OPTIONS = [
  { id: '2-4-weeks', label: '2–4 Weeks' },
  { id: '6-8-weeks', label: DELIVERY_TIMELINE },
  { id: '2-3-months', label: '8+ Weeks' },
  { id: 'flexible', label: 'Flexible' },
]

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Submit Brief',
    desc: 'Complete the project diagnostic with your goals, context, and target launch window.',
  },
  {
    num: '02',
    title: 'Studio Review',
    desc: 'Our team audits your current brand and digital posture before we ever get on a call.',
  },
  {
    num: '03',
    title: '30-Minute Call',
    desc: 'A focused founder conversation on commercial priorities, friction points, and scope.',
  },
  {
    num: '04',
    title: 'Clear Proposal',
    desc: 'You receive an itemized scope, delivery timeline, and investment structure.',
  },
  {
    num: '05',
    title: 'Begin Work',
    desc: 'Once aligned on deliverables and kickoff milestones, our build sprint starts immediately.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(createInitialForm)
  const [currencyOverridden, setCurrencyOverridden] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | '_general', string>>>({})
  const [step, setStep] = useState<number>(1)
  const [submittedAgain, setSubmittedAgain] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const [formspreeState, submitToFormspree] = useFormspree('myekkzkz')

  const honeypotRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Contact | Fortex Forge'
  }, [])

  const scrollToDiagnostic = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      // Fallback handled cleanly by direct mailto link next to it
    }
  }

  const validate = (): boolean => {
    const e: typeof errors = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required.'
    if (!form.workEmail.trim()) e.workEmail = 'Work email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      e.workEmail = 'Enter a valid email address.'
    }
    if (!form.companyName.trim()) e.companyName = 'Company name is required.'
    if (form.scopes.length === 0) e.scopes = 'Select at least one area of interest.'
    if (!form.projectNotes.trim()) e.projectNotes = 'Please share a brief overview of your goals.'
    setErrors(e)

    if (Object.keys(e).length > 0) {
      if (e.fullName || e.workEmail || e.companyName) {
        setStep(1)
        setTimeout(() => {
          const firstErrField = document.querySelector<HTMLInputElement>(
            '#contact-fullname[aria-invalid="true"], #contact-email[aria-invalid="true"], #contact-company[aria-invalid="true"]'
          )
          firstErrField?.focus()
        }, 50)
      } else if (e.scopes || e.projectNotes) {
        setStep(2)
        setTimeout(() => {
          const firstErrField = document.querySelector<HTMLElement>(
            '#contact-notes[aria-invalid="true"], #contact-scopes-legend'
          )
          firstErrField?.focus()
        }, 50)
      }
      return false
    }
    return true
  }

  const handleStep1Next = () => {
    const e: typeof errors = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required.'
    if (!form.workEmail.trim()) e.workEmail = 'Work email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      e.workEmail = 'Enter a valid email address.'
    }
    if (!form.companyName.trim()) e.companyName = 'Company name is required.'

    if (Object.keys(e).length > 0) {
      setErrors((prev) => ({ ...prev, ...e }))
      setTimeout(() => {
        const first = document.querySelector<HTMLInputElement>(
          '#contact-fullname[aria-invalid="true"], #contact-email[aria-invalid="true"], #contact-company[aria-invalid="true"]'
        )
        first?.focus()
      }, 50)
      return
    }
    setStep(2)
  }

  const handleStep2Next = () => {
    const e: typeof errors = {}
    if (form.scopes.length === 0) e.scopes = 'Select at least one area of interest.'
    if (!form.projectNotes.trim()) e.projectNotes = 'Please share a brief overview of your goals.'

    if (Object.keys(e).length > 0) {
      setErrors((prev) => ({ ...prev, ...e }))
      setTimeout(() => {
        const first = document.querySelector<HTMLElement>(
          '#contact-notes[aria-invalid="true"], #contact-scopes-legend'
        )
        first?.focus()
      }, 50)
      return
    }
    setStep(3)
  }

  const toggleScope = (id: string) => {
    setForm((prev) => ({
      ...prev,
      scopes: prev.scopes.includes(id)
        ? prev.scopes.filter((s) => s !== id)
        : [...prev.scopes, id],
    }))
    if (errors.scopes) setErrors((prev) => ({ ...prev, scopes: undefined }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (honeypotRef.current?.value) return
    if (!validate()) return

    setSubmittedAgain(false)

    const selectedTier = BUDGET_TIERS.find((t) => t.id === form.budgetRange)
    const formattedBudget = selectedTier
      ? form.currency === 'NGN'
        ? `${selectedTier.ngnLabel} (NGN)`
        : `${selectedTier.usdLabel} (USD)`
      : form.budgetRange

    await submitToFormspree({
      _replyto: form.workEmail.trim(),
      _subject: `New Project Inquiry from ${form.fullName.trim()} — ${form.companyName.trim()}`,
      'Full Name': form.fullName.trim(),
      'Work Email': form.workEmail.trim(),
      Phone: form.phone.trim() || '(not provided)',
      Company: form.companyName.trim(),
      Website: form.website.trim() || '(not provided)',
      'Business Type': form.businessType || '(not specified)',
      Scope: form.scopes.join(', '),
      'Primary Barrier': form.primaryBarrier || '(not specified)',
      'Project Notes': form.projectNotes.trim(),
      Currency: form.currency,
      Budget: formattedBudget,
      'Launch Window': form.launchWindow,
    })
  }

  const inputClass = (hasError?: boolean) =>
    `w-full bg-forge-canvas border rounded-xl px-4 py-3 text-sm text-forge-ink placeholder:text-forge-muted focus:outline-none focus:ring-2 transition-all ${
      hasError
        ? 'border-status-error focus:border-status-error focus:ring-status-error/20'
        : 'border-forge-border focus:border-forge-blue focus:ring-forge-blue/15'
    }`

  const showSuccess = formspreeState.succeeded && !submittedAgain

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          01: HERO — ORIGINAL SUNLIT STUDIO SCENE + OBSIDIAN MARQUEE TICKER
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[720px] sm:min-h-[780px] lg:min-h-[700px] xl:min-h-[760px] 2xl:min-h-[820px] flex flex-col justify-between border-b border-forge-border overflow-hidden bg-white"
        aria-labelledby="contact-hero-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/assets/contact/01-hero-mobile.webp"
            alt=""
            className="lg:hidden w-full h-full object-cover object-bottom"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <img
            src="/assets/contact/01-hero.webp"
            alt=""
            className="hidden lg:block w-full h-full object-cover object-center"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          {/* Mobile upper-wall fade leaving desk, laptop, books & Fortex Forge mug clear */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 28%, rgba(255,255,255,0) 45%)',
            }}
          />
          {/* Desktop upper-left window scrim protecting wall art, books & mug */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 62% at 18% 30%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.68) 54%, rgba(255,255,255,0) 100%)',
            }}
          />
        </div>

        <div className="container-standard relative z-10 w-full flex-1 flex flex-col justify-start items-center lg:items-start text-center lg:text-left pt-8 sm:pt-11 lg:pt-12 xl:pt-14 pb-[22rem] sm:pb-[25rem] lg:pb-36">
          <div className="max-w-md lg:max-w-[435px] xl:max-w-[465px] w-full flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow tone="blue" center className="lg:justify-start lg:text-left mb-2.5 sm:mb-3">
                LET&apos;S TALK
              </SectionEyebrow>
            </div>

            <h1
              id="contact-hero-heading"
              className="hero-enter-2 font-display text-[2rem] sm:text-5xl lg:text-[3rem] xl:text-[3.35rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.07] mb-3.5 sm:mb-4 text-balance"
            >
              Good ideas deserve a{' '}
              <span className="text-forge-blue">conversation.</span>
            </h1>

            <p className="hero-enter-3 text-[13.5px] sm:text-base lg:text-[17px] text-forge-secondary max-w-[335px] sm:max-w-md lg:max-w-[405px] mb-5 sm:mb-7 leading-relaxed">
              Whether you are launching something new, rebranding for scale, or exploring next steps—share a brief and let&apos;s chart the clearest path forward.
            </p>

            <div className="hero-enter-4 flex flex-nowrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={scrollToDiagnostic}
                className="px-4 py-2.5 text-xs sm:text-sm sm:px-6 sm:py-3.5 whitespace-nowrap"
              >
                Start a Project <span aria-hidden="true">↓</span>
              </Button>
              <ButtonAnchor
                href="#channels"
                variant="ghost"
                size="md"
                className="bg-white/95 backdrop-blur-sm px-4 py-2.5 text-xs sm:text-sm sm:px-6 sm:py-3.5 whitespace-nowrap"
              >
                Direct Channels
              </ButtonAnchor>
            </div>
          </div>
        </div>

        {/* High-Contrast Anchored Obsidian Marquee */}
        <div
          className="relative z-10 w-full bg-forge-ink text-white border-t border-white/10 py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee-ltr">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
                {CONTACT_TICKER_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8 sm:gap-12">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/80 whitespace-nowrap">
                      {item}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-forge-blue shrink-0" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02: WHAT HAPPENS NEXT — HAIRLINE 5-STEP ROADMAP + STUDIO ASSURANCE
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="process"
        className="py-20 sm:py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="what-happens-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  WHAT HAPPENS NEXT
                </SectionEyebrow>
                <h2
                  id="what-happens-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
                >
                  A clear process. From conversation to{' '}
                  <span className="text-forge-blue">progress.</span>
                </h2>
              </div>
              <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
                No guesswork and no endless back-and-forth—just a focused cadence designed to respect your time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-forge-border rounded-2xl bg-forge-surface overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-forge-border">
              {PROCESS_STEPS.map((s) => (
                <div
                  key={s.num}
                  className="p-6 sm:p-7 flex flex-col justify-between bg-forge-surface hover:bg-forge-canvas transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-forge-blue tabular-nums">
                        STEP {s.num}
                      </span>
                      <span className="w-6 h-[2px] bg-forge-border" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-forge-ink mb-2">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-6 bg-forge-canvas rounded-xl border border-forge-border p-5 sm:px-7 sm:py-5 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x divide-forge-border">
              <div className="flex items-center gap-3.5 md:pr-6">
                <div className="w-9 h-9 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0">
                  <ForgeIcon name="zap" className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-display font-bold text-forge-ink block leading-snug">
                    24-Hour Response
                  </span>
                  <span className="text-xs text-forge-muted block">
                    Reviewed within one business day.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 md:px-6 pt-4 md:pt-0 border-t md:border-t-0 border-forge-border">
                <div className="w-9 h-9 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0">
                  <ForgeIcon name="shield" className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-display font-bold text-forge-ink block leading-snug">
                    Confidential &amp; NDA-Ready
                  </span>
                  <span className="text-xs text-forge-muted block">
                    Every project brief stays private.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-forge-border">
                <div className="w-9 h-9 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0">
                  <ForgeIcon name="users" className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-display font-bold text-forge-ink block leading-snug">
                    Founder-Led Discovery
                  </span>
                  <span className="text-xs text-forge-muted block">
                    Direct senior thinking from day one.
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03: PROJECT DIAGNOSTIC — 12-COL STICKY EDITORIAL WORKBENCH
      ════════════════════════════════════════════════════════════════════ */}
      <section
        ref={formRef}
        id="diagnostic"
        className="py-20 sm:py-28 bg-forge-surface border-b border-forge-border"
        aria-labelledby="diagnostic-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Context Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  PROJECT DIAGNOSTIC
                </SectionEyebrow>
                <h2
                  id="diagnostic-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-forge-ink leading-[1.1] tracking-[-0.025em] mb-4"
                >
                  Tell us about your{' '}
                  <span className="text-forge-blue">project.</span>
                </h2>
                <p className="text-sm sm:text-base text-forge-secondary leading-relaxed">
                  A structured 3-step brief so we arrive at our first call with sharp diagnostic recommendations already prepared.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-forge-border">
                <div className="flex items-start gap-3.5 pt-2">
                  <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border flex items-center justify-center text-forge-blue shrink-0">
                    <ForgeIcon name="clock" className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Takes 3–5 minutes</h3>
                    <p className="text-xs text-forge-secondary mt-0.5 leading-relaxed">
                      Three focused steps—zero redundant agency questionnaires.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border flex items-center justify-center text-forge-blue shrink-0">
                    <ForgeIcon name="shield" className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Protected under NDA</h3>
                    <p className="text-xs text-forge-secondary mt-0.5 leading-relaxed">
                      All proprietary concepts and launch plans stay strictly confidential.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border flex items-center justify-center text-forge-blue shrink-0">
                    <ForgeIcon name="target" className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Tailored roadmap</h3>
                    <p className="text-xs text-forge-secondary mt-0.5 leading-relaxed">
                      We match your business stage to the cleanest scope, sequence, and timeline.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block rounded-2xl overflow-hidden border border-forge-border shadow-card aspect-[16/10] bg-forge-canvas">
                <img
                  src="/assets/contact/03-project-diagnostic.webp"
                  alt="Basalt architectural study block alongside Strategy, Design, Technology, and Impact volumes"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Interactive Diagnostic Card */}
            <div className="lg:col-span-7">
              <div className="bg-forge-canvas rounded-2xl border border-forge-border p-7 sm:p-10 shadow-elevated">
                <input
                  ref={honeypotRef}
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="sr-only"
                />

                {showSuccess ? (
                  <div className="text-center py-12" role="status" aria-live="polite">
                    <div className="w-14 h-14 rounded-2xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mx-auto mb-6 border border-forge-blue/15">
                      <ForgeIcon name="check" className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-forge-ink mb-2">
                      Project brief received.
                    </h3>
                    <p className="text-sm text-forge-secondary max-w-md mx-auto mb-7 leading-relaxed">
                      Thank you for sharing your brief. We review every submission within 24 hours and will follow up with next steps and a 30-minute call link.
                    </p>
                    <Button
                      type="button"
                      variant="inverse"
                      size="sm"
                      onClick={() => {
                        setForm(createInitialForm())
                        setCurrencyOverridden(false)
                        setStep(1)
                        setErrors({})
                        setSubmittedAgain(true)
                      }}
                    >
                      Submit Another Brief
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="p-4 rounded-xl bg-status-error/5 border border-status-error/30 text-xs text-status-error"
                      >
                        <p className="font-semibold mb-1">Please complete the required fields:</p>
                        <ul className="list-disc list-inside space-y-0.5">
                          {errors.fullName && <li>{errors.fullName}</li>}
                          {errors.workEmail && <li>{errors.workEmail}</li>}
                          {errors.companyName && <li>{errors.companyName}</li>}
                          {errors.scopes && <li>{errors.scopes}</li>}
                          {errors.projectNotes && <li>{errors.projectNotes}</li>}
                        </ul>
                      </div>
                    )}

                    {/* Precision Segmented Progress Bar (Zero-Pill) */}
                    <div className="pb-6 border-b border-forge-border">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs uppercase tracking-wider font-bold text-forge-blue tabular-nums">
                            STEP {step} OF 3
                          </span>
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            {[1, 2, 3].map((s) => (
                              <div
                                key={s}
                                className={`h-1.5 w-8 rounded-sm transition-colors duration-300 ${
                                  s <= step ? 'bg-forge-blue' : 'bg-forge-border'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="hidden sm:inline font-mono text-[10px] font-bold tracking-wider text-forge-muted uppercase">
                            Clarity
                          </span>
                          <span className="font-display font-extrabold text-lg text-forge-blue tabular-nums">
                            {step === 1 ? '33%' : step === 2 ? '66%' : '100%'}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display font-bold text-2xl text-forge-ink tracking-[-0.02em]">
                        {step === 1 && "Let's start with the basics."}
                        {step === 2 && 'What are you looking to achieve?'}
                        {step === 3 && 'Budget & launch expectations.'}
                      </h3>
                      <p className="text-xs sm:text-sm text-forge-secondary mt-1">
                        {step === 1 && 'Help us get to know you and your company.'}
                        {step === 2 && 'Select the disciplines and goals closest to what you need.'}
                        {step === 3 && 'Share the investment and timeline range you are working within.'}
                      </p>
                    </div>

                    {step === 1 && (
                      <div key="step-1" className="space-y-5 animate-fade-up">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="contact-fullname" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Full Name *
                            </label>
                            <input
                              id="contact-fullname"
                              type="text"
                              required
                              aria-required="true"
                              aria-invalid={Boolean(errors.fullName)}
                              aria-describedby={errors.fullName ? 'contact-fullname-err' : undefined}
                              value={form.fullName}
                              onChange={(e) => {
                                setForm({ ...form, fullName: e.target.value })
                                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }))
                              }}
                              placeholder="Your full name"
                              className={inputClass(Boolean(errors.fullName))}
                            />
                            {errors.fullName && (
                              <p id="contact-fullname-err" role="alert" className="text-xs text-status-error mt-1">
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Work Email *
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              aria-required="true"
                              aria-invalid={Boolean(errors.workEmail)}
                              aria-describedby={errors.workEmail ? 'contact-email-err' : undefined}
                              value={form.workEmail}
                              onChange={(e) => {
                                setForm({ ...form, workEmail: e.target.value })
                                if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }))
                              }}
                              placeholder="you@company.com"
                              className={inputClass(Boolean(errors.workEmail))}
                            />
                            {errors.workEmail && (
                              <p id="contact-email-err" role="alert" className="text-xs text-status-error mt-1">
                                {errors.workEmail}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="contact-company" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Company Name *
                            </label>
                            <input
                              id="contact-company"
                              type="text"
                              required
                              aria-required="true"
                              aria-invalid={Boolean(errors.companyName)}
                              aria-describedby={errors.companyName ? 'contact-company-err' : undefined}
                              value={form.companyName}
                              onChange={(e) => {
                                setForm({ ...form, companyName: e.target.value })
                                if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }))
                              }}
                              placeholder="Your company name"
                              className={inputClass(Boolean(errors.companyName))}
                            />
                            {errors.companyName && (
                              <p id="contact-company-err" role="alert" className="text-xs text-status-error mt-1">
                                {errors.companyName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Phone / WhatsApp
                            </label>
                            <input
                              id="contact-phone"
                              type="tel"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="+234 or international"
                              className={inputClass()}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="contact-website" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Website (if live)
                            </label>
                            <input
                              id="contact-website"
                              type="text"
                              value={form.website}
                              onChange={(e) => setForm({ ...form, website: e.target.value })}
                              placeholder="https://"
                              className={inputClass()}
                            />
                          </div>

                          <div>
                            <label htmlFor="contact-businesstype" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Company Stage
                            </label>
                            <select
                              id="contact-businesstype"
                              value={form.businessType}
                              onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                              className={inputClass()}
                            >
                              <option value="">Select your stage</option>
                              <option value="early-stage">Early-Stage Startup</option>
                              <option value="scaling">Growing / Scaling Business</option>
                              <option value="established">Established Enterprise</option>
                              <option value="rebrand">Executive Rebrand / Evolution</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-forge-border">
                          <span className="text-xs text-forge-muted font-medium">
                            Next: Step 2 — Scope &amp; Objectives
                          </span>
                          <Button type="button" variant="primary" size="md" onClick={handleStep1Next}>
                            Continue <span aria-hidden="true">→</span>
                          </Button>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div key="step-2" className="space-y-6 animate-fade-up">
                        <div role="group" aria-labelledby="contact-scopes-legend">
                          <div id="contact-scopes-legend" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-3">
                            Services Needed (select all that apply) *
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {SCOPE_OPTIONS.map((opt) => {
                              const active = form.scopes.includes(opt.id)
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => toggleScope(opt.id)}
                                  aria-pressed={active}
                                  className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-left flex items-center justify-between gap-3 ${
                                    active
                                      ? 'bg-forge-blue-soft text-forge-ink border-forge-blue shadow-subtle'
                                      : 'bg-forge-canvas text-forge-secondary border-forge-border hover:border-forge-ink/35 hover:text-forge-ink'
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  <span
                                    className={`w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                                      active
                                        ? 'bg-forge-blue border-forge-blue text-white'
                                        : 'border-forge-border bg-forge-surface'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {active && <ForgeIcon name="check" className="w-3 h-3" />}
                                  </span>
                                </button>
                              )
                            })}
                          </div>
                          {errors.scopes && (
                            <p id="contact-scopes-err" role="alert" className="text-xs text-status-error mt-2">
                              {errors.scopes}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contact-barrier" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                            Primary Commercial Challenge
                          </label>
                          <select
                            id="contact-barrier"
                            value={form.primaryBarrier}
                            onChange={(e) => setForm({ ...form, primaryBarrier: e.target.value })}
                            className={inputClass()}
                          >
                            <option value="">Select primary bottleneck...</option>
                            {BARRIER_OPTIONS.map((b) => (
                              <option key={b.value} value={b.value}>{b.label}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="contact-notes" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                            What are you looking to achieve? *
                          </label>
                          <textarea
                            id="contact-notes"
                            required
                            aria-required="true"
                            aria-invalid={Boolean(errors.projectNotes)}
                            aria-describedby={errors.projectNotes ? 'contact-notes-err' : undefined}
                            rows={4}
                            value={form.projectNotes}
                            onChange={(e) => {
                              setForm({ ...form, projectNotes: e.target.value })
                              if (errors.projectNotes) setErrors((prev) => ({ ...prev, projectNotes: undefined }))
                            }}
                            placeholder="Share a brief overview of your goals, timeline drivers, or what isn't working today..."
                            className={inputClass(Boolean(errors.projectNotes))}
                          />
                          {errors.projectNotes && (
                            <p id="contact-notes-err" role="alert" className="text-xs text-status-error mt-1">
                              {errors.projectNotes}
                            </p>
                          )}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-forge-border">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-xs font-semibold text-forge-muted hover:text-forge-ink transition-colors"
                          >
                            ← Back to Step 1
                          </button>
                          <Button type="button" variant="primary" size="md" onClick={handleStep2Next}>
                            Continue <span aria-hidden="true">→</span>
                          </Button>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div key="step-3" className="space-y-6 animate-fade-up">
                        <fieldset>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                            <div>
                              <legend className="block text-xs font-bold uppercase tracking-wider text-forge-ink">
                                Anticipated Investment Range
                              </legend>
                              <p className="text-xs text-forge-muted mt-1">
                                {currencyOverridden
                                  ? form.currency === 'NGN'
                                    ? 'Showing Nigerian Naira (₦) pricing — switch to USD ($) anytime.'
                                    : 'Showing US Dollar ($) value equivalents — switch to NGN (₦) anytime.'
                                  : form.currency === 'NGN'
                                    ? 'Auto-selected Nigeria (₦) for your region — switch to USD ($) anytime.'
                                    : 'Auto-selected international USD ($) — switch to NGN (₦) anytime.'}
                              </p>
                            </div>

                            {/* Segmented Currency Switcher */}
                            <div
                              role="group"
                              aria-label="Preferred billing currency"
                              className="inline-flex items-center p-1 rounded-lg bg-forge-surface border border-forge-border self-start sm:self-auto shrink-0"
                            >
                              {(['NGN', 'USD'] as const).map((curr) => {
                                const active = form.currency === curr
                                return (
                                  <button
                                    key={curr}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => {
                                      setForm((prev) => ({ ...prev, currency: curr }))
                                      setCurrencyOverridden(true)
                                    }}
                                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                                      active
                                        ? 'bg-white text-forge-ink shadow-subtle border border-forge-border/80'
                                        : 'text-forge-muted hover:text-forge-ink border border-transparent'
                                    }`}
                                  >
                                    <span className="font-mono">{curr === 'NGN' ? '₦' : '$'}</span>
                                    <span>{curr}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-3">
                            {BUDGET_TIERS.map((tier) => {
                              const label = form.currency === 'NGN' ? tier.ngnLabel : tier.usdLabel
                              const active = form.budgetRange === tier.id
                              return (
                                <label
                                  key={tier.id}
                                  className={`p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                                    active
                                      ? 'border-forge-blue bg-forge-blue-soft shadow-subtle'
                                      : 'border-forge-border bg-forge-canvas hover:border-forge-ink/35'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="font-display font-bold text-[13.5px] sm:text-sm text-forge-ink tabular-nums">
                                      {label}
                                    </span>
                                    <input
                                      type="radio"
                                      name="budget"
                                      value={tier.id}
                                      checked={active}
                                      onChange={() => setForm({ ...form, budgetRange: tier.id })}
                                      className="text-forge-blue focus:ring-forge-blue shrink-0"
                                    />
                                  </div>
                                  <span className="text-[11.5px] sm:text-xs text-forge-muted">{tier.sub}</span>
                                </label>
                              )
                            })}
                          </div>
                          <p className="text-[11px] text-forge-subtle mt-2.5">
                            We accept local transfers in NGN alongside international settlements in USD, GBP, and EUR.
                          </p>
                        </fieldset>

                        <fieldset>
                          <legend className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-3">
                            Target Launch Window
                          </legend>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {LAUNCH_OPTIONS.map((l) => (
                              <button
                                key={l.id}
                                type="button"
                                aria-pressed={form.launchWindow === l.id}
                                onClick={() => setForm({ ...form, launchWindow: l.id })}
                                className={`p-3 rounded-xl border text-xs font-semibold transition-all whitespace-nowrap ${
                                  form.launchWindow === l.id
                                    ? 'bg-forge-ink text-white border-forge-ink shadow-subtle'
                                    : 'bg-forge-canvas text-forge-ink border-forge-border hover:border-forge-ink/35'
                                }`}
                              >
                                {l.label}
                              </button>
                            ))}
                          </div>
                        </fieldset>

                        <div className="flex justify-between items-center pt-4 border-t border-forge-border flex-wrap gap-4">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="text-xs font-semibold text-forge-muted hover:text-forge-ink transition-colors"
                          >
                            ← Back to Step 2
                          </button>
                          <Button type="submit" variant="primary" size="lg" loading={formspreeState.submitting}>
                            {formspreeState.submitting ? 'Sending Brief…' : 'Submit Diagnostic Brief ↗'}
                          </Button>
                        </div>

                        {formspreeState.errors.length > 0 && (
                          <div className="mt-4 p-4 rounded-xl bg-status-error/5 border border-status-error/30 text-xs text-status-error" role="alert">
                            {formspreeState.errors.map((err, i) => (
                              <p key={i}>{err.message}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04: DIRECT CHANNELS — CLEAN ARCHITECTURAL CHANNEL DIRECTORY
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="channels"
        className="py-20 sm:py-24 bg-forge-canvas border-b border-forge-border"
        aria-labelledby="other-ways-heading"
      >
        <div className="container-standard">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <SectionEyebrow tone="blue" className="mb-3">
                  DIRECT CHANNELS
                </SectionEyebrow>
                <h2
                  id="other-ways-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] leading-[1.12]"
                >
                  Prefer a different way to{' '}
                  <span className="text-forge-blue">connect?</span>
                </h2>
              </div>
              <p className="text-forge-secondary text-sm sm:text-base max-w-md leading-relaxed">
                Reach us directly on the channel that moves fastest for your team. Replies go out Monday to Friday within 24 hours.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Email Card (with one-click copy) */}
              <div className="p-7 rounded-2xl bg-forge-surface border border-forge-border shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-5 border border-forge-blue/15">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-lg text-forge-ink mb-1.5">Email</h3>
                  <p className="text-sm text-forge-secondary leading-relaxed mb-4">
                    Send an RFP, project background, or direct inquiry straight to the studio desk.
                  </p>
                  <span className="font-mono text-xs font-bold text-forge-blue block mb-6">
                    {CONTACT_EMAIL}
                  </span>
                </div>

                <div className="pt-4 border-t border-forge-border flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forge-ink hover:text-forge-blue transition-colors"
                  >
                    Send Email <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-xs font-mono font-semibold text-forge-muted hover:text-forge-blue transition-colors"
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy Address'}
                  </button>
                </div>
              </div>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/2347068811791"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-7 rounded-2xl bg-forge-surface border border-forge-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-standard ease-forge flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-5 border border-forge-blue/15">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-lg text-forge-ink mb-1.5 group-hover:text-forge-blue transition-colors">
                    WhatsApp
                  </h3>
                  <p className="text-sm text-forge-secondary leading-relaxed mb-4">
                    Prefer a direct message or voice note to check availability and scope fit?
                  </p>
                  <span className="font-mono text-xs font-bold text-forge-blue block mb-6">
                    Fast Studio Replies
                  </span>
                </div>

                <div className="pt-4 border-t border-forge-border flex items-center justify-between text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                  <span>Chat on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/company/fortexforge/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-7 rounded-2xl bg-forge-surface border border-forge-border shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-standard ease-forge flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-5 border border-forge-blue/15">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-lg text-forge-ink mb-1.5 group-hover:text-forge-blue transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-sm text-forge-secondary leading-relaxed mb-4">
                    Connect with our studio team, follow recent launches, or reach out professionally.
                  </p>
                  <span className="font-mono text-xs font-bold text-forge-blue block mb-6">
                    /company/fortexforge
                  </span>
                </div>

                <div className="pt-4 border-t border-forge-border flex items-center justify-between text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                  <span>View Company Page</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05: CLOSING DECISION — OFFICIAL MONUMENT SHOWCASE
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-[#E6EDF4] py-20 lg:py-24"
        aria-labelledby="closing-thought-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 48%, rgba(21,87,255,0.08) 0%, rgba(255,255,255,0.4) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="container-standard relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <SectionEyebrow tone="blue">FINAL THOUGHT</SectionEyebrow>
              </Reveal>

              <Reveal delay={60}>
                <h2
                  id="closing-thought-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] text-forge-ink leading-[1.1]"
                >
                  If you&apos;re still reading this, you know your brand is{' '}
                  <span className="text-forge-blue">costing you deals.</span>
                </h2>
              </Reveal>

              <Reveal delay={100}>
                <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-lg">
                  The only question is how much longer you let unclear positioning hold back capable work. Start with a 3-minute diagnostic brief today.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Button variant="primary" size="lg" onClick={scrollToDiagnostic}>
                    Start Your Project <span aria-hidden="true">↑</span>
                  </Button>
                  <ButtonAnchor
                    href={`mailto:${CONTACT_EMAIL}`}
                    variant="ghost"
                    size="lg"
                    className="bg-white/90"
                  >
                    Email Us Directly
                  </ButtonAnchor>
                </div>
              </Reveal>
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
