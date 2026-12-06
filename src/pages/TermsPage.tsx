import SectionContainer from '@/components/ui/SectionContainer'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import Divider from '@/components/ui/Divider'
import { ButtonLink } from '@/components/ui/Button'
import { CONTACT_EMAIL } from '@/data/brand'

export default function TermsPage() {
  return (
    <SectionContainer bg="canvas" width="editorial" spacing="lg" border="bottom">
      <SectionEyebrow>TERMS &amp; CONDITIONS</SectionEyebrow>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-forge-ink tracking-tight mb-6">
        Terms of Service
      </h1>
      <p className="text-sm text-forge-secondary mb-12">
        Last updated: January 2026 · Fortex Forge Ltd
      </p>

      <div className="space-y-8 text-forge-secondary text-sm sm:text-base leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display font-bold text-xl text-forge-ink">1. Engagement Overview</h2>
          <p>
            Fortex Forge Ltd provides strategic branding, identity design, web development, and digital consultancy services. Specific project deliverables, milestone dates, and payment schedules are governed by dedicated project proposals and master service agreements agreed prior to project kickoff.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-xl text-forge-ink">2. Intellectual Property</h2>
          <p>
            Upon full settlement of all agreed project fees, clients receive full ownership and usage rights to final approved brand assets, identity packages, and custom codebases, as stipulated in individual project contracts.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-xl text-forge-ink">3. Accuracy of Materials</h2>
          <p>
            Materials provided by clients for project execution must be owned by the client or properly licensed. Fortex Forge operates with the utmost professional standard to produce original, legally defensible brand and web systems.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-bold text-xl text-forge-ink">4. Inquiries &amp; Governance</h2>
          <p>
            For legal inquiries regarding terms and client engagements, contact{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-forge-blue hover:underline">
              {CONTACT_EMAIL}
            </a>.
          </p>
        </section>
      </div>

      <Divider className="my-12" />

      <ButtonLink to="/" variant="primary">
        Back to Home <span aria-hidden="true">↗</span>
      </ButtonLink>
    </SectionContainer>
  )
}
