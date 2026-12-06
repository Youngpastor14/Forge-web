import type { Project } from '@/types/content'
import havenCompleteImg from '@/assets/images/service_complete_haven_card_1796562213131.jpg'
import klinaraWebImg from '@/assets/images/service_web_klinara_card_1796562211994.jpg'
import havenSignageImg from '@/assets/images/haven_identity_signage_1796581917646.jpg'
import havenDevicesImg from '@/assets/images/haven_web_devices_1796581918291.jpg'
import klinaraMobileTabletImg from '@/assets/images/klinara_mobile_tablet_1796581919965.jpg'
import klinaraPortalScreenImg from '@/assets/images/klinara_portal_screen_1796581919637.jpg'
import kestrelSignageImg from '@/assets/images/kestrel_signage_print_1796581921548.jpg'
import cadenceTabletWorkspaceImg from '@/assets/images/cadence_tablet_workspace_1796581921768.jpg'

// ─── Work / Portfolio Data ────────────────────────────────────────────────────
// Shared visual language across Services & Work:
//   Haven   (Real Estate) → matches Services Complete Brand + Web studio asset
//   Klinara (Health Tech) → matches Services Website Design & Dev studio asset
//
// Every project has a complete dedicated case study at /work/:slug with 5–6
// authentic visual proofs matching its exact discipline (Identity, Web, Complete).
// ─────────────────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  // ── 01: Haven — Flagship Real Estate Brand + Web Ecosystem ────────────────
  {
    id: 'haven',
    client: 'Haven',
    title: 'Property made simple.',
    tagline: 'Complete brand and digital platform for a modern architectural real estate company.',
    type: ['brand-strategy', 'visual-identity', 'web-design', 'full-engagement'],
    categories: ['Brand Strategy', 'Identity', 'Website'],
    coverImage: havenCompleteImg,
    coverBg: 'bg-[#EEF2F7]',
    tags: ['Real Estate', 'Identity & Web'],
    isFeatured: true,
    caseStudyHref: '/work/haven',
    year: 2024,
    industry: 'Real Estate',
    servicesLabel: 'Strategy, Identity & Website',
    timeline: '6–8 Weeks',
    summary:
      'Haven is a modern real estate company focused on helping discerning buyers and investors discover architectural properties with confidence. We positioned the brand around transparency and structural elegance, designed a timeless roofline identity suite, and engineered a responsive web platform that turns complex property discovery into an effortless experience.',
    problem:
      'Haven was operating with fragmented digital touchpoints and inconsistent collateral. In an ultra-competitive property market where six-figure buyer conviction is won or lost in seconds, their earlier presentation failed to project architectural credibility or make property discovery simple.',
    approach:
      'We conducted deep stakeholder interviews to uncover Haven’s true differentiator: transparent pricing paired with curated architectural vetting. Rather than relying on tired luxury real-estate clichés, we built an unmistakable geometric roofline monolith identity system and a calm editorial web architecture focused on spatial clarity, fast filtering, and low-friction enquiry.',
    outcome:
      'Haven emerged as a modern real estate authority built around calm conviction. The cohesive roofline identity, tactile print monograph, and high-trust digital flagship replaced fragmented touchpoints with a unified brand experience engineered to help discerning buyers and investors explore properties with clarity and confidence.',
    deliverableHighlights: [
      { label: 'Market Positioning Playbook', desc: 'Buyer perception research, messaging pillars, and clear commercial differentiation.' },
      { label: 'HAVEN Identity Monograph', desc: 'Architectural roofline monolith logo mark, warm stone palette, typography rules, and tactile packaging.' },
      { label: 'Responsive Property Platform', desc: 'Fast multi-device digital flagship optimized for curated listings and private inspection bookings.' },
    ],
    gallery: [
      {
        id: 'haven-signage-fob',
        src: havenSignageImg,
        alt: 'HAVEN brushed bronze architectural plaque, warm taupe handover box, and engraved key fob',
        caption: 'Physical Logo Placement — Brushed architectural wall plaque, rigid handover box, and engraved estate key fob featuring the H-roofline mark.',
      },
      {
        id: 'haven-logo-spec',
        boardId: 'haven-logo-system',
        alt: 'HAVEN geometric roofline logo construction grid and lockups',
        caption: 'Logo & Mark Architecture — Structural H-roofline monogram geometry, clearspace grid, and dark/warm lockup variations.',
      },
      {
        id: 'haven-palette',
        boardId: 'haven-palette-type',
        alt: 'HAVEN warm limestone and espresso architectural color palette and typography specimen',
        caption: 'Brand System & Materials — Limestone, Warm Clay, Timber Slate, and Espresso surface tokens paired with editorial typography.',
      },
      {
        id: 'haven-multi-device-web',
        src: havenDevicesImg,
        alt: 'HAVEN responsive residences directory on MacBook Pro and mobile private viewing flow on iPhone',
        caption: 'Multi-Device Web Flagship — Synced desktop Residences Directory and mobile private viewing scheduler beside printed site floorplans.',
      },
      {
        id: 'haven-web-screenshot',
        boardId: 'haven-web-residence',
        alt: 'HAVEN residence detail webpage screenshot showing Villa Ikoyi specification',
        caption: 'Website Screen Capture — Editorial residence detail page surfacing verified property specs, floorplans, and one-click viewing requests.',
      },
      {
        id: 'haven-mobile-screens',
        boardId: 'haven-mobile-screens',
        alt: 'HAVEN three-step mobile buyer flow from exploration to confirmed viewing',
        caption: 'Mobile Buyer Journey — Three streamlined viewport stages guiding buyers from curated filtering to confirmed inspection.',
      },
    ],
  },

  // ── 02: Klinara — Health Tech Platform & Digital Brand ───────────────────
  {
    id: 'klinara',
    client: 'Klinara',
    title: 'Care designed around patients.',
    tagline: 'Warm, trustworthy digital platform and consultation experience for a modern healthcare network.',
    type: ['visual-identity', 'web-design', 'full-engagement'],
    categories: ['Identity', 'Website', 'Product'],
    coverImage: klinaraWebImg,
    coverBg: 'bg-[#EEF2F7]',
    tags: ['Health Tech', 'Website'],
    isFeatured: false,
    caseStudyHref: '/work/klinara',
    year: 2025,
    industry: 'Health Tech & Clinical Care',
    servicesLabel: 'UI/UX & Custom Website Engineering',
    timeline: '4–6 Weeks',
    summary:
      'Klinara is a modern digital healthcare network connecting patients with vetted clinicians without clinical intimidation or friction. Fortex Forge crafted a calm visual identity and an ultra-clean responsive web platform anchored on reassurance, rapid navigation, and one-tap consultation booking.',
    problem:
      'Most digital healthcare portals feel either cold and bureaucratic or cluttered with overwhelming forms that cause anxious patients to abandon appointments mid-flow. Klinara needed to immediately project clinical competence and human warmth from the very first screen.',
    approach:
      'We stripped away cluttered portal chrome in favor of editorial calmness—pairing a bespoke two-capsule architectural cross emblem and grounded clinical-teal accents with plain, reassuring headlines ("Care designed around patients.") and generous whitespace that keeps booking pathways effortless.',
    outcome:
      'Klinara launched with a patient-first digital flagship across desktop and mobile that balances clinical trust with genuine warmth, equipping the founding medical team with a scalable design system ready for telehealth onboarding and clinic expansion.',
    deliverableHighlights: [
      { label: 'Clinical Identity System', desc: 'Minimalist two-capsule emblem, calm teal palette, and empathetic editorial voice guidelines.' },
      { label: 'Patient Journey Architecture', desc: 'Simplified triage navigation eliminating multi-step booking friction on desktop and mobile.' },
      { label: 'Custom Healthcare Web Platform', desc: 'Accessible, fast-loading digital experience structured for instant doctor matching and consultation.' },
    ],
    gallery: [
      {
        id: 'klinara-tablet-mobile',
        src: klinaraMobileTabletImg,
        alt: 'Klinara web platform displayed side by side on iPad Pro and iPhone',
        caption: 'Tablet & Mobile Mockup — Patient clinician directory and same-day time-slot booking calibrated cleanly across iPad and mobile glass.',
      },
      {
        id: 'klinara-portal-display',
        src: klinaraPortalScreenImg,
        alt: 'Klinara clinical specialty directory displayed on Studio Display monitor',
        caption: 'Desktop Specialty Directory — Full-screen navigation view filtering verified specialists across Cardiology, Pediatrics, and General Care.',
      },
      {
        id: 'klinara-responsive-breakpoints',
        boardId: 'klinara-responsive-pair',
        alt: 'Klinara desktop and mobile responsive breakpoint comparison',
        caption: 'Responsive Viewport Sync — Consistent two-capsule cross header, accessible contrast hierarchy, and thumb-friendly booking CTAs.',
      },
      {
        id: 'klinara-booking-ui',
        boardId: 'klinara-booking-screen',
        alt: 'Klinara clinician profile and instant time slot web screenshot',
        caption: 'Booking Screen Capture — Clean clinician card paired with live morning/afternoon slot selection and one-click video summary.',
      },
      {
        id: 'klinara-mobile-journey',
        boardId: 'klinara-mobile-triage',
        alt: 'Klinara three-step mobile patient care booking screens',
        caption: 'Mobile Patient Triage — Three focused steps taking anxious patients from specialty selection to confirmed video visit without clutter.',
      },
    ],
  },

  // ── 03: Chike's Kitchen — Modern African Culinary Brand Identity ─────────
  {
    id: 'chikes-kitchen',
    client: "Chike's Kitchen",
    title: 'Bringing Authentic Nigerian Flavors to the Global Table',
    tagline: 'Brand positioning, visual identity system, and packaging guidelines for a modern African culinary brand.',
    type: ['brand-strategy', 'visual-identity'],
    categories: ['Brand Strategy', 'Identity'],
    coverImage: '/assets/work/chikes-kitchen/cover.png',
    coverBg: 'bg-[#F89E1B]',
    squareHeroStage: true,
    tags: ['Food & Beverage', 'Visual Identity', 'African Cuisine'],
    isFeatured: false,
    caseStudyHref: '/work/chikes-kitchen',
    year: 2024,
    industry: 'Culinary & Hospitality / African Food',
    servicesLabel: 'Brand Strategy, Identity & Packaging Guidelines',
    timeline: '6–8 Weeks',
    summary:
      "Chike's Kitchen is a modern African food brand redefining how Nigerian flavors are presented. It targets urban food lovers seeking fresh, spicy, and authentic meals served in a contemporary way. Fortex Forge developed the complete brand positioning and visual identity—blending cultural depth with clean, modern design to make African cuisine globally appealing while honoring authentic culinary heritage.",
    problem:
      "African cuisine is celebrated worldwide for its vibrancy, richness, and depth, yet traditional African dining businesses often encounter an authority gap in their visual presentation. Chike's Kitchen needed a brand identity that avoided generic restaurant clichés, resonated with discerning urban diners, and scaled seamlessly across physical signage, delivery packaging, and digital ordering platforms without losing its authentic Nigerian soul.",
    approach:
      "We grounded the brand identity in the elemental heat of cooking fused with authentic West African cultural symbolism. The core brand mark integrates an upward-flickering flame—universally symbolizing cooking, warmth, and flavour—with interlocking geometric patterns derived from traditional West African textile and adinkra motifs.\n\nTo balance cultural resonance with international legibility, we selected Satoshi as the core typeface for its modern geometric simplicity, warmth, and reliable legibility across compact menu labels, flyers, and digital touchpoints. We developed a high-energy culinary palette anchored by warm golden amber, fiery chili red, and grounded charcoal, establishing an appetite-stimulating, contemporary presence across every touchpoint.",
    outcome:
      "A distinctive, culturally grounded brand system that stands out in urban food markets. Chike's Kitchen now possesses a cohesive visual identity across physical touchpoints, takeaway packaging, menus, and digital platforms—positioning authentic Nigerian meals with pride, warmth, and contemporary global distinction.",
    deliverableHighlights: [
      { label: 'Flame & Textile Mark', desc: 'Custom geometric emblem combining cooking heat with West African motif symmetry.' },
      { label: 'Typography & Packaging Palette', desc: 'High-energy amber, chili red, and Satoshi typographic system built for physical & digital readability.' },
      { label: 'Rollout Collateral', desc: 'Unified brand book governing menus, takeaway packaging, signage, and social campaigns.' },
    ],
    gallery: [
      {
        id: 'chike-overview',
        src: '/assets/work/chikes-kitchen/overview.png',
        alt: "Chike's Kitchen Brand Overview & Target Audience",
        caption: "Brand Overview: Redefining how Nigerian flavors are presented to urban food lovers seeking fresh, authentic dining.",
      },
      {
        id: 'chike-rationale',
        src: '/assets/work/chikes-kitchen/rationale.png',
        alt: 'Logo Rationale: Flame + West African Textile Pattern',
        caption: 'Logo Rationale: Upward-flickering cooking flame combined with interlocking West African geometric textile motifs.',
      },
      {
        id: 'chike-color-lockups',
        src: '/assets/work/chikes-kitchen/mission.jpg',
        alt: "Chike's Kitchen Dual Colorway Logo Lockups",
        caption: 'Colorway Lockups: Warm golden amber and fiery chili red primary and inverse brand lockups for signage and packaging.',
      },
      {
        id: 'chike-statement',
        src: '/assets/work/chikes-kitchen/lockups.jpg',
        alt: "Chike's Kitchen Brand Statement — Mission & Vision",
        caption: 'Mission & Vision Statement: Serving authentic Nigerian dishes with freshness, cultural pride, and global culinary warmth.',
      },
      {
        id: 'chike-typography',
        src: '/assets/work/chikes-kitchen/typography.png',
        alt: 'Typographic System: Satoshi',
        caption: 'Typography System: Satoshi delivers modern simplicity, warmth, and crisp readability across menus, packaging, and web.',
      },
    ],
  },

  // ── 04: Kestrel Atelier — Luxury Architectural Identity & Monograph ───────
  {
    id: 'kestrel',
    client: 'Kestrel Atelier',
    title: 'Tactile luxury identity for modern architectural living.',
    tagline: 'Monogram craft, obsidian presentation packaging, and editorial monograph design for an architectural studio.',
    type: ['brand-strategy', 'visual-identity'],
    categories: ['Brand Strategy', 'Identity'],
    coverImage: '/assets/work/axiom/cover.webp',
    coverBg: 'bg-[#16191D]',
    tags: ['Architecture', 'Identity & Print'],
    isFeatured: false,
    caseStudyHref: '/work/kestrel',
    year: 2024,
    industry: 'Architecture & Private Residences',
    servicesLabel: 'Brand Strategy, Monogram Identity & Print Monograph',
    timeline: '4–6 Weeks',
    summary:
      'Kestrel Atelier designs bespoke coastal and urban residences defined by concrete minimalism, warm natural light, and spatial restraint. Fortex Forge partnered with the founding partners to replace informal client proposals with a disciplined monochrome identity system, silver-foiled presentation suite, and collectible architectural monograph.',
    problem:
      'High-net-worth architectural commissions involve multi-year commitments weighed largely on perceived taste and rigor. Although Kestrel Atelier delivered exceptional built residences, their pitch folios and client correspondence lacked the tactile gravity worthy of their architecture.',
    approach:
      'We distilled the studio’s structural philosophy into a crisp double-line geometric K monogram—cleanly echoing mitered architectural elevations. Rendered in brushed silver foil across heavy matte obsidian cotton stock, the identity spans custom proposal boxes, correspondence cards, and a clean large-format residence book.',
    outcome:
      'Kestrel Atelier gained an unmistakable collector-grade studio presence that elevated private client presentations, unified every physical and digital touchpoint, and anchored referrals across private developments.',
    deliverableHighlights: [
      { label: 'Faceted K Monogram System', desc: 'Hairline geometric mark engineered for crisp silver-foil debossing, digital headers, and architectural plans.' },
      { label: 'Obsidian Stationery & Folio Suite', desc: 'Heavyweight matte black presentation boxes, envelopes, and calling cards with tactile finishes.' },
      { label: 'Architectural Monograph Layout', desc: 'Disciplined grid publication system celebrating built residences with unhurried editorial pacing.' },
    ],
    gallery: [
      {
        id: 'kestrel-signage',
        src: kestrelSignageImg,
        alt: 'Kestrel Atelier exterior limestone wall plaque, charcoal drawing tube, and debossed studio folio',
        caption: 'Architectural Placement — Matte black anodized wall plaque mounted on honed limestone beside the custom K-debossed binder and drawing tube.',
      },
      {
        id: 'kestrel-monogram',
        boardId: 'kestrel-monogram-grid',
        alt: 'Kestrel Atelier double-line K monogram construction grid and inverse lockups',
        caption: 'Monogram Construction — 45-degree mitered double hairline geometry calibrated for silver-foil stamping and large-format signage.',
      },
      {
        id: 'kestrel-stationery',
        boardId: 'kestrel-stationery-placement',
        alt: 'Kestrel Atelier front and back calling cards paired with studio proposal letterhead',
        caption: 'Stationery & Proposal System — 850gsm black cotton calling cards paired with numbered client proposal letterhead sheets.',
      },
      {
        id: 'kestrel-materials',
        boardId: 'kestrel-material-spec',
        alt: 'Kestrel Atelier tactile ink and material specifications for obsidian, silver foil, and travertine',
        caption: 'Material & Finish Spec — Grounded obsidian stock, brushed metallic silver foil, and warm travertine linen bindings.',
      },
      {
        id: 'kestrel-monograph',
        boardId: 'kestrel-monograph-spread',
        alt: 'Kestrel Atelier Pacific Cliff Pavilion monograph editorial spread',
        caption: 'Print Monograph Spread — Restrained grid layout combining residence documentation with white-on-black elevation drawings.',
      },
    ],
  },

  // ── 05: StoneX — Investment Platform Promotional Campaign ────────────────
  {
    id: 'stonex',
    client: 'StoneX',
    title: 'Promotional Design System for Modern Wealth Building',
    tagline: 'High-impact social media campaign creative and promotional design system for an investment platform.',
    type: ['visual-identity', 'brand-strategy'],
    categories: ['Brand Strategy', 'Identity'],
    coverImage: '/assets/work/stonex/cover.png',
    coverBg: 'bg-[#041c0e]',
    coverContain: true,
    squareHeroStage: true,
    tags: ['Fintech & Wealth', 'Campaign Design', 'Social Media'],
    isFeatured: false,
    caseStudyHref: '/work/stonex',
    year: 2024,
    industry: 'Fintech & Investment Platform',
    servicesLabel: 'Promotional Campaign, Art Direction & Social Media Design',
    timeline: '4–6 Weeks',
    summary:
      "StoneX approached Fortex Forge to design a cohesive suite of promotional assets and social media campaign creatives. Seeking to make investing feel accessible, trustworthy, and rewarding, we developed an authoritative visual language combining deep emerald hues, luminous accents, relatable human representation, and clear financial metaphors.",
    problem:
      "Digital investment platforms face significant consumer skepticism. Cluttered ads, confusing charts, and generic stock imagery often undermine credibility and fail to stop users scrolling on social feeds. StoneX needed promotional creatives that communicated security, simplicity, and tangible future prosperity in a fraction of a second.",
    approach:
      "We developed an unmistakable visual system built on StoneX's signature emerald palette and sleek, luminous UI elements. Each promotional asset was designed around a single, compelling narrative:\n\n1. 'Unlock Your Financial Future' — featuring an illuminated house-key metaphor connecting smart investments with real-world homeownership and tangible wealth.\n2. 'Grow Your Wealth with StoneX' — visualizing compounding growth through an illuminated money tree rooted in organic progress.\n3. 'Invest Smart. Live Better' — putting relatable, confident human emotion at the forefront to demonstrate that financial growth is personal and accessible.\n\nConsistent action triggers ('Start investing with StoneX today!'), clean hierarchy, and glowing emerald accents gave the campaign immediate recognition across social and paid acquisition channels.",
    outcome:
      "A high-performing collection of promotional creatives that gave StoneX a distinct, premium voice in the retail investment space. The campaign assets elevated creative consistency across feeds and positioned StoneX as an approachable, secure gateway to personal wealth creation.",
    deliverableHighlights: [
      { label: 'Signature Campaign Art Direction', desc: 'Deep emerald and luminous visual language engineered for thumb-stopping feed recognition.' },
      { label: 'Core Wealth Narratives', desc: 'Three cohesive visual campaigns translating complex investing into tangible life milestones.' },
      { label: 'Multi-Channel Social Suite', desc: 'Ready-to-deploy campaign creatives calibrated for Instagram, LinkedIn, and paid digital.' },
    ],
    gallery: [
      {
        id: 'stonex-invest',
        src: '/assets/work/stonex/invest-smart.png',
        alt: "StoneX — 'Invest Smart. Live Better'",
        caption: "Humanizing Wealth: 'Invest Smart. Live Better' creative putting confident human connection and approachable investing first.",
      },
      {
        id: 'stonex-grow',
        src: '/assets/work/stonex/grow-wealth.png',
        alt: "StoneX — 'Grow Your Wealth with StoneX'",
        caption: "Compounding Growth: 'Grow Your Wealth with StoneX' visual metaphor highlighting personalized strategies and organic portfolio appreciation.",
      },
      {
        id: 'stonex-unlock',
        src: '/assets/work/stonex/unlock-future.png',
        alt: "StoneX — 'Unlock Your Financial Future'",
        caption: "Asset Security: 'Unlock Your Financial Future' linking sound investment solutions directly to real-world financial independence.",
      },
    ],
  },

  // ── 06: Cadence — Collaborative SaaS Workspace Product ────────────────────
  {
    id: 'cadence',
    client: 'Cadence',
    title: 'Real-time digital product built for team velocity.',
    tagline: 'Brand positioning and responsive web & mobile workspace interface for a collaborative platform.',
    type: ['brand-strategy', 'web-design'],
    categories: ['Brand Strategy', 'Website', 'Product'],
    coverImage: '/assets/work/cadence/cover.webp',
    coverBg: 'bg-[#0F131A]',
    tags: ['Product', 'Web & Mobile UI'],
    isFeatured: false,
    caseStudyHref: '/work/cadence',
    year: 2025,
    industry: 'Productivity & Team Communication',
    servicesLabel: 'Brand Strategy, Product UI & Responsive Website',
    timeline: '4–6 Weeks',
    summary:
      'Cadence unites asynchronous team messaging, live client threads, and milestone tracking inside one focused workspace. Fortex Forge partnered with the founding team to refine their market positioning and craft a responsive desktop and mobile interface system built for zero cognitive friction.',
    problem:
      'Growing teams bounce between bloated chat apps, scattered docs, and noisy project boards. Cadence needed an interface and brand positioning that communicated calm clarity—making cross-functional collaboration feel effortless on both wide displays and mobile phones.',
    approach:
      'We structured a dark-slate high-contrast UI hierarchy anchored by focused cobalt interaction states, clear thread separation, and synchronized desktop-to-mobile responsive patterns so teams move seamlessly between desk and transit.',
    outcome:
      'Cadence launched with a cohesive cross-device interface language and sharply differentiated positioning, turning early product walkthroughs into confident team adoptions.',
    deliverableHighlights: [
      { label: 'Product Positioning', desc: 'Sharpened narrative contrasting focused execution against noisy workplace chat tools.' },
      { label: 'Desktop & Mobile Workspace UI', desc: 'High-contrast dark-slate interface tokens engineered for long-session readability.' },
      { label: 'Component Pattern Library', desc: 'Unified messaging, timeline telemetry, and quick-action cards scaled across viewports.' },
    ],
    gallery: [
      {
        id: 'cadence-tablet-desktop',
        src: cadenceTabletWorkspaceImg,
        alt: 'Cadence sprint milestone board and team chat synchronized on iPad Pro and Studio Display',
        caption: 'Tablet & Desktop Sync — Live sprint milestone tracker and async team thread view scaled between iPad Pro and wide desktop monitors.',
      },
      {
        id: 'cadence-web-app-view',
        boardId: 'cadence-desktop-app',
        alt: 'Cadence full desktop web application workspace screenshot',
        caption: 'Workspace Screen Capture — Multi-pane web application uniting project channels, live client threads, and sprint velocity telemetry.',
      },
      {
        id: 'cadence-marketing-web',
        boardId: 'cadence-marketing-site',
        alt: 'Cadence public marketing website homepage screenshot',
        caption: 'Marketing Website Flagship — High-contrast landing architecture built to communicate product clarity and drive qualified team trials.',
      },
      {
        id: 'cadence-mobile-app',
        boardId: 'cadence-mobile-screens',
        alt: 'Cadence three mobile companion screens for threads, milestones, and approvals',
        caption: 'Mobile Companion Views — Focused iOS & web mobile screens keeping threads, sprint progress, and approvals one thumb away.',
      },
      {
        id: 'cadence-token-kit',
        boardId: 'cadence-ui-system',
        alt: 'Cadence dark slate and cobalt UI component design tokens',
        caption: 'Interface Token Kit — Low-glare slate surface hierarchy paired with crisp cobalt triggers and command-palette interactions.',
      },
    ],
  },
]

export function getProjectBySlug(slug?: string): Project | undefined {
  if (!slug) return undefined
  if (slug === 'calloway') return projects.find((p) => p.id === 'klinara')
  if (slug === 'axiom') return projects.find((p) => p.id === 'kestrel')
  return projects.find((p) => p.id === slug)
}
