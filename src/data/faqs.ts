import type { FAQ } from '@/types/content'

// ─── Canonical FAQ Data ───────────────────────────────────────────────────────
// Single source of truth used across HomePage and ServicesPage via FAQList.

export const homeFaqs: FAQ[] = [
  {
    id: 'home-services',
    context: 'home',
    question: 'What services does Fortex Forge offer?',
    answer: 'We offer brand strategy, brand identity design, website design and development, content direction, and business registration support. Everything is built as one connected system so your positioning, visuals, and digital presence work together.',
  },
  {
    id: 'home-timeline',
    context: 'home',
    question: 'How long does a typical project take?',
    answer: 'Most complete engagements are delivered in 6–8 weeks from kickoff to launch, depending on scope depth and client responsiveness.',
  },
  {
    id: 'home-stage',
    context: 'home',
    question: 'Do you work with early-stage businesses?',
    answer: 'Yes. We partner with seed-stage founders and growing ventures that need institutional credibility before raising capital, launching to market, or scaling client acquisition.',
  },
  {
    id: 'home-investment',
    context: 'home',
    question: 'What is the investment range?',
    answer: 'Engagements are scoped based on your growth stage and deliverables—from focused standalone sprints starting at ₦80,000 up to complete brand and web systems from ₦750,000. We share a clear, itemized proposal before work begins.',
  },
  {
    id: 'home-registration',
    context: 'home',
    question: 'Can you help with business registration (CAC)?',
    answer: 'Yes. For businesses requiring formal legal setup, we provide full business registration and regulatory documentation support alongside brand creation.',
  },
  {
    id: 'home-start',
    context: 'home',
    question: 'How do we get started?',
    answer: 'Use the project diagnostic on our Contact page to share your goals. We review every brief within 24 hours, schedule a focused 30-minute discovery call, and send a clear roadmap and proposal.',
  },
]

export const servicesFaqs: FAQ[] = [
  {
    id: 'srv-strategy-first',
    context: 'services',
    question: 'Do I need Brand Strategy before Brand Identity?',
    answer: "Yes. Strategy defines your position, audience, and message, and identity translates that into visual form. Without positioning, even great design becomes decoration—starting with strategy ensures every visual decision has commercial direction.",
  },
  {
    id: 'srv-pricing',
    context: 'services',
    question: 'How are your prices structured?',
    answer: "All prices shown are starting points. Final investment depends on scope, complexity, and required deliverables. We walk you through an exact breakdown before any work begins, with milestones aligned to delivery.",
  },
  {
    id: 'srv-currency',
    context: 'services',
    question: 'What currencies do you accept?',
    answer: 'We price in Nigerian Naira (₦) and accommodate equivalent payments in USD or GBP at the agreed rate for international founders.',
  },
  {
    id: 'srv-timeline',
    context: 'services',
    question: 'How long does a typical engagement take?',
    answer: 'Our complete end-to-end delivery runs 6–8 weeks from kickoff to launch. Standalone phases run faster depending on scope: Brand Strategy (1–2 weeks), Brand Identity (2–4 weeks), and Website projects (4–6 weeks).',
  },
  {
    id: 'srv-modular',
    context: 'services',
    question: 'Can I start with one service and add more later?',
    answer: 'Yes. Many clients start with Brand Strategy, commission Brand Identity once positioning is locked, and then build their website. Each discipline stands on its own while connecting seamlessly into a single system.',
  },
  {
    id: 'srv-complete',
    context: 'services',
    question: 'What makes the Complete Brand + Web package different?',
    answer: 'The Complete package is our flagship 6–8 week system—integrating positioning, visual identity, custom website development, and launch support under one cohesive team so nothing gets lost between handoffs.',
  },
]

export const faqs: FAQ[] = [...homeFaqs, ...servicesFaqs]
