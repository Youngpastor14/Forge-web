import type { MobileServiceVariant } from '@/components/ui/MobileServiceStage'
import type { IconName } from '@/components/ui/Icons'
import { DELIVERY_TIMELINE } from '@/data/brand'
import valtoraIdentityImg from '@/assets/images/service_identity_valtora_card_1796562208987.jpg'
import klinaraWebImg from '@/assets/images/service_web_klinara_card_1796562211994.jpg'
import havenCompleteImg from '@/assets/images/service_complete_haven_card_1796562213131.jpg'

export interface DeepDivePillar {
  icon: IconName
  label: string
  desc: string
}

export interface DeliverableDetail {
  title: string
  desc: string
}

export interface ServiceProcessStep {
  num: string
  title: string
  desc: string
}

export interface ServiceDiscipline {
  id: 'strategy' | 'identity' | 'web' | 'complete'
  indexNum: string
  anchor: string
  headingId: string
  name: string
  tagline: string
  price: string
  priceLabel: string
  overviewImg: string
  overviewImgAlt: string
  desktopHeroImg: string
  mobileHeroImg: string
  heroFocalClass: string
  hasBuiltInLeftFade?: boolean
  stageVariant: MobileServiceVariant
  icon: IconName
  flagship: boolean
  timeline: string
  focusTag: string
  deliverables: string
  eyebrow: string
  headlinePrefix: string
  headlineAccent: string
  body: string
  extendedSummary: string
  idealFor: string[]
  deliverableDetails: DeliverableDetail[]
  processSteps: ServiceProcessStep[]
  pillars: DeepDivePillar[]
  pillarsColumns?: 1 | 2
  ctaLabel: string
  founderQuote?: string
  showWebProof?: boolean
  showCompleteSpecs?: boolean
}

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'strategy',
    indexNum: '01',
    anchor: 'strategy-deepdive',
    headingId: 'strategy-heading',
    name: 'Brand Strategy',
    tagline: 'Get clear on what you do, who you serve and why it matters.',
    price: '₦50,000',
    priceLabel: 'Starting from',
    overviewImg: '/assets/services/04-strategy-and-positioning-mobile.webp',
    overviewImgAlt: 'Cobalt blue crystal chess king on carved black marble block in Fortex Forge strategy setup',
    desktopHeroImg: '/assets/services/04-strategy-and-positioning.webp',
    mobileHeroImg: '/assets/services/04-strategy-and-positioning-mobile.webp',
    heroFocalClass: 'object-[50%_82%]',
    hasBuiltInLeftFade: true,
    stageVariant: 'strategy',
    icon: 'target',
    flagship: false,
    timeline: '1 – 2 Weeks',
    focusTag: 'Positioning & Messaging',
    deliverables: 'Positioning document, Messaging framework, Market insight report',
    eyebrow: 'BRAND POSITIONING',
    headlinePrefix: 'Be the obvious choice, not just ',
    headlineAccent: 'another option.',
    body: 'We help you get clear on what you do, who you serve, and why it matters, so your brand stands out in a crowded market and attracts the right clients.',
    extendedSummary:
      'Before spending on visuals, logos, or campaigns, your market needs an unmistakable reason to choose you. We audit your category, pinpoint your strongest competitive wedge, and codify how you speak, price, and position your business so every sales conversation starts with conviction.',
    idealFor: [
      'Founders tired of competing purely on price against inferior alternatives',
      'Businesses launching a new offer or entering a higher-value market segment',
      'Teams whose website or pitch deck fails to explain what they actually do',
      'Leaders preparing for visual identity or a full website overhaul',
    ],
    deliverableDetails: [
      {
        title: 'Market & Competitor Audit',
        desc: 'Sharp teardown of your category landscape, customer perception gaps, and whitespace opportunities.',
      },
      {
        title: 'Core Positioning Thesis',
        desc: 'A definitive statement articulating who you serve, the problem you own, and why clients pick you.',
      },
      {
        title: 'Messaging & Value Architecture',
        desc: 'Clear headlines, elevator pitch pillars, and objection-handling narratives ready for web and sales.',
      },
      {
        title: 'Actionable Growth Roadmap',
        desc: 'Concrete recommendations aligning your offer structure, pricing confidence, and rollout priorities.',
      },
    ],
    processSteps: [
      {
        num: '01',
        title: 'Discovery & Audit',
        desc: 'We review your business model, interview key stakeholders, and benchmark category competitors.',
      },
      {
        num: '02',
        title: 'Positioning Synthesis',
        desc: 'We distil your sharpest differentiators and customer triggers into one strategic direction.',
      },
      {
        num: '03',
        title: 'Blueprint Handover',
        desc: 'You receive a clear positioning playbook ready to power your visual identity, website, and pitches.',
      },
    ],
    pillars: [
      { icon: 'target', label: 'Market Clarity', desc: 'Understand your market, audience and real opportunities.' },
      { icon: 'users', label: 'Distinct Positioning', desc: 'Define what makes you different and why it matters.' },
      { icon: 'chart', label: 'Practical Strategy', desc: 'Get a clear plan you can actually use to grow.' },
    ],
    pillarsColumns: 1,
    ctaLabel: 'Explore & Enquire',
    founderQuote: "Positioning turns your expertise into opportunity. It's the foundation everything else builds on.",
  },
  {
    id: 'identity',
    indexNum: '02',
    anchor: 'identity-deepdive',
    headingId: 'identity-heading',
    name: 'Brand Identity',
    tagline: 'Turn strategy into a distinctive and consistent visual identity.',
    price: '₦80,000',
    priceLabel: 'Starting from',
    overviewImg: valtoraIdentityImg,
    overviewImgAlt: 'VALTORA fintech brand identity suite featuring matte obsidian box, hardcover brand guidelines, slate and cream business cards, typography specimen, and wealth app screen',
    desktopHeroImg: valtoraIdentityImg,
    mobileHeroImg: valtoraIdentityImg,
    heroFocalClass: 'object-center',
    hasBuiltInLeftFade: false,
    stageVariant: 'identity',
    icon: 'pen',
    flagship: false,
    timeline: '2 – 4 Weeks',
    focusTag: 'Visual System & Guidelines',
    deliverables: 'Logo suite, Visual identity system, Brand guidelines, Social media assets, Stationery (optional)',
    eyebrow: 'BRAND IDENTITY',
    headlinePrefix: 'Turn strategy into a distinctive ',
    headlineAccent: 'brand identity.',
    body: 'We design visual identities that do more than look good. They communicate your value, build recognition and create trust from the first impression.',
    extendedSummary:
      'Your visual presence signals your calibre before you ever join a call. We craft bespoke marks, typography systems, colour palettes, and rollout templates engineered to command authority consistently—whether across a mobile feed, investor deck, or physical packaging.',
    idealFor: [
      'Growing companies outgrowing an early DIY or generic template logo',
      'Founders seeking immediate visual authority when pitching enterprise clients',
      'Brands needing cohesive design rules across social, print, and product teams',
      'Businesses ready to translate locked positioning into unmistakable design',
    ],
    deliverableDetails: [
      {
        title: 'Primary & Responsive Logo Suite',
        desc: 'Precision wordmarks, monograms, and icon lockups calibrated for screens, signage, and micro favicons.',
      },
      {
        title: 'Typography & Colour System',
        desc: 'Deliberate font pairings and calibrated ink, canvas, and accent ratios that define your studio signature.',
      },
      {
        title: 'Comprehensive Brand Guidelines',
        desc: 'Practical rules covering clear space, colour usage, layout grids, and photography direction for your team.',
      },
      {
        title: 'Launch Collateral & Templates',
        desc: 'Ready-to-deploy social templates, stationery, or presentation layouts built for day-one consistency.',
      },
    ],
    processSteps: [
      {
        num: '01',
        title: 'Creative Direction',
        desc: 'We align on aesthetic territories, tonal territory, and competitive visual benchmarks.',
      },
      {
        num: '02',
        title: 'Identity Craft',
        desc: 'We design and stress-test core marks, typography, colour, and real-world mockups in context.',
      },
      {
        num: '03',
        title: 'System Finalisation',
        desc: 'Every vector file, web asset, font spec, and brand book is packaged for seamless rollout.',
      },
    ],
    pillars: [
      { icon: 'pen', label: 'Strategic Design', desc: 'Every visual element is intentional and aligned with your business goals.' },
      { icon: 'sparkles', label: 'Distinctive & Memorable', desc: 'Stand out in a crowded market with a cohesive, recognizable identity.' },
      { icon: 'layers', label: 'Ready for Real Use', desc: 'Get a complete identity system that works seamlessly across digital and print touchpoints.' },
    ],
    pillarsColumns: 1,
    ctaLabel: 'Explore & Enquire',
    founderQuote: "A great brand identity doesn't just make you look professional. It makes you unforgettable.",
  },
  {
    id: 'web',
    indexNum: '03',
    anchor: 'web-deepdive',
    headingId: 'web-heading',
    name: 'Website Design & Dev',
    tagline: 'Bring your brand to life online with a high-converting website.',
    price: '₦300,000',
    priceLabel: 'Starting from',
    overviewImg: klinaraWebImg,
    overviewImgAlt: 'KLINARA modern digital healthcare website showcase displayed on a brushed aluminum laptop on a sunlit oak studio desk',
    desktopHeroImg: klinaraWebImg,
    mobileHeroImg: klinaraWebImg,
    heroFocalClass: 'object-center',
    hasBuiltInLeftFade: false,
    stageVariant: 'web',
    icon: 'monitor',
    flagship: false,
    timeline: '4 – 6 Weeks',
    focusTag: 'Design & Clean Engineering',
    deliverables: 'Custom website, Responsive design, CMS handover, Analytics',
    eyebrow: 'WEBSITE DESIGN & DEVELOPMENT',
    headlinePrefix: 'Bring your brand to life ',
    headlineAccent: 'online.',
    body: 'We design and develop high-converting websites that showcase your brand, build credibility and turn visitors into real opportunities.',
    extendedSummary:
      'A sluggish, cluttered site silently leaks high-intent buyers. We engineer fast, responsive web experiences structured around buyer psychology—pairing crisp editorial copy, deliberate interactive motion, and friction-free enquiry flows tailored to close leads.',
    idealFor: [
      'Service firms or B2B ventures whose website fails to convert traffic into calls',
      'Founders replacing bloated templates with fast, bespoke web architecture',
      'Brands with strong credentials that still look outdated on mobile screens',
      'Teams needing clean CMS control alongside rock-solid technical foundations',
    ],
    deliverableDetails: [
      {
        title: 'Conversion Information Architecture',
        desc: 'Page hierarchies and wireframes mapped around clear buyer questions, proof, and action.',
      },
      {
        title: 'Custom UI/UX & Interactive Motion',
        desc: 'Editorial visual design crafted for desktop authority and fluid mobile usability.',
      },
      {
        title: 'Modern Responsive Engineering',
        desc: 'Clean, accessible code built for rapid loading, SEO structure, and zero layout shifts.',
      },
      {
        title: 'CMS, Analytics & Launch QA',
        desc: 'Full deployment checklist, tracking configuration, and practical team handover.',
      },
    ],
    processSteps: [
      {
        num: '01',
        title: 'Architecture & Wireframes',
        desc: 'We map page structure, user journeys, and sharp conversion copy before designing pixels.',
      },
      {
        num: '02',
        title: 'Interface & Prototyping',
        desc: 'We design high-craft responsive layouts calibrated for typography, contrast, and credibility.',
      },
      {
        num: '03',
        title: 'Build, QA & Launch',
        desc: 'We engineer, test across devices, wire analytics/forms, and deploy live with confidence.',
      },
    ],
    pillars: [
      { icon: 'monitor', label: 'Strategic Design', desc: 'Websites built with strategy, not just aesthetics.' },
      { icon: 'code', label: 'Clean Development', desc: 'Fast, secure and scalable websites using modern technologies.' },
      { icon: 'smartphone', label: 'Fully Responsive', desc: 'Looks and works perfectly on all devices.' },
      { icon: 'trending', label: 'Built to Convert', desc: 'Designed to attract, engage and turn visitors into clients.' },
    ],
    pillarsColumns: 2,
    ctaLabel: 'Explore & Enquire',
    showWebProof: true,
  },
  {
    id: 'complete',
    indexNum: '04',
    anchor: 'complete-deepdive',
    headingId: 'complete-heading',
    name: 'Complete Brand + Web',
    tagline: 'A complete system to position, design and launch your brand.',
    price: '₦750,000',
    priceLabel: 'Starting from',
    overviewImg: havenCompleteImg,
    overviewImgAlt: 'HAVEN architectural real estate brand identity and complete responsive website launch ecosystem across studio monitor, tablet, smartphone, presentation box, and brand monograph',
    desktopHeroImg: havenCompleteImg,
    mobileHeroImg: havenCompleteImg,
    heroFocalClass: 'object-center',
    hasBuiltInLeftFade: false,
    stageVariant: 'complete',
    icon: 'sparkles',
    flagship: true,
    timeline: DELIVERY_TIMELINE,
    focusTag: 'End-to-End Flagship System',
    deliverables: 'Strategy, identity, web & launch support',
    eyebrow: 'COMPLETE BRAND + WEB',
    headlinePrefix: 'A complete system to position, design and launch ',
    headlineAccent: 'your brand.',
    body: 'From strategy to visual identity to a high-converting website, we give you everything you need to launch and grow with clarity and confidence.',
    extendedSummary:
      'When your strategist, identity designer, and web engineer operate as separate disconnected vendors, quality leaks in translation. Our flagship 6–8 week system unites positioning, complete identity design, web engineering, and launch rollout under one senior team—delivering an unbreakable market debut.',
    idealFor: [
      'Serious founders launching a venture or executing a category-defining rebrand',
      'Established businesses preparing for fundraising, partnerships, or market expansion',
      'Teams wanting zero friction between strategy, brand design, and web execution',
      'Leaders ready to build a long-term commercial asset in 6–8 weeks',
    ],
    deliverableDetails: [
      {
        title: 'Phase 1 · Positioning & Messaging Playbook',
        desc: 'Deep market clarity, competitive wedge, audience messaging, and full offer positioning.',
      },
      {
        title: 'Phase 2 · Complete Visual Identity Suite',
        desc: 'Logo system, typography, studio palette, guidelines manual, and flagship collateral.',
      },
      {
        title: 'Phase 3 · Custom Website Design & Dev',
        desc: 'Conversion-focused multi-page site engineered for speed, mobile polish, and inbound leads.',
      },
      {
        title: 'Phase 4 · Coordinated Launch Support',
        desc: 'Deployment verification, social launch assets, analytics setup, and post-launch advisory.',
      },
    ],
    processSteps: [
      {
        num: '01',
        title: 'Strategy & Positioning (Weeks 1–2)',
        desc: 'Lock market focus, messaging pillars, and core structure before design starts.',
      },
      {
        num: '02',
        title: 'Visual Identity Craft (Weeks 3–4)',
        desc: 'Build a distinctive, cohesive visual language across every customer touchpoint.',
      },
      {
        num: '03',
        title: 'Web Engineering & Launch (Weeks 5–8)',
        desc: 'Design, build, test, and launch your complete digital flagship together.',
      },
    ],
    pillars: [
      { icon: 'layers', label: 'Complete Strategy', desc: 'Clarity on your market, positioning, messaging and audience.' },
      { icon: 'pen', label: 'Full Visual Identity', desc: 'A distinctive and cohesive brand identity across all touchpoints.' },
      { icon: 'monitor', label: 'Website Design & Development', desc: 'A high-converting, responsive website built to grow your business.' },
      { icon: 'rocket', label: 'Launch Support', desc: 'Get everything ready to go live and start attracting the right clients.' },
    ],
    pillarsColumns: 2,
    ctaLabel: 'Explore & Enquire',
    showCompleteSpecs: true,
  },
]

export function getServiceBySlug(slug?: string): ServiceDiscipline | undefined {
  if (!slug) return undefined
  return SERVICE_DISCIPLINES.find((s) => s.id === slug)
}
