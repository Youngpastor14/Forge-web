import { useState, useEffect, useRef, type FormEvent } from 'react'
import { useFormspree } from '@/hooks/useFormspree'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Reveal from '@/components/ui/Reveal'
import MobileHeroStage from '@/components/ui/MobileHeroStage'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { CONTACT_EMAIL, DELIVERY_TIMELINE } from '@/data/brand'

// ─── ContactPage ──────────────────────────────────────────────────────────────
// Focused, deduplicated 5-step conversion flow:
//   1. Hero             — Clear value proposition + Scroll to Diagnostic / Channels
//   2. What Happens Next — 5-step engagement roadmap + single Studio Assurance card
//   3. Diagnostic Form  — Multi-step brief capture with form context notes
//   4. Other Channels   — Dedicated Email, WhatsApp & LinkedIn channel cards
//   5. Final Thought    — Direct closing decision + Email alternative
// ─────────────────────────────────────────────────────────────────────────────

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
  budgetRange: string
  launchWindow: string
}

const INITIAL: FormState = {
  fullName: '',
  workEmail: '',
  phone: '',
  companyName: '',
  website: '',
  businessType: '',
  scopes: [],
  primaryBarrier: '',
  projectNotes: '',
  budgetRange: '10k-25k',
  launchWindow: '6-8-weeks',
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

const BUDGET_OPTIONS = [
  { id: '5k-10k', label: '$5,000 – $10,000', sub: 'Focused Identity or Web Sprint' },
  { id: '10k-25k', label: '$10,000 – $25,000', sub: 'Complete Brand & Digital Platform' },
  { id: '25k-plus', label: '$25,000+', sub: 'Enterprise Strategy & Systems' },
  { id: 'discuss', label: "Let's discuss scope first", sub: 'Open advisory consultation' },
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
    title: 'Submit',
    desc: 'Fill out the project diagnostic form with a few details about your business and goals.',
  },
  {
    num: '02',
    title: 'We Review',
    desc: 'Our team carefully reviews your submission to understand your needs and objectives.',
  },
  {
    num: '03',
    title: '30-Minute Call',
    desc: 'We hop on a focused 30-minute call to discuss your goals, ask the right questions, and explore opportunities.',
  },
  {
    num: '04',
    title: 'Proposal',
    desc: "You'll receive a clear, customized proposal with the recommended scope, timeline and investment.",
  },
  {
    num: '05',
    title: 'Decide',
    desc: "You take your time, ask any final questions, and when you're ready, we get to work.",
  },
]

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | '_general', string>>>({})
  const [step, setStep] = useState<number>(1)

  const [formspreeState, submitToFormspree] = useFormspree('myekkzkz')

  const honeypotRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (formspreeState.succeeded) {
      setForm(INITIAL)
      setStep(1)
      setErrors({})
    }
  }, [formspreeState.succeeded])

  const scrollToDiagnostic = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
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
    if (!form.projectNotes.trim()) e.projectNotes = 'Please tell us a bit about what you want to achieve.'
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
    if (!form.projectNotes.trim()) e.projectNotes = 'Please tell us a bit about what you want to achieve.'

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
      Budget: form.budgetRange,
      'Launch Window': form.launchWindow,
    })
  }

  const inputClass = (hasError?: boolean) =>
    `w-full bg-forge-canvas border rounded-xl px-4 py-3 text-sm text-forge-ink placeholder:text-forge-muted focus:outline-none focus:ring-1 transition-all ${
      hasError
        ? 'border-status-error focus:border-status-error focus:ring-status-error'
        : 'border-forge-border focus:border-forge-blue focus:ring-forge-blue'
    }`

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          01: CONTACT HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-8 sm:py-12 lg:py-28 bg-forge-canvas border-b border-forge-border overflow-hidden min-h-0 lg:min-h-[780px] flex flex-col justify-center"
        aria-labelledby="contact-hero-heading"
      >
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/contact/01-hero.webp"
            mobileSrc="/assets/contact/01-hero-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-right-bottom mix-blend-multiply opacity-100"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent w-1/2 pointer-events-none" />
        </div>

        <div className="container-wide relative z-10 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="max-w-2xl flex flex-col items-center lg:items-start">
            <div className="hero-enter-1">
              <SectionEyebrow center className="lg:justify-start lg:text-left">LET'S TALK</SectionEyebrow>
            </div>

            <h1
              id="contact-hero-heading"
              className="hero-enter-2 font-display text-4xl sm:text-5xl lg:text-[62px] font-bold text-forge-ink tracking-[-0.035em] leading-[1.06] mb-5 sm:mb-6"
            >
              Good ideas<br />
              deserve a <span className="text-forge-blue">conversation.</span>
            </h1>

            <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-7 sm:mb-10 mx-auto lg:mx-0">
              Whether you're ready to start, have a question, or just want to explore an idea, we're here for it.
            </p>

            <div className="hero-enter-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button variant="primary" size="lg" onClick={scrollToDiagnostic}>
                Start a Project <span aria-hidden="true">↗</span>
              </Button>
              <ButtonAnchor href="#channels" variant="ghost" size="lg" className="bg-white/85 backdrop-blur-sm">
                Other Ways to Connect <span aria-hidden="true">↓</span>
              </ButtonAnchor>
            </div>
          </div>

          <MobileHeroStage variant="conversation" className="mt-6" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02: WHAT HAPPENS NEXT (Single Studio Assurance Card)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 lg:py-20 bg-forge-canvas border-b border-forge-border overflow-hidden min-h-0 lg:min-h-[1080px] flex flex-col justify-between"
        aria-labelledby="what-happens-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/contact/02-what-happens-next.webp"
            mobileSrc="/assets/contact/02-what-happens-next-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-center opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-wide relative z-10 w-full mb-auto">
          <div className="max-w-xl mb-8 lg:mb-0 bg-white/78 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 border border-white/60">
            <SectionEyebrow>WHAT HAPPENS NEXT</SectionEyebrow>
            <h2
              id="what-happens-heading"
              className="text-4xl sm:text-5xl font-display font-bold text-forge-ink tracking-[-0.03em] leading-[1.12] mb-4"
            >
              A clear process.{' '}
              <br />
              From conversation to <span className="text-forge-blue">progress.</span>
            </h2>
            <p className="text-sm sm:text-base text-forge-secondary leading-relaxed">
              No guesswork. No endless back and forth. Just a straightforward process designed to respect your time and get things moving.
            </p>
          </div>

          <div className="hidden lg:block h-48 xl:h-60 2xl:h-68" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 pt-6 lg:pt-0 mb-10 lg:mb-12">
            {PROCESS_STEPS.map((s, idx) => (
              <Reveal key={s.num} delay={idx * 65} className="space-y-1.5 bg-white/78 lg:bg-white/65 backdrop-blur-[3px] rounded-xl p-4 border border-white/60">
                <span className="font-display text-4xl lg:text-[42px] font-extrabold text-forge-subtle block leading-none mb-2 tabular-nums">
                  {s.num}
                </span>
                <h3 className="font-display font-bold text-lg lg:text-xl text-forge-ink">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed">
                  {s.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Single Studio Assurance Strip */}
        <div className="container-wide relative z-10 w-full mt-auto">
          <div className="bg-forge-canvas rounded-xl p-5 sm:p-6 lg:px-8 border border-forge-border shadow-card flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0 border border-forge-blue/15">
                <ForgeIcon name="shield" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-forge-ink leading-snug">A Better Way to Start</h3>
                <p className="text-xs text-forge-secondary">We keep the process simple, transparent and professional from the very first conversation.</p>
              </div>
            </div>

            <div className="hidden lg:block w-px h-10 bg-forge-border shrink-0" aria-hidden="true" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 w-full lg:w-auto">
              <div className="flex items-start gap-3">
                <ForgeIcon name="zap" className="w-5 h-5 text-forge-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-forge-ink block leading-snug">Fast responses</span>
                  <span className="text-[11px] text-forge-muted block">No long wait times.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ForgeIcon name="shield" className="w-5 h-5 text-forge-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-forge-ink block leading-snug">Confidential &amp; secure</span>
                  <span className="text-[11px] text-forge-muted block">Your information is safe with us.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ForgeIcon name="users" className="w-5 h-5 text-forge-blue shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs sm:text-sm font-bold text-forge-ink block leading-snug">Built for founders</span>
                  <span className="text-[11px] text-forge-muted block">From idea to execution.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03: PROJECT DIAGNOSTIC FORM
      ════════════════════════════════════════════════════════════════════ */}
      <section
        ref={formRef}
        className="relative py-16 sm:py-24 lg:py-28 bg-forge-canvas border-b border-forge-border overflow-hidden min-h-0 lg:min-h-[960px] flex flex-col justify-between"
        id="diagnostic"
        aria-labelledby="diagnostic-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/contact/03-project-diagnostic.webp"
            mobileSrc="/assets/contact/03-project-diagnostic-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-center opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-wide relative z-10 w-full mb-auto">
          <SectionEyebrow className="mb-8 lg:mb-12">PROJECT DIAGNOSTIC</SectionEyebrow>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-8">
            <div className="w-full lg:max-w-[360px] xl:max-w-[400px] shrink-0 bg-white/78 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 border border-white/60">
              <h2
                id="diagnostic-heading"
                className="text-4xl sm:text-5xl font-display font-bold text-forge-ink leading-[1.08] mb-6 tracking-[-0.03em]"
              >
                Tell us about <br />
                your <span className="text-forge-blue">project.</span>
              </h2>
              <p className="text-sm sm:text-base text-forge-secondary leading-relaxed mb-8">
                A few questions to help us understand your business, your goals, and how we can create the most impact together.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/95 border border-forge-border flex items-center justify-center text-forge-ink shrink-0 shadow-subtle">
                    <ForgeIcon name="clock" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Takes 3–5 minutes</h3>
                    <p className="text-xs text-forge-secondary">A short, focused form designed to get straight to the point.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/95 border border-forge-border flex items-center justify-center text-forge-ink shrink-0 shadow-subtle">
                    <ForgeIcon name="shield" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Protected under NDA</h3>
                    <p className="text-xs text-forge-secondary">All proprietary details and early product plans stay confidential.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/95 border border-forge-border flex items-center justify-center text-forge-ink shrink-0 shadow-subtle">
                    <ForgeIcon name="target" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-forge-ink">Tailored roadmap</h3>
                    <p className="text-xs text-forge-secondary">The more context you share, the sharper our consultation recommendations.</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 lg:pt-10 select-none hidden lg:block">
                <div className="font-serif italic text-2xl xl:text-3xl text-forge-muted leading-tight">
                  Same<br />mission.<br />Different<br />conversations.
                </div>
                <div className="w-8 h-[2px] bg-forge-blue -rotate-12 mt-3" aria-hidden="true" />
              </div>
            </div>

            <div className="w-full lg:max-w-[580px] xl:max-w-[640px] shrink-0 lg:ml-auto">
              <div className="bg-forge-canvas rounded-2xl border border-forge-border p-7 sm:p-10 shadow-elevated">
                <input
                  ref={honeypotRef}
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="sr-only"
                />

                {formspreeState.succeeded ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-forge-blue-soft text-forge-blue flex items-center justify-center mx-auto mb-6">
                      <ForgeIcon name="check" className="w-7 h-7" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-forge-ink mb-2">Brief received.</h3>
                    <p className="text-sm text-forge-secondary max-w-md mx-auto mb-6 leading-relaxed">
                      Thank you for submitting your project diagnostic. We review every brief within 24 hours and will reach out with recommendations.
                    </p>
                    <ButtonAnchor href="/contact" variant="inverse" size="sm">
                      Submit Another Brief
                    </ButtonAnchor>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="p-4 rounded-xl bg-status-error/5 border border-status-error/30 text-xs text-status-error"
                      >
                        <p className="font-semibold mb-1">Please correct the following fields:</p>
                        <ul className="list-disc list-inside space-y-0.5">
                          {errors.fullName && <li>{errors.fullName}</li>}
                          {errors.workEmail && <li>{errors.workEmail}</li>}
                          {errors.companyName && <li>{errors.companyName}</li>}
                          {errors.scopes && <li>{errors.scopes}</li>}
                          {errors.projectNotes && <li>{errors.projectNotes}</li>}
                        </ul>
                      </div>
                    )}

                    <div className="pb-6 border-b border-forge-border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs uppercase tracking-wider font-bold text-forge-blue tabular-nums">
                            STEP {step} OF 3
                          </span>
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            {[1, 2, 3].map((s) => (
                              <div
                                key={s}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                  s <= step ? 'w-8 bg-forge-blue' : 'w-8 bg-forge-border'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="text-right flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold tracking-wider text-forge-subtle">PROJECT CLARITY</span>
                          <span className="font-display font-extrabold text-xl text-forge-blue tabular-nums">
                            {step === 1 ? '33%' : step === 2 ? '66%' : '100%'}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-display font-bold text-2xl text-forge-ink tracking-tight">
                        {step === 1 && "Let's start with the basics."}
                        {step === 2 && 'What are you looking to achieve?'}
                        {step === 3 && 'Budget & timeline expectations.'}
                      </h3>
                      <p className="text-xs text-forge-secondary mt-1">
                        {step === 1 && 'Help us get to know you and your business.'}
                        {step === 2 && 'Select the services and challenges that match your goals.'}
                        {step === 3 && 'Help us calibrate our scope recommendations to your reality.'}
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
                              placeholder="Your name"
                              className={inputClass(Boolean(errors.fullName))}
                            />
                            {errors.fullName && <p id="contact-fullname-err" role="alert" className="text-xs text-status-error mt-1">{errors.fullName}</p>}
                          </div>
                          <div>
                            <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Work Email Address *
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
                            {errors.workEmail && <p id="contact-email-err" role="alert" className="text-xs text-status-error mt-1">{errors.workEmail}</p>}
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
                            {errors.companyName && <p id="contact-company-err" role="alert" className="text-xs text-status-error mt-1">{errors.companyName}</p>}
                          </div>
                          <div>
                            <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Phone Number
                            </label>
                            <input
                              id="contact-phone"
                              type="tel"
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="e.g. 07068811791"
                              className={inputClass()}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="contact-website" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                              Website (if available)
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
                              What best describes your business?
                            </label>
                            <select
                              id="contact-businesstype"
                              value={form.businessType}
                              onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                              className={inputClass()}
                            >
                              <option value="">Select an option</option>
                              <option value="early-stage">Early-Stage Startup</option>
                              <option value="scaling">Growing / Venture-Backed Scaleup</option>
                              <option value="established">Established Mid-Sized Enterprise</option>
                              <option value="rebrand">Executive Rebrand / Transformation</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                          <span className="text-xs text-forge-secondary font-medium">Next: Step 2 — Scope &amp; Objectives</span>
                          <Button type="button" variant="primary" size="md" onClick={handleStep1Next}>
                            Next Step <span aria-hidden="true">→</span>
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
                          <div className="flex flex-wrap gap-2.5">
                            {SCOPE_OPTIONS.map((opt) => {
                              const active = form.scopes.includes(opt.id)
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => toggleScope(opt.id)}
                                  aria-pressed={active}
                                  className={`px-4 py-2.5 rounded-full text-xs font-semibold border transition-all whitespace-nowrap ${
                                    active
                                      ? 'bg-forge-blue text-white border-forge-blue shadow-subtle'
                                      : 'bg-forge-canvas text-forge-ink border-forge-border hover:border-forge-ink/40'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              )
                            })}
                          </div>
                          {errors.scopes && <p id="contact-scopes-err" role="alert" className="text-xs text-status-error mt-2">{errors.scopes}</p>}
                        </div>

                        <div>
                          <label htmlFor="contact-barrier" className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-2">
                            What is your primary commercial hurdle right now?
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
                            placeholder="Share a bit about your goals, challenges, or what you have in mind..."
                            className={inputClass(Boolean(errors.projectNotes))}
                          />
                          {errors.projectNotes && <p id="contact-notes-err" role="alert" className="text-xs text-status-error mt-1">{errors.projectNotes}</p>}
                        </div>

                        <div className="flex justify-between items-center pt-4">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-xs font-bold text-forge-muted hover:text-forge-ink"
                          >
                            ← Back
                          </button>
                          <Button type="button" variant="primary" size="md" onClick={handleStep2Next}>
                            Next Step <span aria-hidden="true">→</span>
                          </Button>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div key="step-3" className="space-y-6 animate-fade-up">
                        <fieldset>
                          <legend className="block text-xs font-bold uppercase tracking-wider text-forge-ink mb-3">
                            Anticipated Investment Range
                          </legend>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {BUDGET_OPTIONS.map((b) => (
                              <label
                                key={b.id}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                                  form.budgetRange === b.id
                                    ? 'border-forge-blue bg-forge-blue-soft shadow-subtle'
                                    : 'border-forge-border bg-forge-canvas hover:border-forge-ink/30'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-display font-bold text-sm text-forge-ink">{b.label}</span>
                                  <input
                                    type="radio"
                                    name="budget"
                                    value={b.id}
                                    checked={form.budgetRange === b.id}
                                    onChange={() => setForm({ ...form, budgetRange: b.id })}
                                    className="text-forge-blue focus:ring-forge-blue"
                                  />
                                </div>
                                <span className="text-xs text-forge-muted">{b.sub}</span>
                              </label>
                            ))}
                          </div>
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
                                    ? 'bg-forge-blue text-white border-forge-blue shadow-subtle'
                                    : 'bg-forge-canvas text-forge-ink border-forge-border hover:border-forge-ink/30'
                                }`}
                              >
                                {l.label}
                              </button>
                            ))}
                          </div>
                        </fieldset>

                        <div className="flex justify-between items-center pt-4 flex-wrap gap-4">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="text-xs font-bold text-forge-muted hover:text-forge-ink"
                          >
                            ← Back
                          </button>
                          <Button type="submit" variant="primary" size="lg" loading={formspreeState.submitting}>
                            {formspreeState.submitting ? 'Sending…' : 'Submit Diagnostic Brief ↗'}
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
          04: OTHER WAYS TO REACH US (Dedicated Channel Cards)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="channels"
        className="relative py-16 sm:py-24 lg:py-28 bg-forge-canvas border-b border-forge-border overflow-hidden min-h-0 lg:min-h-[820px] flex flex-col justify-center"
        aria-labelledby="other-ways-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/contact/04-alternative-contact.webp"
            mobileSrc="/assets/contact/04-alternative-contact-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-bottom lg:object-right-bottom opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-wide relative z-10 w-full">
          <SectionEyebrow className="mb-10 lg:mb-12">OTHER WAYS TO REACH US</SectionEyebrow>

          <div className="max-w-2xl mb-12 bg-white/78 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 border border-white/60">
            <h2
              id="other-ways-heading"
              className="text-4xl sm:text-5xl font-display font-bold text-forge-ink tracking-[-0.03em] leading-tight mb-4"
            >
              Prefer a different <br />
              <span className="text-forge-blue">way to connect?</span>
            </h2>
            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed">
              We're available on multiple channels. Choose what works best for you — we respond within 24 hours (Mon – Fri).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
            <div className="p-6 rounded-xl bg-white/95 backdrop-blur-sm border border-forge-border shadow-card flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg text-forge-ink mb-1">Email</h3>
                <p className="text-xs text-forge-secondary leading-relaxed mb-4">
                  Send us a detailed message and we'll get back to you.
                </p>
                <span className="font-mono text-xs font-bold text-forge-blue block mb-6">{CONTACT_EMAIL}</span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forge-ink hover:text-forge-blue transition-colors"
              >
                Send an Email <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="p-6 rounded-xl bg-white/95 backdrop-blur-sm border border-forge-border shadow-card flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg text-forge-ink mb-1">WhatsApp</h3>
                <p className="text-xs text-forge-secondary leading-relaxed mb-4">
                  Prefer a direct chat? Message us on WhatsApp.
                </p>
                <span className="font-mono text-xs font-bold text-forge-blue block mb-6">Quick responses</span>
              </div>
              <a
                href="https://wa.me/2347068811791"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forge-ink hover:text-forge-blue transition-colors"
              >
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="p-6 rounded-xl bg-white/95 backdrop-blur-sm border border-forge-border shadow-card flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-forge-blue-soft text-forge-blue flex items-center justify-center mb-4">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-lg text-forge-ink mb-1">LinkedIn</h3>
                <p className="text-xs text-forge-secondary leading-relaxed mb-4">
                  Let's connect professionally and talk about opportunities.
                </p>
                <span className="font-mono text-xs font-bold text-forge-blue block mb-6">fortexforge</span>
              </div>
              <a
                href="https://www.linkedin.com/company/fortexforge/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forge-ink hover:text-forge-blue transition-colors"
              >
                View Company Page <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05: FINAL THOUGHT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-16 sm:py-24 lg:py-28 bg-forge-canvas border-t border-forge-border overflow-hidden min-h-0 lg:min-h-[820px] flex flex-col justify-center"
        aria-labelledby="closing-thought-heading"
      >
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ResponsiveImage
            desktopSrc="/assets/contact/05-closing.webp"
            mobileSrc="/assets/contact/05-closing-mobile.webp"
            alt=""
            className="w-full h-full object-cover object-bottom lg:object-right-bottom opacity-100"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="container-wide relative z-10 w-full">
          <SectionEyebrow className="mb-10 lg:mb-12">FINAL THOUGHT</SectionEyebrow>

          <div className="max-w-xl lg:max-w-2xl bg-white/78 backdrop-blur-[3px] rounded-2xl p-5 sm:p-7 lg:p-8 border border-white/60">
            <h2
              id="closing-thought-heading"
              className="text-4xl sm:text-5xl lg:text-[56px] font-display font-bold text-forge-ink tracking-[-0.035em] leading-[1.08] mb-6"
            >
              If you're still reading this, you already know your brand is{' '}
              <span className="text-forge-blue">costing you deals.</span>
            </h2>

            <p className="text-base sm:text-lg text-forge-secondary leading-relaxed max-w-xl mb-10">
              The only question is how much longer you're going to let it.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" onClick={scrollToDiagnostic}>
                Start Your Project <span aria-hidden="true">↗</span>
              </Button>
              <ButtonAnchor href={`mailto:${CONTACT_EMAIL}`} variant="ghost" size="lg" className="bg-white/85 backdrop-blur-sm">
                Email Us Directly
              </ButtonAnchor>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
