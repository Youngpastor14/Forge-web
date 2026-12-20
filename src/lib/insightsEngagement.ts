import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'

// ─── Blueprint-Synchronized Constants ─────────────────────────────────────────
// Mirrors /firebase-blueprint.json & /firestore.rules verbatim.
export const ARTICLE_ID_PATTERN = /^[a-z0-9-]+$/
export const MIN_AUTHOR_NAME = 2
export const MAX_AUTHOR_NAME = 60
export const MAX_AUTHOR_ROLE = 80
export const MIN_COMMENT_BODY = 4
export const MAX_COMMENT_BODY = 1200

const VISITOR_TOKEN_KEY = 'fortex_visitor_token_v1'
const LIKED_CACHE_KEY = 'fortex_liked_articles_v1'

export interface InsightCommentRecord {
  id: string
  articleId: string
  authorName: string
  authorRole: string
  body: string
  createdAtMs: number
}

export interface InsightEngagementData {
  likesCount: number
  hasLiked: boolean
  comments: InsightCommentRecord[]
}

export interface InsightCountSummary {
  likesCount: number
  commentsCount: number
}

// ─── Structured Error Handling (Required by Firebase Integration Standard) ────
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string
  operationType: OperationType
  path: string | null
  authInfo: {
    userId?: string | null
    email?: string | null
    emailVerified?: boolean | null
    isAnonymous?: boolean | null
    tenantId?: string | null
    providerInfo: { providerId?: string | null; email?: string | null }[]
  }
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: false,
      isAnonymous: true,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo))
  throw new Error(JSON.stringify(errInfo))
}

// ─── Visitor Token Management (Zero PII) ──────────────────────────────────────
function generateVisitorToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `v-${crypto.randomUUID().replace(/[^a-zA-Z0-9-]/g, '')}`
  }
  const rand = Math.random().toString(36).slice(2, 12)
  const time = Date.now().toString(36)
  return `v-${time}-${rand}`
}

export function getOrCreateVisitorToken(): string {
  if (typeof window === 'undefined') return 'v-ssr-default-0000'
  try {
    const existing = window.localStorage.getItem(VISITOR_TOKEN_KEY)
    if (existing && /^[a-zA-Z0-9-]{8,64}$/.test(existing)) {
      return existing
    }
    const fresh = generateVisitorToken()
    window.localStorage.setItem(VISITOR_TOKEN_KEY, fresh)
    return fresh
  } catch {
    return generateVisitorToken()
  }
}

function getLocalLikedSlugs(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(LIKED_CACHE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? new Set(parsed.filter((s) => typeof s === 'string')) : new Set()
  } catch {
    return new Set()
  }
}

function setLocalLikedSlug(slug: string, liked: boolean): void {
  if (typeof window === 'undefined') return
  try {
    const current = getLocalLikedSlugs()
    if (liked) current.add(slug)
    else current.delete(slug)
    window.localStorage.setItem(LIKED_CACHE_KEY, JSON.stringify([...current]))
  } catch {
    // Ignore storage quota errors
  }
}

// In-memory session cache preventing redundant Firestore reads on client navigation
const summaryCache = new Map<string, InsightCountSummary>()

function normalizeTimestampMs(value: unknown): number {
  if (!value) return Date.now()
  if (typeof (value as Timestamp).toMillis === 'function') {
    return (value as Timestamp).toMillis()
  }
  if (value instanceof Date) return value.getTime()
  return Date.now()
}

// ─── Fetch Full Engagement for One Essay (Detail Page) ────────────────────────
export async function fetchInsightEngagement(slug: string): Promise<InsightEngagementData> {
  if (!ARTICLE_ID_PATTERN.test(slug)) {
    return { likesCount: 0, hasLiked: false, comments: [] }
  }
  if (!db) {
    throw new Error('Firestore is not configured in this environment.')
  }

  const firestore = db
  const visitorToken = getOrCreateVisitorToken()
  const likeDocId = `${slug}__${visitorToken}`

  const commentsQuery = query(
    collection(firestore, 'insightComments'),
    where('articleId', '==', slug),
    limit(50)
  )
  const likesCountQuery = query(
    collection(firestore, 'insightLikes'),
    where('articleId', '==', slug)
  )

  let commentsSnap
  try {
    commentsSnap = await getDocs(commentsQuery)
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `insightComments?articleId=${slug}`)
  }

  let likesCountSnap
  try {
    likesCountSnap = await getCountFromServer(likesCountQuery)
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `insightLikes?articleId=${slug}`)
  }

  let hasLiked = getLocalLikedSlugs().has(slug)
  try {
    const likeDocSnap = await getDoc(doc(firestore, 'insightLikes', likeDocId))
    hasLiked = likeDocSnap.exists()
    setLocalLikedSlug(slug, hasLiked)
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `insightLikes/${likeDocId}`)
  }

  const comments: InsightCommentRecord[] = commentsSnap.docs
    .map((d) => {
      const data = d.data()
      return {
        id: d.id,
        articleId: typeof data.articleId === 'string' ? data.articleId : slug,
        authorName: typeof data.authorName === 'string' ? data.authorName : 'Reader',
        authorRole: typeof data.authorRole === 'string' ? data.authorRole : '',
        body: typeof data.body === 'string' ? data.body : '',
        createdAtMs: normalizeTimestampMs(data.createdAt),
      }
    })
    .sort((a, b) => b.createdAtMs - a.createdAtMs)

  const likesCount = likesCountSnap.data().count
  summaryCache.set(slug, { likesCount, commentsCount: comments.length })

  return {
    likesCount,
    hasLiked,
    comments,
  }
}

// ─── Batch Count Summary for Insights Archive Cards ───────────────────────────
export async function fetchAllInsightCountSummaries(
  slugs: string[]
): Promise<Record<string, InsightCountSummary>> {
  const results: Record<string, InsightCountSummary> = {}
  const missing: string[] = []

  for (const slug of slugs) {
    const cached = summaryCache.get(slug)
    if (cached) {
      results[slug] = cached
    } else if (ARTICLE_ID_PATTERN.test(slug)) {
      missing.push(slug)
    }
  }

  if (missing.length === 0 || !db) return results

  const firestore = db

  await Promise.all(
    missing.map(async (slug) => {
      try {
        const [likesSnap, commentsSnap] = await Promise.all([
          getCountFromServer(query(collection(firestore, 'insightLikes'), where('articleId', '==', slug))),
          getCountFromServer(
            query(collection(firestore, 'insightComments'), where('articleId', '==', slug))
          ),
        ])
        const summary = {
          likesCount: likesSnap.data().count,
          commentsCount: commentsSnap.data().count,
        }
        summaryCache.set(slug, summary)
        results[slug] = summary
      } catch {
        // Non-blocking fallback for index cards if network is restricted
        results[slug] = { likesCount: 0, commentsCount: 0 }
      }
    })
  )

  return results
}

// ─── Toggle Like for an Essay ─────────────────────────────────────────────────
export async function toggleInsightLike(
  slug: string,
  currentlyLiked: boolean
): Promise<boolean> {
  if (!ARTICLE_ID_PATTERN.test(slug)) return currentlyLiked
  if (!db) {
    throw new Error('Firestore is not configured in this environment.')
  }

  const visitorToken = getOrCreateVisitorToken()
  const likeDocId = `${slug}__${visitorToken}`
  const likeRef = doc(db, 'insightLikes', likeDocId)

  if (currentlyLiked) {
    try {
      await deleteDoc(likeRef)
      setLocalLikedSlug(slug, false)
      const prev = summaryCache.get(slug)
      if (prev) {
        summaryCache.set(slug, {
          ...prev,
          likesCount: Math.max(0, prev.likesCount - 1),
        })
      }
      return false
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `insightLikes/${likeDocId}`)
    }
  } else {
    try {
      await setDoc(likeRef, {
        articleId: slug,
        createdAt: serverTimestamp(),
      })
      setLocalLikedSlug(slug, true)
      const prev = summaryCache.get(slug)
      if (prev) {
        summaryCache.set(slug, {
          ...prev,
          likesCount: prev.likesCount + 1,
        })
      }
      return true
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `insightLikes/${likeDocId}`)
    }
  }
}

// ─── Submit Comment for an Essay ──────────────────────────────────────────────
export async function submitInsightComment(params: {
  articleId: string
  authorName: string
  authorRole: string
  body: string
}): Promise<InsightCommentRecord> {
  const articleId = params.articleId.trim()
  const authorName = params.authorName.trim().slice(0, MAX_AUTHOR_NAME)
  const authorRole = params.authorRole.trim().slice(0, MAX_AUTHOR_ROLE)
  const body = params.body.trim().slice(0, MAX_COMMENT_BODY)

  if (!ARTICLE_ID_PATTERN.test(articleId)) {
    throw new Error('Invalid article identifier.')
  }
  if (authorName.length < MIN_AUTHOR_NAME || authorName.length > MAX_AUTHOR_NAME) {
    throw new Error(`Please enter a name between ${MIN_AUTHOR_NAME} and ${MAX_AUTHOR_NAME} characters.`)
  }
  if (body.length < MIN_COMMENT_BODY || body.length > MAX_COMMENT_BODY) {
    throw new Error(`Please share a comment between ${MIN_COMMENT_BODY} and ${MAX_COMMENT_BODY} characters.`)
  }

  if (!db) {
    throw new Error('Firestore is not configured in this environment.')
  }

  const commentId = `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  const commentRef = doc(db, 'insightComments', commentId)

  try {
    await setDoc(commentRef, {
      articleId,
      authorName,
      authorRole,
      body,
      createdAt: serverTimestamp(),
    })
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `insightComments/${commentId}`)
  }

  const prev = summaryCache.get(articleId)
  if (prev) {
    summaryCache.set(articleId, {
      ...prev,
      commentsCount: prev.commentsCount + 1,
    })
  }

  return {
    id: commentId,
    articleId,
    authorName,
    authorRole,
    body,
    createdAtMs: Date.now(),
  }
}

// ─── Founder Moderation Helpers ───────────────────────────────────────────────
export async function deleteInsightComment(commentId: string, articleId: string): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.')
  const path = `insightComments/${commentId}`
  try {
    await deleteDoc(doc(db, 'insightComments', commentId))
    const prev = summaryCache.get(articleId)
    if (prev) {
      summaryCache.set(articleId, {
        ...prev,
        commentsCount: Math.max(0, prev.commentsCount - 1),
      })
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path)
  }
}

