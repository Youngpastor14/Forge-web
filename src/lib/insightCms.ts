import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import { auth, db, isFirebaseConfigured, storage } from '@/lib/firebase'
import { canonicalInsights } from '@/data/insights'
import {
  DEFAULT_AUTHORS,
  FOUNDER_AUTHOR_ID,
  INSIGHT_CATEGORIES,
  INSIGHT_CATEGORY_MAP,
  INSIGHT_FORMAT_MAP,
  INSIGHT_PRODUCTS,
  getCategoryName,
} from '@/data/insightTaxonomy'
import { FOUNDER } from '@/data/brand'
import type {
  AuthorRole,
  DispatchSubscriber,
  EditorialRevision,
  Insight,
  InsightArticleStatus,
  InsightAuthorRecord,
  InsightCategory,
  InsightCategoryDefinition,
  InsightCategorySlug,
  InsightFormat,
  InsightProductDefinition,
} from '@/types/content'
import { OperationType, handleFirestoreError } from '@/lib/insightsEngagement'

// ─── Blueprint-Synchronized Constants ─────────────────────────────────────────
export const SLUG_PATTERN = /^[a-z0-9-]+$/
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const MAX_TITLE_LEN = 160
export const MAX_EXCERPT_LEN = 500
export const MAX_BODY_LEN = 60000
export const MAX_ALT_LEN = 240
export const MAX_SEO_TITLE_LEN = 120
export const MAX_SEO_DESC_LEN = 320
export const MAX_TAGS = 10
export const MAX_PRODUCTS = 6
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']

// ─── Utilities ────────────────────────────────────────────────────────────────
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96)
}

export function computeReadingTimeMinutes(htmlOrText: string): number {
  const plain = htmlOrText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!plain) return 1
  const words = plain.split(' ').filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

export function formatReadingTimeLabel(minutes?: number, fallback?: string): string {
  if (typeof minutes === 'number' && Number.isFinite(minutes) && minutes > 0) {
    return `${Math.round(minutes)} min read`
  }
  return fallback || '5 min read'
}

export function formatPublishedDate(iso: string, style: 'short' | 'long' = 'short'): string {
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return iso
  return parsed.toLocaleDateString('en-GB', {
    day: style === 'long' ? 'numeric' : undefined,
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  })
}

export function isValidSafeUrl(url: string): boolean {
  const trimmed = url.trim()
  if (!trimmed) return false
  if (trimmed.startsWith('/')) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

/**
 * Strips script tags, event handlers, and unsafe URL protocols before rendering
 * any CMS-authored HTML body through dangerouslySetInnerHTML.
 */
export function sanitizeArticleHtml(raw: string): string {
  if (!raw) return ''
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return raw
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '')
  }

  const parser = new DOMParser()
  const docHtml = parser.parseFromString(raw, 'text/html')

  const blockedTags = ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'meta', 'link']
  for (const tag of blockedTags) {
    docHtml.querySelectorAll(tag).forEach((el) => el.remove())
  }

  docHtml.querySelectorAll('*').forEach((el) => {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase()
      const value = attr.value.trim().toLowerCase()
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name)
      } else if ((name === 'href' || name === 'src') && value.startsWith('javascript:')) {
        el.removeAttribute(attr.name)
      } else if (name === 'src' && value.startsWith('data:') && !value.startsWith('data:image/')) {
        el.removeAttribute(attr.name)
      }
    }
    if (el.tagName.toLowerCase() === 'a') {
      const href = el.getAttribute('href') || ''
      if (href.startsWith('http://') || href.startsWith('https://')) {
        el.setAttribute('rel', 'noopener noreferrer')
      }
    }
  })

  return docHtml.body.innerHTML
}

function timestampToIso(value: unknown, fallback?: string): string {
  if (typeof value === 'string' && value.trim()) return value
  if (value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString()
  }
  if (value instanceof Date) return value.toISOString()
  return fallback || new Date().toISOString()
}

function timestampToMs(value: unknown): number {
  if (value && typeof (value as Timestamp).toMillis === 'function') {
    return (value as Timestamp).toMillis()
  }
  if (typeof value === 'string') {
    const ms = new Date(value).getTime()
    return Number.isNaN(ms) ? Date.now() : ms
  }
  if (value instanceof Date) return value.getTime()
  return Date.now()
}

function mapLegacyCategory(slug: InsightCategorySlug): InsightCategory {
  if (slug === 'brand-design') return 'visual-identity'
  if (slug === 'technology' || slug === 'ai-digital-systems') return 'process'
  if (slug === 'developments') return 'perspective'
  return 'brand-strategy'
}

function mapFirestoreArticle(
  id: string,
  data: Record<string, unknown>,
  authorsByUid: Map<string, InsightAuthorRecord>
): Insight {
  const slug = typeof data.slug === 'string' && SLUG_PATTERN.test(data.slug) ? data.slug : id
  const rawCategorySlug = data.categorySlug
  const categorySlug: InsightCategorySlug =
    typeof rawCategorySlug === 'string' && rawCategorySlug in INSIGHT_CATEGORY_MAP
      ? (rawCategorySlug as InsightCategorySlug)
      : 'business'

  const rawFormat = data.format
  const format: InsightFormat =
    typeof rawFormat === 'string' && rawFormat in INSIGHT_FORMAT_MAP
      ? (rawFormat as InsightFormat)
      : 'insight'

  const rawStatus = data.status
  const status: InsightArticleStatus =
    rawStatus === 'draft' ||
    rawStatus === 'in_review' ||
    rawStatus === 'approved' ||
    rawStatus === 'published'
      ? rawStatus
      : 'draft'

  const authorId =
    typeof data.authorId === 'string' && data.authorId ? data.authorId : FOUNDER_AUTHOR_ID
  const matchedAuthor =
    authorsByUid.get(authorId) ??
    [...authorsByUid.values()].find((a) => a.slug === authorId) ??
    DEFAULT_AUTHORS[0]

  const body = typeof data.body === 'string' ? data.body : ''
  const readingTimeNum =
    typeof data.readingTime === 'number' && data.readingTime > 0
      ? Math.round(data.readingTime)
      : computeReadingTimeMinutes(body)

  const publishedAt = timestampToIso(data.publishedAt)
  const updatedAt = data.updatedAt ? timestampToIso(data.updatedAt) : undefined
  const coverImage =
    typeof data.coverImage === 'string' && isValidSafeUrl(data.coverImage)
      ? data.coverImage
      : '/assets/insights/the-trust-deficit/cover.webp'

  return {
    id: slug,
    slug,
    title: typeof data.title === 'string' ? data.title : 'Untitled Article',
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    category: mapLegacyCategory(categorySlug),
    categorySlug,
    categoryLabel: getCategoryName(categorySlug),
    format,
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === 'string').slice(0, MAX_TAGS)
      : [],
    productSlugs: Array.isArray(data.productSlugs)
      ? data.productSlugs.filter((p): p is string => typeof p === 'string').slice(0, MAX_PRODUCTS)
      : [],
    authorId,
    author: {
      name: matchedAuthor?.name ?? FOUNDER.name,
      role: matchedAuthor?.title ?? FOUNDER.role,
      avatarSrc: matchedAuthor?.photoUrl || FOUNDER.portraitSrc,
    },
    publishedAt,
    updatedAt,
    readTime: formatReadingTimeLabel(readingTimeNum),
    readingTime: readingTimeNum,
    coverImage,
    coverAlt: typeof data.coverAlt === 'string' ? data.coverAlt : '',
    href: `/insights/${slug}`,
    isFeatured: Boolean(data.isFeatured),
    isEditorsPick: Boolean(data.isEditorsPick),
    content: body,
    status,
    relatedArticles: Array.isArray(data.relatedArticles)
      ? data.relatedArticles.filter((s): s is string => typeof s === 'string').slice(0, 4)
      : undefined,
    seoTitle: typeof data.seoTitle === 'string' ? data.seoTitle : undefined,
    seoDescription: typeof data.seoDescription === 'string' ? data.seoDescription : undefined,
    source: 'firestore',
    createdByUid: typeof data.createdByUid === 'string' ? data.createdByUid : undefined,
  }
}

function mapFirestoreAuthor(uid: string, data: Record<string, unknown>): InsightAuthorRecord {
  const rawRole = data.role
  const role: AuthorRole =
    rawRole === 'founder' || rawRole === 'editor' || rawRole === 'contributor'
      ? rawRole
      : 'contributor'
  const socials =
    data.socials && typeof data.socials === 'object'
      ? (data.socials as Record<string, unknown>)
      : {}
  return {
    uid,
    slug: typeof data.slug === 'string' && data.slug ? data.slug : uid,
    name: typeof data.name === 'string' && data.name ? data.name : 'Fortex Author',
    title: typeof data.title === 'string' ? data.title : 'Contributor',
    bio: typeof data.bio === 'string' ? data.bio : '',
    role,
    photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : FOUNDER.portraitSrc,
    socials: {
      linkedin: typeof socials.linkedin === 'string' ? socials.linkedin : undefined,
      twitter: typeof socials.twitter === 'string' ? socials.twitter : undefined,
      website: typeof socials.website === 'string' ? socials.website : undefined,
    },
  }
}

// ─── Session Cache (Prevents Redundant Firestore Reads) ──────────────────────
let publishedCache: { at: number; articles: Insight[] } | null = null
let authorsCache: { at: number; authors: InsightAuthorRecord[] } | null = null
const CACHE_TTL_MS = 60_000

export function invalidateInsightCaches(): void {
  publishedCache = null
  authorsCache = null
}

// ─── Public Read Layer (Merges Live Firestore Over Bundled Legacy Data) ───────
export async function loadAuthors(force = false): Promise<InsightAuthorRecord[]> {
  if (!force && authorsCache && Date.now() - authorsCache.at < CACHE_TTL_MS) {
    return authorsCache.authors
  }

  const merged = new Map<string, InsightAuthorRecord>()
  for (const author of DEFAULT_AUTHORS) {
    merged.set(author.uid, author)
  }

  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(query(collection(db, 'authors'), limit(50)))
      snap.forEach((d) => {
        merged.set(d.id, mapFirestoreAuthor(d.id, d.data() as Record<string, unknown>))
      })
    } catch {
      // Fall back gracefully to bundled author records when offline or unseeded
    }
  }

  const list = [...merged.values()].sort((a, b) => {
    const rank = (r: AuthorRole) => (r === 'founder' ? 0 : r === 'editor' ? 1 : 2)
    return rank(a.role) - rank(b.role) || a.name.localeCompare(b.name)
  })
  authorsCache = { at: Date.now(), authors: list }
  return list
}

export async function loadPublishedArticles(force = false): Promise<Insight[]> {
  if (!force && publishedCache && Date.now() - publishedCache.at < CACHE_TTL_MS) {
    return publishedCache.articles
  }

  const merged = new Map<string, Insight>()
  for (const legacy of canonicalInsights) {
    merged.set(legacy.id, legacy)
  }

  if (isFirebaseConfigured && db) {
    try {
      const [authorsList, snap] = await Promise.all([
        loadAuthors(force),
        getDocs(
          query(
            collection(db, 'articles'),
            where('status', '==', 'published'),
            limit(100)
          )
        ),
      ])
      const authorsByUid = new Map(authorsList.map((a) => [a.uid, a]))
      snap.forEach((d) => {
        const mapped = mapFirestoreArticle(d.id, d.data() as Record<string, unknown>, authorsByUid)
        merged.set(mapped.id, mapped)
      })
    } catch {
      // Preserve instant rendering of all 15 legacy articles if Firestore is unavailable
    }
  }

  const list = [...merged.values()].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
  publishedCache = { at: Date.now(), articles: list }
  return list
}

export async function loadArticleBySlug(
  slug: string,
  includeDraftForAuth = false
): Promise<Insight | null> {
  if (!SLUG_PATTERN.test(slug)) return null

  if (isFirebaseConfigured && db) {
    try {
      const [authorsList, snap] = await Promise.all([
        loadAuthors(),
        getDoc(doc(db, 'articles', slug)),
      ])
      if (snap.exists()) {
        const authorsByUid = new Map(authorsList.map((a) => [a.uid, a]))
        const article = mapFirestoreArticle(
          snap.id,
          snap.data() as Record<string, unknown>,
          authorsByUid
        )
        if (article.status === 'published' || includeDraftForAuth) {
          return article
        }
      }
    } catch {
      // Fall back to legacy article if present or permission denied on private draft
    }
  }

  return canonicalInsights.find((i) => i.id === slug) ?? null
}

export function getCategoriesList(): InsightCategoryDefinition[] {
  return [...INSIGHT_CATEGORIES].sort((a, b) => a.order - b.order)
}

export function getProductsList(): InsightProductDefinition[] {
  return INSIGHT_PRODUCTS
}

export function computeCategoryCounts(articles: Insight[]): Record<InsightCategorySlug, number> {
  const counts: Record<InsightCategorySlug, number> = {
    business: 0,
    'brand-design': 0,
    technology: 0,
    'ai-digital-systems': 0,
    developments: 0,
  }
  for (const article of articles) {
    if (article.categorySlug in counts) {
      counts[article.categorySlug] += 1
    }
  }
  return counts
}

// ─── Forge Dispatch Subscription (Firestore + Formspree Graceful Fallback) ────
export async function submitDispatchSubscription(
  email: string,
  source: string
): Promise<'firestore' | 'formspree'> {
  const cleanEmail = email.trim().toLowerCase()
  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 160) {
    throw new Error('Please enter a valid email address.')
  }

  const safeSource = source.trim().slice(0, 80) || 'Fortex Insight'

  if (isFirebaseConfigured && db) {
    const subId = `sub-${cleanEmail.replace(/[^a-z0-9]/g, '_').slice(0, 96)}`
    try {
      await setDoc(doc(db, 'subscriptions', subId), {
        email: cleanEmail,
        source: safeSource,
        createdAt: serverTimestamp(),
      })
      return 'firestore'
    } catch (error) {
      const code =
        error && typeof error === 'object' && 'code' in error
          ? String((error as { code?: unknown }).code).toLowerCase()
          : ''
      const msg = error instanceof Error ? error.message.toLowerCase() : ''
      if (code.includes('already-exists') || msg.includes('already exists')) {
        return 'firestore'
      }
      // If Firestore rules aren't deployed yet or reject the write, fall back to Formspree
      // rather than silently dropping the subscriber.
      if (!code.includes('permission') && !msg.includes('permission')) {
        handleFirestoreError(error, OperationType.CREATE, `subscriptions/${subId}`)
      }
    }
  }

  const res = await fetch('https://formspree.io/f/myekkzkz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      email: cleanEmail,
      source: safeSource,
      _subject: 'Fortex Insight — Forge Dispatch Subscription',
    }),
  })
  if (!res.ok) {
    throw new Error('Could not complete your subscription right now. Please try again.')
  }
  return 'formspree'
}

// ─── Protected Admin CMS Queries & Mutations ──────────────────────────────────
export async function loadAllAdminArticles(options: {
  isEditorOrFounder: boolean
  uid: string
}): Promise<Insight[]> {
  if (!db) return [...canonicalInsights]
  const authorsList = await loadAuthors(true)
  const authorsByUid = new Map(authorsList.map((a) => [a.uid, a]))

  const path = 'articles'
  try {
    const q = options.isEditorOrFounder
      ? query(collection(db, path), limit(150))
      : query(collection(db, path), where('createdByUid', '==', options.uid), limit(100))
    const snap = await getDocs(q)
    const firestoreArticles = snap.docs.map((d) =>
      mapFirestoreArticle(d.id, d.data() as Record<string, unknown>, authorsByUid)
    )
    const bySlug = new Map<string, Insight>()
    if (options.isEditorOrFounder) {
      for (const legacy of canonicalInsights) {
        bySlug.set(legacy.id, legacy)
      }
    }
    for (const remote of firestoreArticles) {
      bySlug.set(remote.id, remote)
    }
    return [...bySlug.values()].sort(
      (a, b) => new Date(b.updatedAt || b.publishedAt).getTime() - new Date(a.updatedAt || a.publishedAt).getTime()
    )
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path)
  }
}

export interface SaveArticlePayload {
  slug: string
  title: string
  excerpt: string
  body: string
  coverImage: string
  coverAlt: string
  authorId: string
  categorySlug: InsightCategorySlug
  format: InsightFormat
  tags: string[]
  productSlugs: string[]
  status: InsightArticleStatus
  isFeatured: boolean
  isEditorsPick: boolean
  publishedAt: string
  seoTitle: string
  seoDescription: string
  revisionSummary?: string
  editorName: string
}

export async function saveArticle(
  payload: SaveArticlePayload,
  options: { isExistingInFirestore: boolean; isEditorOrFounder: boolean }
): Promise<void> {
  if (!db || !auth?.currentUser) {
    throw new Error('You must be signed in to save articles.')
  }

  const slug = slugify(payload.slug || payload.title)
  if (!SLUG_PATTERN.test(slug) || slug.length < 2) {
    throw new Error('Please provide a valid URL slug (letters, numbers, and hyphens only).')
  }

  const cleanTitle = payload.title.trim().slice(0, MAX_TITLE_LEN)
  if (cleanTitle.length < 3) {
    throw new Error('Article title must be at least 3 characters.')
  }

  const cleanExcerpt = payload.excerpt.trim().slice(0, MAX_EXCERPT_LEN)
  const cleanBody = payload.body.slice(0, MAX_BODY_LEN)
  const cleanCoverImage = isValidSafeUrl(payload.coverImage)
    ? payload.coverImage.trim()
    : '/assets/insights/the-trust-deficit/cover.webp'
  const cleanCoverAlt = payload.coverAlt.trim().slice(0, MAX_ALT_LEN)
  const cleanTags = payload.tags
    .map((t) => t.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, MAX_TAGS)
  const cleanProducts = payload.productSlugs
    .map((p) => p.trim().slice(0, 50))
    .filter(Boolean)
    .slice(0, MAX_PRODUCTS)
  const readingTime = computeReadingTimeMinutes(cleanBody)

  const targetStatus: InsightArticleStatus = options.isEditorOrFounder
    ? payload.status
    : payload.status === 'published' || payload.status === 'approved'
      ? 'in_review'
      : payload.status

  const refDoc = doc(db, 'articles', slug)
  const path = `articles/${slug}`

  const existingSnap = options.isExistingInFirestore ? await getDoc(refDoc) : null
  const isActuallyUpdate = Boolean(existingSnap?.exists())

  const baseData = {
    slug,
    title: cleanTitle,
    excerpt: cleanExcerpt,
    body: cleanBody,
    coverImage: cleanCoverImage,
    coverAlt: cleanCoverAlt,
    authorId: payload.authorId.trim().slice(0, 100) || FOUNDER_AUTHOR_ID,
    categorySlug: payload.categorySlug,
    format: payload.format,
    tags: cleanTags,
    productSlugs: cleanProducts,
    status: targetStatus,
    isFeatured: options.isEditorOrFounder ? Boolean(payload.isFeatured) : false,
    isEditorsPick: options.isEditorOrFounder ? Boolean(payload.isEditorsPick) : false,
    publishedAt: payload.publishedAt || new Date().toISOString().slice(0, 10),
    readingTime,
    seoTitle: payload.seoTitle.trim().slice(0, MAX_SEO_TITLE_LEN),
    seoDescription: payload.seoDescription.trim().slice(0, MAX_SEO_DESC_LEN),
    updatedAt: serverTimestamp(),
  }

  try {
    if (isActuallyUpdate) {
      await updateDoc(refDoc, baseData)
    } else {
      await setDoc(refDoc, {
        ...baseData,
        createdByUid: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      })
    }
  } catch (error) {
    handleFirestoreError(error, isActuallyUpdate ? OperationType.UPDATE : OperationType.CREATE, path)
  }

  // Record editorial revision snapshot (non-blocking)
  try {
    const revId = `rev-${Date.now().toString(36)}`
    await setDoc(doc(db, 'articles', slug, 'editorial_revisions', revId), {
      articleSlug: slug,
      editorUid: auth.currentUser.uid,
      editorName: payload.editorName.trim().slice(0, 80) || 'Editor',
      status: targetStatus,
      summary: (payload.revisionSummary || `Saved as ${targetStatus}`).slice(0, 240),
      createdAt: serverTimestamp(),
    })
  } catch {
    // Do not block primary article save if revision log write is skipped
  }

  invalidateInsightCaches()
}

export async function deleteArticleBySlug(slug: string): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.')
  const path = `articles/${slug}`
  try {
    await deleteDoc(doc(db, 'articles', slug))
    invalidateInsightCaches()
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path)
  }
}

export async function loadEditorialRevisions(slug: string): Promise<EditorialRevision[]> {
  if (!db || !SLUG_PATTERN.test(slug)) return []
  const path = `articles/${slug}/editorial_revisions`
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'), limit(15))
    )
    return snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        articleSlug: slug,
        editorUid: typeof data.editorUid === 'string' ? data.editorUid : '',
        editorName: typeof data.editorName === 'string' ? data.editorName : 'Editor',
        status: (data.status as InsightArticleStatus) || 'draft',
        summary: typeof data.summary === 'string' ? data.summary : 'Updated article',
        createdAtMs: timestampToMs(data.createdAt),
      }
    })
  } catch {
    return []
  }
}

export async function saveAuthorProfile(author: InsightAuthorRecord): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.')
  const id = slugify(author.uid || author.slug || author.name)
  if (!id) throw new Error('Please provide a valid author identifier.')
  const path = `authors/${id}`
  try {
    await setDoc(doc(db, 'authors', id), {
      slug: slugify(author.slug || author.name) || id,
      name: author.name.trim().slice(0, 80),
      title: author.title.trim().slice(0, 120),
      bio: author.bio.trim().slice(0, 800),
      role: author.role,
      photoUrl: author.photoUrl.trim().slice(0, 500),
      socials: {
        linkedin: author.socials?.linkedin?.trim().slice(0, 300) || '',
        twitter: author.socials?.twitter?.trim().slice(0, 300) || '',
        website: author.socials?.website?.trim().slice(0, 300) || '',
      },
      updatedAt: serverTimestamp(),
    })
    invalidateInsightCaches()
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path)
  }
}

export async function loadDispatchSubscribers(): Promise<DispatchSubscriber[]> {
  if (!db) return []
  const path = 'subscriptions'
  try {
    const snap = await getDocs(
      query(collection(db, path), orderBy('createdAt', 'desc'), limit(200))
    )
    return snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        email: typeof data.email === 'string' ? data.email : '',
        source: typeof data.source === 'string' ? data.source : 'Fortex Insight',
        createdAtMs: timestampToMs(data.createdAt),
      }
    })
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path)
  }
}

export async function deleteDispatchSubscriber(id: string): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.')
  const path = `subscriptions/${id}`
  try {
    await deleteDoc(doc(db, 'subscriptions', id))
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path)
  }
}

// ─── Firebase Storage Image Upload ────────────────────────────────────────────
export async function uploadCoverImage(
  file: File,
  folder: 'covers' | 'authors',
  slugHint: string,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (!storage) {
    throw new Error(
      'Firebase Storage is not initialized. Verify storageBucket is configured and Storage is enabled in Firebase Console.'
    )
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG, WebP, or AVIF image.')
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image must be 5 MB or smaller.')
  }

  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
  const cleanSlug = slugify(slugHint) || 'asset'
  const storagePath = `insights/${folder}/${cleanSlug}-${Date.now()}.${ext}`
  const storageRef = ref(storage, storagePath)

  return new Promise<string>((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
      cacheControl: 'public, max-age=31536000, immutable',
    })
    task.on(
      'state_changed',
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100))
        }
      },
      (err) => reject(err),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref)
          resolve(url)
        } catch (err) {
          reject(err)
        }
      }
    )
  })
}

// ─── Idempotent One-Click Legacy Seed (Founder Action Only) ───────────────────
export async function seedLegacyContentToFirestore(): Promise<{
  articlesSynced: number
  categoriesSynced: number
  productsSynced: number
}> {
  if (!db || !auth?.currentUser) {
    throw new Error('Sign in as founder to seed legacy content.')
  }

  // Categories (5)
  let categoriesSynced = 0
  for (const cat of INSIGHT_CATEGORIES) {
    await setDoc(doc(db, 'categories', cat.slug), {
      slug: cat.slug,
      name: cat.name,
      description: cat.description,
      order: cat.order,
    })
    categoriesSynced++
  }

  // Products (4)
  let productsSynced = 0
  for (const prod of INSIGHT_PRODUCTS) {
    await setDoc(doc(db, 'products', prod.slug), {
      slug: prod.slug,
      name: prod.name,
      url: prod.url,
      description: prod.description,
    })
    productsSynced++
  }

  // Default Founder Author Profile (do not overwrite if already customized)
  const founderDocRef = doc(db, 'authors', FOUNDER_AUTHOR_ID)
  const founderSnap = await getDoc(founderDocRef)
  if (!founderSnap.exists()) {
    const f = DEFAULT_AUTHORS[0]
    await setDoc(founderDocRef, {
      slug: f.slug,
      name: f.name,
      title: f.title,
      bio: f.bio,
      role: f.role,
      photoUrl: f.photoUrl,
      socials: {
        linkedin: f.socials?.linkedin ?? '',
        twitter: '',
        website: f.socials?.website ?? '',
      },
      updatedAt: serverTimestamp(),
    })
  }

  // Articles (only create missing slugs so live Firestore edits are never clobbered)
  let articlesSynced = 0
  for (const article of canonicalInsights) {
    const articleRef = doc(db, 'articles', article.id)
    const snap = await getDoc(articleRef)
    if (!snap.exists()) {
      await setDoc(articleRef, {
        slug: article.id,
        title: article.title,
        excerpt: article.excerpt,
        body: article.content ?? '',
        coverImage: typeof article.coverImage === 'string' && article.coverImage.startsWith('/')
          ? article.coverImage
          : '/assets/insights/the-trust-deficit/cover.webp',
        coverAlt: article.coverAlt,
        authorId: FOUNDER_AUTHOR_ID,
        categorySlug: article.categorySlug,
        format: article.format,
        tags: article.tags,
        productSlugs: article.productSlugs,
        status: 'published',
        isFeatured: article.isFeatured,
        isEditorsPick: article.isEditorsPick,
        publishedAt: article.publishedAt,
        readingTime: article.readingTime ?? computeReadingTimeMinutes(article.content ?? ''),
        seoTitle: article.seoTitle ?? '',
        seoDescription: article.seoDescription ?? '',
        relatedArticles: article.relatedArticles ?? [],
        createdByUid: auth.currentUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      articlesSynced++
    }
  }

  invalidateInsightCaches()
  return { articlesSynced, categoriesSynced, productsSynced }
}
