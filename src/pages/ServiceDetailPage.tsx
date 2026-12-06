import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonAnchor, ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { useFormspree } from '@/hooks/useFormspree'
import { SERVICE_DISCIPLINES, getServiceBySlug, type ServiceDiscipline } from '@/data/services'
import { CONTACT_EMAIL, FOUNDER } from '@/data/brand'

// ─── ServiceDetailPage ─────────────────────────────────────────────────────────
// Dedicated sub-page for each service discipline (/services/:slug).
// Lets visitors review full deliverables, process, and submit a tailored
// enquiry for that specific service directly without leaving context.
// ──────────────────────────────────────────────────────────────────────────────

interface EnquiryFormState {
  fullName: string
  workEmail: string
  phone: string
  companyName: string
  timelinePreference: string
  projectNotes: string
}

function ServiceEnquiryForm({ service }: { service: ServiceDiscipline }) {
  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    timelinePreference: 'Ready within 2 weeks',
    projectNotes: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({})
  const [dismissedSuccess, setDismissedSuccess] = useState(false)
  const [formspreeState, submitToFormspree] = useFormspree('myekkzkz')
  const honeypotRef = useRef<HTMLInputElement>(null)

  const validate = (): boolean => {
    const next: typeof errors = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required.'
    if (!form.workEmail.trim()) {
      next.workEmail = 'Work email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      next.workEmail = 'Enter a valid email address.'
    }
    if (!form.companyName.trim()) next.companyName = 'Company or brand name is required.'
    if (!form.projectNotes.trim()) {
      next.projectNotes = 'Please share a brief note about your goals.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (honeypotRef.current?.value) return
    if (!validate()) return

    setDismissedSuccess(false)
    await submitToFormspree({
      _replyto: form.workEmail.trim(),
      _subject: `Service Enquiry [${service.name} · From ${service.price}] — ${form.fullName.trim()}`,
      Service: `${service.name} (Starting from ${service.price})`,
      'Full Name': form.fullName.trim(),
      'Work Email': form.workEmail.trim(),
      Phone: form.phone.trim() || '(not provided)',
      Company: form.companyName.trim(),
      'Preferred Start Window': form.timelinePreference,
      'Project Notes': form.projectNotes.trim(),
    })
  }

  const handleResetSuccess = () => {
    setDismissedSuccess(true)
    setForm({
      fullName: '',
      workEmail: '',
      phone: '',
      companyName: '',
      timelinePreference: 'Ready within 2 weeks',
      projectNotes: '',
    })
    setErrors({})
  }

  if (formspreeState.succeeded && !dismissedSuccess) {
    return (
      <div className="rounded-2xl border border-[#DCE4EF] bg-white p-8 sm:p-10 shadow-[0_18px_48px_-24px_rgba(13,17,23,0.08)] text-center">
        <div className="w-12 h-12 rounded-full bg-forge-blue-soft text-forge-blue flex items-center justify-center mx-auto mb-5">
          <ForgeIcon name="check" className="w-6 h-6" />
        </div>
        <SectionEyebrow center tone="blue">ENQUIRY RECEIVED</SectionEyebrow>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.02em] mb-3">
          We&apos;ve received your {service.name} brief.
        </h3>
        <p className="text-sm sm:text-base text-forge-secondary max-w-md mx-auto leading-relaxed mb-8">
          Thank you for reaching out. We&apos;ll review your project details and reply within 24 hours with a tailored roadmap and next steps.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="inverse" size="md" onClick={handleResetSuccess}>
            Send Another Enquiry
          </Button>
          <ButtonLink to="/services" variant="ghost" size="md">
            Browse All Services
          </ButtonLink>
        </div>
      </div>
    )
  }

  const inputClass = (hasError?: boolean) =>
    `w-full bg-[#FAFBFD] border rounded-xl px-4 py-3 text-sm text-forge-ink placeholder:text-forge-muted focus:bg-white focus:outline-none focus:ring-2 transition-all ${
      hasError
        ? 'border-status-error focus:border-status-error focus:ring-status-error/20'
        : 'border-[#DCE4EF] focus:border-forge-blue focus:ring-forge-blue/15'
    }`

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#DCE4EF] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_18px_48px_-24px_rgba(13,17,23,0.08)]"
    >
      {/* Selected Discipline Header inside Form */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-forge-border">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-blue block">
            SELECTED SERVICE
          </span>
          <span className="font-display text-base sm:text-lg font-bold text-forge-ink">
            {service.name}
          </span>
        </div>
        <div className="text-left sm:text-right">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
            {service.priceLabel.toUpperCase()}
          </span>
          <span className="font-display text-base sm:text-lg font-bold text-forge-ink tabular-nums">
            {service.price}
          </span>
        </div>
      </div>

      {/* Honeypot anti-spam field */}
      <input
        ref={honeypotRef}
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {formspreeState.errors.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-status-error/30 bg-status-error/5 px-4 py-3 text-sm text-status-error"
        >
          {formspreeState.errors[0]?.message ?? 'Something went wrong. Please try again or email us directly.'}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="service-enquiry-name" className="label-base">
            Full Name <span className="text-forge-blue">*</span>
          </label>
          <input
            id="service-enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }))
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }))
            }}
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="service-enquiry-email" className="label-base">
            Work Email <span className="text-forge-blue">*</span>
          </label>
          <input
            id="service-enquiry-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.workEmail}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, workEmail: e.target.value }))
              if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }))
            }}
            aria-invalid={Boolean(errors.workEmail)}
            className={inputClass(Boolean(errors.workEmail))}
          />
          {errors.workEmail && <p className="error-text">{errors.workEmail}</p>}
        </div>

        <div>
          <label htmlFor="service-enquiry-company" className="label-base">
            Company or Brand Name <span className="text-forge-blue">*</span>
          </label>
          <input
            id="service-enquiry-company"
            type="text"
            autoComplete="organization"
            placeholder="Your company name"
            value={form.companyName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, companyName: e.target.value }))
              if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }))
            }}
            aria-invalid={Boolean(errors.companyName)}
            className={inputClass(Boolean(errors.companyName))}
          />
          {errors.companyName && <p className="error-text">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="service-enquiry-phone" className="label-base">
            Phone / WhatsApp <span className="text-forge-muted font-normal">(optional)</span>
          </label>
          <input
            id="service-enquiry-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 ..."
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className={inputClass(false)}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="service-enquiry-timeline" className="label-base">
          When are you looking to start?
        </label>
        <select
          id="service-enquiry-timeline"
          value={form.timelinePreference}
          onChange={(e) => setForm((prev) => ({ ...prev, timelinePreference: e.target.value }))}
          className={inputClass(false)}
        >
          <option value="Immediately">Immediately</option>
          <option value="Ready within 2 weeks">Ready within 2 weeks</option>
          <option value="Next 1–2 months">Next 1–2 months</option>
          <option value="Exploring options first">Exploring options first</option>
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="service-enquiry-notes" className="label-base">
          Tell us about your project &amp; goals <span className="text-forge-blue">*</span>
        </label>
        <textarea
          id="service-enquiry-notes"
          rows={4}
          placeholder={`What do you want ${service.name.toLowerCase()} to accomplish for your business?`}
          value={form.projectNotes}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, projectNotes: e.target.value }))
            if (errors.projectNotes) setErrors((prev) => ({ ...prev, projectNotes: undefined }))
          }}
          aria-invalid={Boolean(errors.projectNotes)}
          className={inputClass(Boolean(errors.projectNotes))}
        />
        {errors.projectNotes && <p className="error-text">{errors.projectNotes}</p>}
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-forge-border">
        <span className="text-xs text-forge-muted">
          Or email directly at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${service.name} Enquiry`)}`}
            className="font-semibold text-forge-ink hover:text-forge-blue underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
        </span>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={formspreeState.submitting}
          className="w-full sm:w-auto"
        >
          {formspreeState.submitting ? 'Sending Enquiry...' : `Enquire About ${service.name}`}{' '}
          {!formspreeState.submitting && <span aria-hidden="true">↗</span>}
        </Button>
      </div>
    </form>
  )
}

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = getServiceBySlug(slug)

  useEffect(() => {
    if (service) {
      document.title = `${service.name} — Services | Fortex Forge`
    }
  }, [service])

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F6F8FB] px-6 text-center py-20">
        <SectionEyebrow center tone="blue">404</SectionEyebrow>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forge-ink mb-3">
          Service not found.
        </h1>
        <p className="text-forge-secondary max-w-sm mb-8">
          That service page doesn&apos;t exist or the link may have moved. Explore our core services below.
        </p>
        <ButtonLink to="/services" variant="inverse">
          ← Back to Services
        </ButtonLink>
      </div>
    )
  }

  const otherServices = SERVICE_DISCIPLINES.filter((s) => s.id !== service.id)

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. SERVICE HERO — ORIGINAL STUDIO SCENE (DESKTOP FULL-BLEED + MOBILE FRAME)
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative py-10 sm:py-14 lg:py-24 lg:min-h-[760px] flex flex-col justify-center border-b border-forge-border overflow-hidden bg-[linear-gradient(180deg,#F6F8FB_0%,#EEF2F7_58%,#FFFFFF_100%)] lg:bg-white"
        id="hero"
        aria-labelledby="service-detail-heading"
      >
        {/* Studio Scene on Desktop */}
        {service.hasBuiltInLeftFade ? (
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            <ResponsiveImage
              desktopSrc={service.desktopHeroImg}
              mobileSrc={service.mobileHeroImg}
              alt=""
              className="w-full h-full object-cover object-center opacity-100"
              fetchPriority="high"
              loading="eager"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0.56) 54%, transparent 74%)',
              }}
            />
          </div>
        ) : (
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            <img
              src={service.desktopHeroImg}
              alt=""
              referrerPolicy="no-referrer"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-100"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.94) 8%, rgba(255,255,255,0.62) 18%, rgba(255,255,255,0.16) 28%, transparent 40%)',
              }}
            />
          </div>
        )}

        <div className="container-standard relative z-10 w-full">
          {/* Breadcrumb Trail */}
          <nav
            className="flex items-center gap-2 text-xs text-forge-muted mb-8"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-forge-ink transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-forge-ink transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-forge-ink font-semibold">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 lg:max-w-[460px] space-y-6">
              <div className="hero-enter-1 flex items-center gap-3">
                <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                  {service.indexNum}
                </span>
                <span className="w-6 h-px bg-[#D3DCE8]" aria-hidden="true" />
                <SectionEyebrow className="mb-0" tone="blue">
                  {service.eyebrow}
                </SectionEyebrow>
              </div>

              <h1
                id="service-detail-heading"
                className="hero-enter-2 font-display text-3xl sm:text-5xl lg:text-[3.1rem] font-bold tracking-[-0.03em] text-forge-ink leading-[1.08] text-balance"
              >
                {service.headlinePrefix}
                <span className="text-forge-blue">{service.headlineAccent}</span>
              </h1>

              <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary leading-relaxed">
                {service.extendedSummary}
              </p>

              <div className="hero-enter-4 flex flex-wrap items-center gap-4 pt-1">
                <ButtonAnchor href="#service-enquiry" variant="primary" size="lg">
                  Send an Enquiry <span aria-hidden="true">↓</span>
                </ButtonAnchor>
                <ButtonLink
                  to="/services"
                  variant="ghost"
                  size="lg"
                  className="bg-white/90 backdrop-blur-sm"
                >
                  ← All Services
                </ButtonLink>
              </div>

              {/* Crisp Single-Line Hairline Specs */}
              <div className="hero-enter-4 grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#D3DCE8]">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                    {service.priceLabel.toUpperCase()}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold text-forge-ink tabular-nums mt-0.5 block">
                    {service.price}
                  </span>
                </div>
                <div className="border-l border-[#D3DCE8] pl-4 sm:pl-6">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                    TIMELINE
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold text-forge-ink mt-0.5 block">
                    {service.timeline}
                  </span>
                </div>
                <div className="border-l border-[#D3DCE8] pl-4 sm:pl-6">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
                    FOCUS
                  </span>
                  <span className="font-display text-sm sm:text-base font-bold text-forge-ink mt-1 block leading-snug">
                    {service.focusTag}
                  </span>
                </div>
              </div>
            </div>

            {/* Original 16:9 Landscape Studio Scene Framed Unobstructed Below Copy */}
            <div className="lg:hidden">
              <div className="rounded-2xl overflow-hidden border border-[#DCE4EF] bg-white shadow-[0_18px_48px_-22px_rgba(13,17,23,0.12)] aspect-video">
                <img
                  src={service.mobileHeroImg}
                  alt={service.overviewImgAlt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className={`w-full h-full object-cover ${service.heroFocalClass}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. SCOPE, DELIVERABLES & WHO IT'S FOR
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 lg:py-28 bg-white border-b border-forge-border"
        aria-labelledby="service-scope-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Narrative & Ideal Fit */}
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionEyebrow tone="blue">WHAT IS INCLUDED</SectionEyebrow>
              <h2
                id="service-scope-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.03em] leading-[1.1] text-balance"
              >
                Everything required for{' '}
                <span className="text-forge-blue">{service.name.toLowerCase()}.</span>
              </h2>
              <p className="text-base text-forge-secondary leading-relaxed">
                {service.body}
              </p>

              <div className="pt-6 border-t border-forge-border">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-ink block mb-4">
                  IDEAL IF THIS SOUNDS LIKE YOU
                </span>
                <ul className="space-y-3">
                  {service.idealFor.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-forge-secondary leading-relaxed">
                      <ForgeIcon
                        name="check"
                        className="w-4 h-4 text-forge-blue shrink-0 mt-1"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Right: Detailed Deliverable Breakdown */}
            <Reveal delay={80} className="lg:col-span-7 space-y-8">
              <div className="divide-y divide-[#DCE4EF] border-y border-[#DCE4EF]">
                {service.deliverableDetails.map((item, idx) => (
                  <div
                    key={item.title}
                    className="py-6 flex items-start gap-4 sm:gap-6"
                  >
                    <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-forge-ink mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-forge-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="p-5 rounded-xl bg-[#FAFBFD] border border-[#DCE4EF] flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-forge-blue-soft text-forge-blue flex items-center justify-center shrink-0">
                      <ForgeIcon name={pillar.icon} className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-forge-ink">
                        {pillar.label}
                      </h4>
                      <p className="text-xs text-forge-secondary leading-relaxed mt-1">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. DELIVERY PROCESS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-20 lg:py-24 bg-[#FAFBFD] border-b border-forge-border"
        aria-labelledby="service-process-heading"
      >
        <div className="container-standard">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow tone="blue">HOW WE DELIVER</SectionEyebrow>
              <h2
                id="service-process-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.03em] leading-[1.1]"
              >
                From kickoff to launch in{' '}
                <span className="text-forge-blue">{service.timeline}.</span>
              </h2>
            </div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-forge-muted">
              STRUCTURED · TRANSPARENT · COLLABORATIVE
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.processSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 70}>
                <div className="h-full p-7 rounded-2xl bg-white border border-[#DCE4EF] shadow-[0_12px_30px_-20px_rgba(13,17,23,0.08)] flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums block mb-4">
                      PHASE {step.num}
                    </span>
                    <h3 className="font-display text-xl font-bold text-forge-ink mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-forge-secondary leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. DIRECT SERVICE ENQUIRY FORM
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="service-enquiry"
        className="py-20 lg:py-28 bg-[#F6F8FB] border-b border-forge-border scroll-mt-20"
        aria-labelledby="service-enquiry-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionEyebrow tone="blue">SEND AN ENQUIRY</SectionEyebrow>
              <h2
                id="service-enquiry-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.1] text-balance"
              >
                Ready to start{' '}
                <span className="text-forge-blue">{service.name.toLowerCase()}?</span>
              </h2>
              <p className="text-base text-forge-secondary leading-relaxed">
                Share a few details about your business and what you want to achieve. We review every brief within 24 hours and schedule a focused call before sending a fixed-scope proposal.
              </p>

              {/* High-Contrast Service Spec Summary Card */}
              <div className="rounded-2xl bg-[#0D1117] text-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5C8FFF]">
                    PACKAGE SUMMARY
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60">
                    {service.indexNum}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/55 block">
                      {service.priceLabel.toUpperCase()}
                    </span>
                    <span className="font-display text-xl font-bold text-white tabular-nums mt-0.5 block">
                      {service.price}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/55 block">
                      TIMELINE
                    </span>
                    <span className="font-display text-xl font-bold text-white mt-0.5 block">
                      {service.timeline}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-white/70 leading-relaxed pt-2 border-t border-white/10">
                  {service.deliverables}
                </p>

                {service.founderQuote && (
                  <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                    <img
                      src={FOUNDER.portraitSrc}
                      alt={FOUNDER.portraitAlt}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover object-top shrink-0 ring-1 ring-white/20"
                      loading="lazy"
                      decoding="async"
                    />
                    <p className="text-[11px] italic text-white/80 leading-snug">
                      “{service.founderQuote}”
                    </p>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <ServiceEnquiryForm key={service.id} service={service} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. EXPLORE OTHER SERVICES
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-16 lg:py-24 bg-white"
        aria-labelledby="other-services-heading"
      >
        <div className="container-standard">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow tone="blue">MORE DISCIPLINES</SectionEyebrow>
              <h2
                id="other-services-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]"
              >
                Explore other ways we work together.
              </h2>
            </div>
            <Link
              to="/services"
              className="font-mono text-xs font-bold uppercase tracking-widest text-forge-ink hover:text-forge-blue transition-colors"
            >
              View All Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.id}`}
                className="group rounded-2xl border border-[#DCE4EF] bg-[#FAFBFD] hover:bg-white hover:border-forge-blue/40 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-standard p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                      {other.indexNum}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted">
                      {other.timeline}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-forge-ink group-hover:text-forge-blue transition-colors">
                    {other.name}
                  </h3>
                  <p className="text-sm text-forge-secondary mt-2 leading-relaxed">
                    {other.tagline}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#DCE4EF] flex items-center justify-between">
                  <span className="font-display text-base font-bold text-forge-ink tabular-nums">
                    From {other.price}
                  </span>
                  <span className="text-sm font-bold text-forge-ink group-hover:text-forge-blue group-hover:translate-x-1 transition-all" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
