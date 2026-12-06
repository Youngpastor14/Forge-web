import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProjectBySlug, projects } from '@/data/projects'
import { CONTACT_EMAIL, FOUNDER } from '@/data/brand'
import { useFormspree } from '@/hooks/useFormspree'
import type { CaseStudyStep, Project, ProjectGalleryItem } from '@/types/content'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import MetricCard from '@/components/ui/MetricCard'
import Reveal from '@/components/ui/Reveal'
import { Button, ButtonAnchor, ButtonLink } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'
import { ProjectVisualBoard } from '@/components/work/ProjectVisualBoards'

// ─── WorkDetailPage — Dedicated Case Study Sub-Page (/work/:slug) ─────────────
// Unified Apple-grade editorial case study template matching ServiceDetailPage:
//   1. Hero           — Breadcrumb, spec bar, proportioned visual stage, CTAs
//   2. Phased Dossier — Interactive 4-phase transformation stepper (when populated)
//   3. Narrative      — Non-redundant Challenge / Approach / Deliverables / Outcome
//   4. Visual System  — Balanced gallery of distinct brand artifacts
//   5. Proof & Quote  — Quantified results metrics & client endorsement
//   6. Project Enquiry— Pre-tagged inline brief form powered by Formspree
//   7. More Work      — 3-card sibling case study navigator
// ─────────────────────────────────────────────────────────────────────────────

const ENQUIRY_SCOPE_OPTIONS = [
  'Complete Brand + Web',
  'Brand Strategy',
  'Brand Identity',
  'Website Design & Dev',
  'Campaign & Art Direction',
  'Product & UI Design',
] as const

type EnquiryScopeOption = (typeof ENQUIRY_SCOPE_OPTIONS)[number]

function resolveDefaultScope(project: Project): EnquiryScopeOption {
  const label = (project.servicesLabel ?? '').toLowerCase()
  if (project.id === 'haven' || (project.categories.includes('Identity') && project.categories.includes('Website'))) {
    return 'Complete Brand + Web'
  }
  if (label.includes('campaign') || label.includes('art direction')) {
    return 'Campaign & Art Direction'
  }
  if (label.includes('product ui') || project.categories.includes('Product')) {
    return 'Product & UI Design'
  }
  if (project.categories.includes('Website')) {
    return 'Website Design & Dev'
  }
  if (project.categories.includes('Identity')) {
    return 'Brand Identity'
  }
  return 'Brand Strategy'
}

interface ProjectEnquiryState {
  fullName: string
  workEmail: string
  companyName: string
  desiredScope: EnquiryScopeOption
  projectNotes: string
}

function ProjectEnquiryForm({
  projectTitle,
  clientName,
  servicesLabel,
  defaultScope,
}: {
  projectTitle: string
  clientName: string
  servicesLabel?: string
  defaultScope: EnquiryScopeOption
}) {
  const [form, setForm] = useState<ProjectEnquiryState>({
    fullName: '',
    workEmail: '',
    companyName: '',
    desiredScope: defaultScope,
    projectNotes: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectEnquiryState, string>>>({})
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
      next.projectNotes = 'Please share a brief note about your project.'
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
      _subject: `Case Study Enquiry [Inspired by ${clientName}] — ${form.fullName.trim()}`,
      'Reference Case Study': `${clientName} (${projectTitle})`,
      'Full Name': form.fullName.trim(),
      'Work Email': form.workEmail.trim(),
      Company: form.companyName.trim(),
      'Desired Scope': form.desiredScope,
      'Project Brief': form.projectNotes.trim(),
    })
  }

  const handleResetSuccess = () => {
    setDismissedSuccess(true)
    setForm({
      fullName: '',
      workEmail: '',
      companyName: '',
      desiredScope: defaultScope,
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
        <SectionEyebrow center tone="blue">BRIEF RECEIVED</SectionEyebrow>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.02em] mb-3">
          We&apos;ve received your enquiry.
        </h3>
        <p className="text-sm sm:text-base text-forge-secondary max-w-md mx-auto leading-relaxed mb-8">
          Thank you for reaching out with {clientName} as your benchmark. We&apos;ll review your brief and reply within 24 hours with a tailored scope recommendation.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="inverse" size="md" onClick={handleResetSuccess}>
            Send Another Note
          </Button>
          <ButtonLink to="/work" variant="ghost" size="md">
            Browse More Work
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
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-forge-border">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-blue block">
            PROJECT BENCHMARK
          </span>
          <span className="font-display text-base sm:text-lg font-bold text-forge-ink">
            Inspired by {clientName}
          </span>
        </div>
        {servicesLabel && (
          <div className="text-left sm:text-right">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block">
              ENGAGEMENT SCOPE
            </span>
            <span className="text-xs sm:text-sm font-semibold text-forge-ink">
              {servicesLabel}
            </span>
          </div>
        )}
      </div>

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
          <label htmlFor="work-enquiry-name" className="label-base">
            Full Name <span className="text-forge-blue">*</span>
          </label>
          <input
            id="work-enquiry-name"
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
          <label htmlFor="work-enquiry-email" className="label-base">
            Work Email <span className="text-forge-blue">*</span>
          </label>
          <input
            id="work-enquiry-email"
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
          <label htmlFor="work-enquiry-company" className="label-base">
            Company or Brand Name <span className="text-forge-blue">*</span>
          </label>
          <input
            id="work-enquiry-company"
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
          <label htmlFor="work-enquiry-scope" className="label-base">
            What do you need?
          </label>
          <select
            id="work-enquiry-scope"
            value={form.desiredScope}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, desiredScope: e.target.value as EnquiryScopeOption }))
            }
            className={inputClass(false)}
          >
            {ENQUIRY_SCOPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="work-enquiry-notes" className="label-base">
          Tell us about your brand &amp; goals <span className="text-forge-blue">*</span>
        </label>
        <textarea
          id="work-enquiry-notes"
          rows={4}
          placeholder={`Share what you want to build and what drew you to the ${clientName} case study...`}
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
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project Enquiry (Ref: ${clientName})`)}`}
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
          {formspreeState.submitting ? 'Sending Brief...' : 'Start a Similar Project'}{' '}
          {!formspreeState.submitting && <span aria-hidden="true">↗</span>}
        </Button>
      </div>
    </form>
  )
}

function CaseStudyPhases({ steps }: { steps: CaseStudyStep[] }) {
  const [activeStep, setActiveStep] = useState(0)
  const panel = steps[activeStep] || steps[0]

  return (
    <section
      className="py-20 lg:py-24 bg-[#FAFBFD] border-b border-forge-border"
      aria-labelledby="cs-phases-heading"
    >
      <div className="container-standard">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <SectionEyebrow tone="blue">TRANSFORMATION BREAKDOWN</SectionEyebrow>
            <h2
              id="cs-phases-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.03em] leading-[1.1]"
            >
              From fragmented touchpoints to{' '}
              <span className="text-forge-blue">category authority.</span>
            </h2>
          </div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-forge-muted tabular-nums">
            {String(steps.length).padStart(2, '0')} PHASES · STRATEGY TO LAUNCH
          </span>
        </Reveal>

        <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#DCE4EF] shadow-[0_18px_48px_-24px_rgba(13,17,23,0.08)]">
          <div
            key={activeStep}
            id={`step-panel-${activeStep}`}
            role="tabpanel"
            aria-labelledby={`step-tab-${activeStep}`}
            className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-[#DCE4EF]"
          >
            <div className="lg:col-span-5 grid grid-cols-3 gap-4 sm:gap-6 border-b lg:border-b-0 lg:border-r border-[#DCE4EF] pb-6 lg:pb-0 lg:pr-8">
              {panel.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-forge-ink tracking-tight tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs text-forge-muted mt-1 leading-snug">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-blue mb-2 block tabular-nums">
                {panel.num} · {panel.label.toUpperCase()}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-forge-ink mb-2.5">
                {panel.title}
              </h3>
              <p className="text-sm sm:text-base text-forge-secondary leading-relaxed">
                {panel.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6">
            <div
              role="tablist"
              aria-label="Case study phases"
              className="flex items-center gap-5 sm:gap-9 text-xs sm:text-sm font-medium overflow-x-auto py-1"
            >
              {steps.map((step, idx) => (
                <button
                  key={step.num}
                  id={`step-tab-${idx}`}
                  role="tab"
                  aria-selected={activeStep === idx}
                  aria-controls={`step-panel-${idx}`}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center gap-2 pb-2 min-h-[44px] whitespace-nowrap relative transition-colors ${
                    activeStep === idx ? 'text-forge-ink font-semibold' : 'text-forge-muted hover:text-forge-ink'
                  }`}
                >
                  <span className={`font-mono tabular-nums ${activeStep === idx ? 'text-forge-blue font-bold' : ''}`}>
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                  {activeStep === idx && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-forge-blue" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-4">
              <button
                type="button"
                onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                aria-label="Previous step"
                className="w-10 h-10 rounded-full border border-[#DCE4EF] flex items-center justify-center text-forge-ink bg-white hover:bg-[#F6F8FB] transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                aria-label="Next step"
                className="w-10 h-10 rounded-full bg-[#0D1117] text-white flex items-center justify-center hover:bg-forge-blue transition-colors"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function GalleryCard({ item, delay }: { item: ProjectGalleryItem; delay: number }) {
  return (
    <Reveal delay={delay} className="flex">
      <figure className="rounded-2xl overflow-hidden border border-[#DCE4EF] bg-white shadow-[0_12px_30px_-20px_rgba(13,17,23,0.08)] flex flex-col w-full">
        <div className="w-full bg-[#F6F8FB] overflow-hidden">
          {item.boardId ? (
            <ProjectVisualBoard boardId={item.boardId} />
          ) : item.src ? (
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto block"
              loading="lazy"
              decoding="async"
            />
          ) : null}
        </div>
        {item.caption && (
          <figcaption className="px-6 py-4 text-xs sm:text-sm text-forge-secondary bg-white border-t border-[#DCE4EF] leading-relaxed flex-1">
            {item.caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  )
}

export default function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProjectBySlug(slug)

  useEffect(() => {
    if (project) {
      document.title = `${project.client} — Case Study | Fortex Forge`
    }
  }, [project])

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F6F8FB] px-6 text-center py-20">
        <SectionEyebrow center tone="blue">404</SectionEyebrow>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forge-ink mb-3">
          Project not found.
        </h1>
        <p className="text-forge-secondary max-w-sm mb-8">
          That case study doesn&apos;t exist or the URL may have moved. Browse all our published work below.
        </p>
        <ButtonLink to="/work" variant="inverse">
          ← Back to Work
        </ButtonLink>
      </div>
    )
  }

  const projectIndex = projects.findIndex((p) => p.id === project.id)
  const indexFormatted = String((projectIndex >= 0 ? projectIndex : 0) + 1).padStart(2, '0')
  const siblingProjects = projects.filter((p) => p.id !== project.id).slice(0, 3)

  const hasSteps = Array.isArray(project.caseStudySteps) && project.caseStudySteps.length > 0
  const hasMeta = Boolean(project.industry || project.servicesLabel || project.timeline || project.year)
  const hasSummary = Boolean(project.summary)
  // Avoid duplicating challenge / approach / outcome prose when interactive phase stepper renders them
  const hasProblem = !hasSteps && Boolean(project.problem)
  const hasApproach = !hasSteps && Boolean(project.approach)
  const hasOutcome = !hasSteps && Boolean(project.outcome)
  const hasDeliverables = Array.isArray(project.deliverableHighlights) && project.deliverableHighlights.length > 0
  const hasMetrics = Array.isArray(project.metrics) && project.metrics.length > 0
  const hasTestimonial = Boolean(project.testimonial)
  const gallery = project.gallery ?? []
  const hasGallery = gallery.length > 0

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. CASE STUDY HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="pt-10 sm:pt-14 pb-16 lg:pb-20 bg-[linear-gradient(180deg,#F6F8FB_0%,#EEF2F7_62%,#FFFFFF_100%)] border-b border-forge-border"
        aria-labelledby="case-study-hero-heading"
      >
        <div className="container-standard">
          {/* Editorial Title Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 lg:mb-12">
            <div className="lg:col-span-8 space-y-5">
              <div className="hero-enter-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-bold tracking-widest text-forge-blue tabular-nums">
                  {indexFormatted}
                </span>
                <span className="w-6 h-px bg-[#D3DCE8]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-ink">
                  {project.client}
                </span>
                <span className="text-forge-muted" aria-hidden="true">·</span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-forge-muted">
                  {project.tags.join(' · ')}
                </span>
              </div>

              <h1
                id="case-study-hero-heading"
                className="hero-enter-2 font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.07] font-bold text-forge-ink tracking-[-0.03em] text-balance"
              >
                {project.title}
              </h1>

              <p className="hero-enter-3 text-base sm:text-lg text-forge-secondary max-w-2xl leading-relaxed">
                {project.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5 hero-enter-4">
              <ButtonAnchor href="#project-enquiry" variant="primary" size="lg">
                Build Something Similar <span aria-hidden="true">↓</span>
              </ButtonAnchor>
              <ButtonLink to="/work" variant="ghost" size="lg" className="bg-white/90">
                ← All Work
              </ButtonLink>
            </div>
          </div>

          {/* Crisp Hairline Metadata Bar */}
          {hasMeta && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 py-6 border-y border-[#D3DCE8] mb-10 lg:mb-12">
              {project.industry && (
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block mb-1">
                    INDUSTRY
                  </span>
                  <span className="font-semibold text-forge-ink text-sm">{project.industry}</span>
                </div>
              )}
              {project.servicesLabel && (
                <div className="lg:border-l lg:border-[#D3DCE8] lg:pl-8">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block mb-1">
                    SCOPE
                  </span>
                  <span className="font-semibold text-forge-ink text-sm">{project.servicesLabel}</span>
                </div>
              )}
              {project.timeline && (
                <div className="lg:border-l lg:border-[#D3DCE8] lg:pl-8">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block mb-1">
                    TIMELINE
                  </span>
                  <span className="font-semibold text-forge-ink text-sm">{project.timeline}</span>
                </div>
              )}
              {project.year && (
                <div className="lg:border-l lg:border-[#D3DCE8] lg:pl-8">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block mb-1">
                    YEAR
                  </span>
                  <span className="font-semibold text-forge-ink text-sm tabular-nums">{project.year}</span>
                </div>
              )}
            </div>
          )}

          {/* Primary Showcase Viewport — 16:9 Studio Photo OR Balanced Square Exhibition Stage */}
          {project.squareHeroStage ? (
            <div className="rounded-2xl overflow-hidden border border-[#DCE4EF] bg-[#0D1117] px-6 py-10 sm:py-12 lg:py-14 shadow-[0_24px_60px_-28px_rgba(13,17,23,0.18)] flex items-center justify-center relative">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 65% at 50% 50%, rgba(21,87,255,0.08) 0%, transparent 72%)',
                }}
                aria-hidden="true"
              />
              <div
                className={`relative z-10 aspect-square w-full max-w-[440px] sm:max-w-[500px] rounded-xl overflow-hidden shadow-2xl border border-white/10 ${
                  project.coverBg ?? 'bg-forge-ink'
                }`}
              >
                <img
                  src={project.coverImage}
                  alt={`${project.client} — ${project.tagline}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          ) : (
            <div
              className={`rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_24px_60px_-28px_rgba(13,17,23,0.16)] aspect-video ${
                project.coverBg ?? 'bg-forge-ink'
              }`}
            >
              <img
                src={project.coverImage}
                alt={`${project.client} — ${project.tagline}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. INTERACTIVE 4-PHASE TRANSFORMATION STEPPER (e.g. Haven)
      ════════════════════════════════════════════════════════════════════ */}
      {hasSteps && <CaseStudyPhases key={project.id} steps={project.caseStudySteps!} />}

      {/* ════════════════════════════════════════════════════════════════════
          3. CASE STUDY NARRATIVE (Overview, Challenge, Solution & Deliverables)
      ════════════════════════════════════════════════════════════════════ */}
      {(hasSummary || hasProblem || hasApproach || hasDeliverables || hasOutcome) && (
        <section className="py-16 lg:py-24 bg-white border-b border-forge-border">
          <div className="container-standard divide-y divide-[#DCE4EF]">
            {hasSummary && (
              <Reveal className="py-10 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-blue block mb-1.5">
                    01 · OVERVIEW
                  </span>
                  <h2 className="font-display text-2xl font-bold text-forge-ink">Context &amp; Mission</h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base sm:text-lg text-forge-secondary leading-relaxed whitespace-pre-line">
                    {project.summary}
                  </p>
                </div>
              </Reveal>
            )}

            {hasProblem && (
              <Reveal className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-muted block mb-1.5">
                    02 · THE CHALLENGE
                  </span>
                  <h2 className="font-display text-2xl font-bold text-forge-ink">What Was Holding Growth Back</h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base sm:text-lg text-forge-secondary leading-relaxed whitespace-pre-line">
                    {project.problem}
                  </p>
                </div>
              </Reveal>
            )}

            {hasApproach && (
              <Reveal className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-blue block mb-1.5">
                    03 · STRATEGIC SOLUTION
                  </span>
                  <h2 className="font-display text-2xl font-bold text-forge-ink">How We Engineered Clarity</h2>
                </div>
                <div className="lg:col-span-8 space-y-8">
                  <p className="text-base sm:text-lg text-forge-secondary leading-relaxed whitespace-pre-line">
                    {project.approach}
                  </p>

                  {hasDeliverables && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                      {project.deliverableHighlights!.map((item, idx) => (
                        <div
                          key={item.label}
                          className="p-5 rounded-xl bg-[#FAFBFD] border border-[#DCE4EF]"
                        >
                          <span className="font-mono text-[10px] font-bold tracking-widest text-forge-blue tabular-nums block mb-2">
                            0{idx + 1}
                          </span>
                          <h3 className="font-display text-sm font-bold text-forge-ink mb-1.5">
                            {item.label}
                          </h3>
                          <p className="text-xs text-forge-secondary leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            )}

            {/* When stepped breakdown replaces Problem/Approach prose, render Deliverable Architecture cleanly */}
            {hasSteps && hasDeliverables && (
              <Reveal className="py-10 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-blue block mb-1.5">
                    02 · SYSTEM OUTPUT
                  </span>
                  <h2 className="font-display text-2xl font-bold text-forge-ink">Core Deliverables Engineered</h2>
                </div>
                <div className="lg:col-span-8">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {project.deliverableHighlights!.map((item, idx) => (
                      <div
                        key={item.label}
                        className="p-5 rounded-xl bg-[#FAFBFD] border border-[#DCE4EF]"
                      >
                        <span className="font-mono text-[10px] font-bold tracking-widest text-forge-blue tabular-nums block mb-2">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-sm font-bold text-forge-ink mb-1.5">
                          {item.label}
                        </h3>
                        <p className="text-xs text-forge-secondary leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {hasOutcome && (
              <Reveal className="py-10 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forge-ink block mb-1.5">
                    04 · THE OUTCOME
                  </span>
                  <h2 className="font-display text-2xl font-bold text-forge-ink">Lasting Market Impact</h2>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-base sm:text-lg text-forge-secondary leading-relaxed whitespace-pre-line">
                    {project.outcome}
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          4. VISUAL ARTIFACTS GALLERY (Balanced Grid — Zero Orphan Slots)
      ════════════════════════════════════════════════════════════════════ */}
      {hasGallery && (
        <section
          className="py-20 lg:py-24 bg-[#FAFBFD] border-b border-forge-border"
          aria-labelledby="cs-gallery-heading"
        >
          <div className="container-standard">
            <Reveal className="mb-10 max-w-2xl">
              <SectionEyebrow tone="blue">VISUAL SYSTEM</SectionEyebrow>
              <h2
                id="cs-gallery-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] mb-2"
              >
                The Work &amp; Brand Artifacts
              </h2>
              <p className="text-forge-secondary text-sm sm:text-base leading-relaxed">
                Design systems, iconography rationale, typography, and launch campaign touchpoints.
              </p>
            </Reveal>

            {gallery.length === 5 ? (
              <div className="space-y-6 lg:space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {gallery.slice(0, 2).map((item, i) => (
                    <GalleryCard key={item.id} item={item} delay={i * 70} />
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                  {gallery.slice(2, 5).map((item, i) => (
                    <GalleryCard key={item.id} item={item} delay={i * 70} />
                  ))}
                </div>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-6 lg:gap-8 ${
                  gallery.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                }`}
              >
                {gallery.map((item, i) => (
                  <GalleryCard key={item.id} item={item} delay={(i % 3) * 70} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          5. VERIFIED RESULTS METRICS
      ════════════════════════════════════════════════════════════════════ */}
      {hasMetrics && (
        <section
          className="py-16 lg:py-20 bg-[#0D1117] text-white border-b border-white/10"
          aria-labelledby="cs-metrics-heading"
        >
          <div className="container-standard">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5C8FFF] block mb-2">
                  VERIFIED PERFORMANCE
                </span>
                <h2
                  id="cs-metrics-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.025em]"
                >
                  Measurable outcomes after rollout.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-white/15">
              {project.metrics!.map((m, i) => (
                <div
                  key={m.label}
                  className={i > 0 ? 'sm:border-l sm:border-white/15 sm:pl-8' : ''}
                >
                  <MetricCard
                    variant="inline"
                    value={m.value}
                    label={m.label}
                    footnote={m.qualifier}
                    className="[&_.font-display]:text-white [&_div]:text-white/75"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          6. CLIENT ENDORSEMENT (When approved quote exists)
      ════════════════════════════════════════════════════════════════════ */}
      {hasTestimonial && (
        <section className="py-20 bg-white border-b border-forge-border">
          <div className="container-standard max-w-3xl text-center">
            <blockquote>
              <p className="font-display text-2xl sm:text-3xl font-bold text-forge-ink leading-snug mb-8 tracking-[-0.015em]">
                &ldquo;{project.testimonial!.quote}&rdquo;
              </p>
              <footer>
                <div className="font-semibold text-forge-ink text-sm">{project.testimonial!.author}</div>
                <div className="text-xs text-forge-muted mt-0.5">
                  {project.testimonial!.title} · {project.testimonial!.company}
                </div>
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          7. INLINE SIMILAR PROJECT ENQUIRY FORM
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-enquiry"
        className="py-20 lg:py-28 bg-[#F6F8FB] border-b border-forge-border scroll-mt-20"
        aria-labelledby="project-enquiry-heading"
      >
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionEyebrow tone="blue">START YOURS</SectionEyebrow>
              <h2
                id="project-enquiry-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-forge-ink tracking-[-0.03em] leading-[1.1] text-balance"
              >
                Want results like{' '}
                <span className="text-forge-blue">{project.client}?</span>
              </h2>
              <p className="text-base text-forge-secondary leading-relaxed">
                Tell us what you&apos;re building. We&apos;ll review your brief within 24 hours and align on strategy, identity, and web scope tailored to your business stage.
              </p>

              <div className="rounded-2xl bg-[#0D1117] text-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5C8FFF]">
                    BENCHMARK PROJECT
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60 tabular-nums">
                    {indexFormatted}
                  </span>
                </div>

                <div>
                  <span className="font-display text-xl font-bold text-white block">
                    {project.client}
                  </span>
                  <span className="text-xs text-white/70 mt-1 block">
                    {project.servicesLabel ?? project.tags.join(' · ')}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img
                    src={FOUNDER.portraitSrc}
                    alt={FOUNDER.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top shrink-0 ring-1 ring-white/20"
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="text-[11px] italic text-white/80 leading-snug">
                    &ldquo;Beautiful work is easy. Meaningful work takes strategy.&rdquo;
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <ProjectEnquiryForm
                key={project.id}
                projectTitle={project.title}
                clientName={project.client}
                servicesLabel={project.servicesLabel}
                defaultScope={resolveDefaultScope(project)}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          8. EXPLORE OTHER WORK
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="py-16 lg:py-24 bg-white"
        aria-labelledby="more-work-heading"
      >
        <div className="container-standard">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow tone="blue">MORE CASE STUDIES</SectionEyebrow>
              <h2
                id="more-work-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]"
              >
                Explore other work.
              </h2>
            </div>
            <Link
              to="/work"
              className="font-mono text-xs font-bold uppercase tracking-widest text-forge-ink hover:text-forge-blue transition-colors"
            >
              View All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblingProjects.map((other) => (
              <Link
                key={other.id}
                to={`/work/${other.id}`}
                className="group rounded-2xl overflow-hidden border border-[#DCE4EF] bg-[#FAFBFD] hover:bg-white hover:border-forge-blue/40 hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-standard flex flex-col"
              >
                <div className={`aspect-video w-full overflow-hidden ${other.coverBg ?? 'bg-forge-ink'}`}>
                  <img
                    src={other.coverImage}
                    alt={`${other.client} — ${other.tagline}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${
                      other.coverContain
                        ? 'object-contain p-3 sm:p-4'
                        : 'object-cover object-center group-hover:scale-105'
                    } transition-transform duration-500 ease-forge`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forge-muted block mb-2">
                      {other.tags[0] ?? other.industry ?? other.categories[0]}
                    </span>
                    <h3 className="font-display text-lg font-bold text-forge-ink group-hover:text-forge-blue transition-colors">
                      {other.client}
                    </h3>
                    <p className="text-xs sm:text-sm text-forge-secondary mt-1.5 leading-relaxed line-clamp-2">
                      {other.tagline}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#DCE4EF] flex items-center justify-between text-xs font-semibold text-forge-ink group-hover:text-forge-blue transition-colors">
                    <span>Explore case study</span>
                    <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
