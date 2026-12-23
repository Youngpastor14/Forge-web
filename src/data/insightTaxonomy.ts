import { FOUNDER } from '@/data/brand'
import type {
  InsightAuthorRecord,
  InsightCategoryDefinition,
  InsightCategorySlug,
  InsightFormat,
  InsightProductDefinition,
} from '@/types/content'

// ─── 5 Editorial Pillars (Categories) ─────────────────────────────────────────
// Canonical taxonomy governing /insights, /insights/articles, and /insights/category/:slug.
// Every published article belongs to exactly 1 primary categorySlug so counts never inflate.
export const INSIGHT_CATEGORIES: InsightCategoryDefinition[] = [
  {
    slug: 'business',
    name: 'Business & Entrepreneurship',
    shortName: 'Business',
    description:
      'Positioning, pricing power, founder decision-making, and the commercial foundations that compound long-term value.',
    order: 1,
  },
  {
    slug: 'brand-design',
    name: 'Brand & Design',
    shortName: 'Brand & Design',
    description:
      'Identity systems, typography, visual cohesion, and the structural craft that earns trust before the first conversation.',
    order: 2,
  },
  {
    slug: 'technology',
    name: 'Technology & Innovation',
    shortName: 'Technology',
    description:
      'Web engineering, performance as perception, mobile ergonomics, and product architecture built for modern buyers.',
    order: 3,
  },
  {
    slug: 'ai-digital-systems',
    name: 'AI & Digital Systems',
    shortName: 'AI & Systems',
    description:
      'Practical digital infrastructure, automation systems, and thoughtful software workflows powering ambitious operators.',
    order: 4,
  },
  {
    slug: 'developments',
    name: 'Company & Product Developments',
    shortName: 'Developments',
    description:
      'Official Fortex Forge announcements, partnership launches, and release notes across our products and ecosystem.',
    order: 5,
  },
]

export const INSIGHT_CATEGORY_MAP: Record<InsightCategorySlug, InsightCategoryDefinition> =
  INSIGHT_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.slug] = cat
      return acc
    },
    {} as Record<InsightCategorySlug, InsightCategoryDefinition>
  )

// ─── 4 Content Format Labels ──────────────────────────────────────────────────
export interface InsightFormatMeta {
  slug: InsightFormat
  label: string
  shortLabel: string
  description: string
  badgeClass: string
}

export const INSIGHT_FORMATS: InsightFormatMeta[] = [
  {
    slug: 'insight',
    label: 'INSIGHT',
    shortLabel: 'Insight',
    description: 'Deep educational guides and practical operating frameworks.',
    badgeClass: 'bg-forge-blue-soft text-forge-blue border-forge-blue/20',
  },
  {
    slug: 'perspective',
    label: 'PERSPECTIVE',
    shortLabel: 'Perspective',
    description: 'Sharp editorial opinions, analysis, and industry commentary.',
    badgeClass: 'bg-forge-ink text-white border-forge-ink',
  },
  {
    slug: 'company-news',
    label: 'COMPANY NEWS',
    shortLabel: 'Company News',
    description: 'Official announcements, partnerships, and studio milestones.',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    slug: 'product-update',
    label: 'PRODUCT UPDATE',
    shortLabel: 'Product Update',
    description: 'Release notes and milestones across Wagora, Clavex, and future builds.',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
]

export const INSIGHT_FORMAT_MAP: Record<InsightFormat, InsightFormatMeta> =
  INSIGHT_FORMATS.reduce(
    (acc, item) => {
      acc[item.slug] = item
      return acc
    },
    {} as Record<InsightFormat, InsightFormatMeta>
  )

// ─── Fortex Ecosystem Products ────────────────────────────────────────────────
export const INSIGHT_PRODUCTS: InsightProductDefinition[] = [
  {
    slug: 'fortex-forge',
    name: 'Fortex Forge',
    url: 'https://fortexforge.com/services',
    description: 'Brand strategy, identity systems, and high-conviction web architecture for ambitious founders.',
    ctaLabel: 'Explore Fortex Forge',
  },
  {
    slug: 'fortex-partners',
    name: 'Fortex Partners',
    url: 'https://partners.fortexforge.com',
    description: 'An independent sales partnership programme by Fortex Forge. Introduce businesses to digital solutions and earn commissions on eligible projects.',
    ctaLabel: 'Become a Fortex Partner',
  },
  {
    slug: 'wagora',
    name: 'Wagora',
    url: 'https://fortexforge.com/work',
    description: 'Digital product initiative developed within the Fortex Forge ecosystem.',
    ctaLabel: 'Explore Wagora',
  },
  {
    slug: 'clavex',
    name: 'Clavex',
    url: 'https://fortexforge.com/work',
    description: 'Emerging software product built for operational clarity and speed.',
    ctaLabel: 'Explore Clavex',
  },
]

export const INSIGHT_PRODUCT_MAP: Record<string, InsightProductDefinition> =
  INSIGHT_PRODUCTS.reduce(
    (acc, prod) => {
      acc[prod.slug] = prod
      return acc
    },
    {} as Record<string, InsightProductDefinition>
  )

// ─── Default Seed Authors ─────────────────────────────────────────────────────
export const FOUNDER_AUTHOR_ID = 'ayobami-egbewole'

export const DEFAULT_AUTHORS: InsightAuthorRecord[] = [
  {
    uid: FOUNDER_AUTHOR_ID,
    slug: 'ayobami-egbewole',
    name: FOUNDER.name,
    title: 'Founder & Creative Director, Fortex Forge Ltd',
    bio: 'Ayobami Egbewole leads strategy, brand architecture, and digital systems at Fortex Forge Ltd. His writing examines how positioning clarity, design restraint, and purposeful technology help founders build companies buyers trust on sight.',
    role: 'founder',
    photoUrl: FOUNDER.portraitSrc,
    socials: {
      linkedin: 'https://www.linkedin.com/company/fortexforge/',
      website: 'https://fortexforge.com',
    },
  },
]

export function getCategoryName(slug: InsightCategorySlug): string {
  return INSIGHT_CATEGORY_MAP[slug]?.name ?? 'Business & Entrepreneurship'
}

export function getFormatMeta(format: InsightFormat): InsightFormatMeta {
  return INSIGHT_FORMAT_MAP[format] ?? INSIGHT_FORMAT_MAP.insight
}
