// ─── Content Type Definitions ─────────────────────────────────────────────
// All shared data interfaces for the Fortex Forge site.
// Pages import these interfaces; data files implement them.

// ── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  /** Optionally highlight as "active" via the current route */
  exact?: boolean
}

// ── Services ────────────────────────────────────────────────────────────────

export type ServiceTier = 'foundation' | 'growth' | 'complete'

export interface ServiceFeature {
  label: string
  included: boolean
}

export interface Service {
  id: string
  name: string
  tagline: string
  description: string
  deliverables: string[]
  /** Optional pricing tier this service maps to */
  tier?: ServiceTier
}

// ── Pricing ─────────────────────────────────────────────────────────────────

export interface PricingPlan {
  id: ServiceTier
  name: string
  label: string         // Short display label, e.g. "The Foundation"
  price: string         // e.g. "£4,800"
  priceNote?: string    // e.g. "one-time project fee"
  description: string
  highlight: boolean    // Show as the recommended / featured plan
  features: ServiceFeature[]
  cta: string
}

// ── Projects / Work ──────────────────────────────────────────────────────────

export type ProjectType =
  | 'brand-strategy'
  | 'visual-identity'
  | 'web-design'
  | 'full-engagement'

/** Category label used in the filter UI strip */
export type ProjectCategory = 'Brand Strategy' | 'Identity' | 'Website' | 'Product'

/** A single verified result metric — only use with real, approved values */
export interface ProjectMetric {
  value: string
  label: string
  /** Optional clarifying context, e.g. "post-launch, 90 days" */
  qualifier?: string
}

export type GalleryBoardId =
  | 'haven-logo-system'
  | 'haven-palette-type'
  | 'haven-web-residence'
  | 'haven-mobile-screens'
  | 'klinara-responsive-pair'
  | 'klinara-booking-screen'
  | 'klinara-mobile-triage'
  | 'kestrel-monogram-grid'
  | 'kestrel-stationery-placement'
  | 'kestrel-material-spec'
  | 'kestrel-monograph-spread'
  | 'cadence-desktop-app'
  | 'cadence-marketing-site'
  | 'cadence-mobile-screens'
  | 'cadence-ui-system'

/** A gallery proof item for case-study detail pages (photograph or studio visual board) */
export interface ProjectGalleryItem {
  id: string
  src?: string
  boardId?: GalleryBoardId
  alt: string
  caption?: string
}

/** Interactive multi-phase breakdown panel for flagship case studies */
export interface CaseStudyStep {
  num: string
  label: string
  title: string
  desc: string
  metrics: ProjectMetric[]
}

/** Concrete system output highlight for case study detail views */
export interface DeliverableHighlight {
  label: string
  desc: string
}

export interface Project {
  id: string
  client: string
  /** Hero display title / headline */
  title: string
  /** One-line outcome summary shown on cards */
  tagline: string
  type: ProjectType[]
  /** UI filter categories */
  categories: ProjectCategory[]
  coverImage: string      // /assets/work/{id}/cover.webp or imported asset
  /** Tailwind bg class for placeholder/backdrop when image loads or is contained */
  coverBg?: string
  /** True for square graphic identity/campaign boards displayed uncropped inside 16:9 card frames */
  coverContain?: boolean
  /** True for 1:1 square boards framed in a centered square showcase stage on /work/:slug */
  squareHeroStage?: boolean
  tags: string[]
  isFeatured: boolean
  /** Optional: path to case-study route, e.g. /work/haven */
  caseStudyHref?: string
  year: number
  // ── Case-study fields (all optional — only populate with approved info) ──
  industry?: string
  servicesLabel?: string
  timeline?: string
  summary?: string
  problem?: string
  approach?: string
  outcome?: string
  /** Interactive stepped transformation breakdown (e.g., Challenge / Approach / Solution / Results) */
  caseStudySteps?: CaseStudyStep[]
  /** Key deliverables engineered for this client */
  deliverableHighlights?: DeliverableHighlight[]
  /** Verified result metrics only */
  metrics?: ProjectMetric[]
  /** Approved client testimonial — omit if none exists */
  testimonial?: {
    quote: string
    author: string
    title: string
    company: string
  }
  gallery?: ProjectGalleryItem[]
  seo?: {
    title?: string
    description?: string
  }
}

// ── Fortex Insight Publication Taxonomy ──────────────────────────────────────

/** Legacy category union retained for backwards compatibility with existing records */
export type InsightCategory =
  | 'brand-strategy'
  | 'visual-identity'
  | 'growth'
  | 'perspective'
  | 'process'

/** Canonical 5 Editorial Pillars */
export type InsightCategorySlug =
  | 'business'
  | 'brand-design'
  | 'technology'
  | 'ai-digital-systems'
  | 'developments'

/** Canonical 4 Content Format Labels */
export type InsightFormat =
  | 'insight'
  | 'perspective'
  | 'company-news'
  | 'product-update'

/** Publication workflow statuses */
export type InsightArticleStatus = 'draft' | 'in_review' | 'approved' | 'published'

export type AuthorRole = 'founder' | 'editor' | 'contributor'

export interface InsightAuthorSocials {
  linkedin?: string
  twitter?: string
  website?: string
}

export interface InsightAuthorRecord {
  uid: string
  slug: string
  name: string
  title: string
  bio: string
  role: AuthorRole
  photoUrl: string
  socials?: InsightAuthorSocials
}

export interface InsightCategoryDefinition {
  slug: InsightCategorySlug
  name: string
  shortName: string
  description: string
  order: number
}

export interface InsightProductDefinition {
  slug: string
  name: string
  url: string
  description: string
  ctaLabel: string
}

export interface InsightAuthor {
  name: string
  role: string
  avatarSrc?: string
}

export interface Insight {
  id: string                  // Canonical URL slug (never mutated on legacy items)
  slug?: string               // Alias matching id for Firestore schema clarity
  title: string
  excerpt: string
  /** Legacy field preserved for backward compatibility */
  category: InsightCategory
  /** Canonical primary pillar (exactly 1 per article) */
  categorySlug: InsightCategorySlug
  categoryLabel: string
  /** Canonical editorial format label */
  format: InsightFormat
  tags: string[]
  productSlugs: string[]
  authorId: string
  author: InsightAuthor
  publishedAt: string         // ISO 8601 date string
  updatedAt?: string          // ISO 8601 date string
  readTime: string            // e.g. "8 min read"
  readingTime?: number        // Numeric minutes for Firestore schema parity
  coverImage: string          // /assets/insights/{id}/cover.webp, bundled import, or Storage URL
  coverAlt: string
  href: string                // Route: /insights/{id}
  isFeatured: boolean
  isEditorsPick: boolean
  // ── Article detail fields ──
  /** Long-form article body as HTML string (sanitized on render for CMS entries) */
  content?: string
  /** Explicit related article slugs. Falls back to same-category articles if omitted. */
  relatedArticles?: string[]
  status?: InsightArticleStatus
  seoTitle?: string
  seoDescription?: string
  seo?: {
    title?: string
    description?: string
    ogImage?: string
  }
  /** Internal origin marker so the UI and Admin CMS know whether Firestore owns the record */
  source?: 'local' | 'firestore'
  createdByUid?: string
}

export interface EditorialRevision {
  id: string
  articleSlug: string
  editorUid: string
  editorName: string
  status: InsightArticleStatus
  summary: string
  createdAtMs: number
}

export interface DispatchSubscriber {
  id: string
  email: string
  source: string
  createdAtMs: number
}

// ── FAQs ──────────────────────────────────────────────────────────────────────

export interface FAQ {
  id: string
  question: string
  answer: string              // Supports plain text; render with whitespace-pre-line
  /** Optional: which page context this FAQ belongs to */
  context?: 'home' | 'services' | 'contact' | 'global'
}

// ── Team / People ────────────────────────────────────────────────────────────

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  avatarSrc?: string          // /assets/about/team/{id}.webp
  linkedinHref?: string
}

// ── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string
  quote: string
  author: string
  title: string
  company: string
  avatarSrc?: string
}

// ── Contact Form ─────────────────────────────────────────────────────────────

export type ServiceScope =
  | 'brand-strategy'
  | 'brand-identity'
  | 'web-design'
  | 'complete-engagement'
  | 'advisory'
  | 'other'

export type BudgetRange =
  | '2k-5k'
  | '5k-10k'
  | '10k-20k'
  | '20k-plus'
  | 'not-sure'

export type LaunchWindow =
  | 'asap'
  | '1-3-months'
  | '3-6-months'
  | '6-plus-months'

export interface ContactFormData {
  fullName: string
  workEmail: string
  phone?: string
  company?: string
  scopes: ServiceScope[]
  challenge: string
  challengeType: string
  budgetRange: BudgetRange | ''
  launchWindow: LaunchWindow | ''
  additionalContext?: string
}
