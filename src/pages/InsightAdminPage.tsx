import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  DEFAULT_AUTHORS,
  FOUNDER_AUTHOR_ID,
} from '@/data/insightTaxonomy'
import { insightDraftPreviews } from '@/data/insightDrafts'
import { isFirebaseConfigured } from '@/lib/firebase'
import { useInsightAuth } from '@/lib/insightAuth'
import {
  computeReadingTimeMinutes,
  deleteArticleBySlug,
  deleteDispatchSubscriber,
  formatPublishedDate,
  isValidSafeUrl,
  loadAllAdminArticles,
  loadAuthors,
  loadDispatchSubscribers,
  loadEditorialRevisions,
  sanitizeArticleHtml,
  saveArticle,
  saveAuthorProfile,
  seedLegacyContentToFirestore,
  slugify,
} from '@/lib/insightCms'
import type {
  AuthorRole,
  DispatchSubscriber,
  EditorialRevision,
  Insight,
  InsightArticleStatus,
  InsightAuthorRecord,
} from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import FormatBadge from '@/components/insights/FormatBadge'
import EditorialRichEditor from '@/components/insights/admin/EditorialRichEditor'
import {
  PostSettingsDrawer,
  PrePublishSheet,
  type StudioFormValues,
} from '@/components/insights/admin/PostSettingsDrawer'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'

type AdminTab = 'articles' | 'authors' | 'subscribers'
type StudioView = 'list' | 'editor'

const AUTOSAVE_PREFIX = 'fortex_insight_draft_v2:'

function getAutosaveKey(slug: string | null): string {
  return `${AUTOSAVE_PREFIX}${slug && slug.trim() ? slug.trim() : 'new'}`
}

function createBlankDraft(defaultAuthorId: string): StudioFormValues {
  return {
    slug: '',
    isExistingInFirestore: false,
    isLockedSlug: false,
    title: '',
    excerpt: '',
    body: '<p></p>',
    coverImage: '',
    coverAlt: '',
    authorId: defaultAuthorId,
    categorySlug: 'business',
    format: 'insight',
    tagsText: '',
    productSlugs: [],
    status: 'draft',
    isFeatured: false,
    isEditorsPick: false,
    publishedAt: new Date().toISOString().slice(0, 10),
    seoTitle: '',
    seoDescription: '',
    revisionSummary: '',
  }
}

function articleToForm(article: Insight): StudioFormValues {
  return {
    slug: article.id,
    isExistingInFirestore: article.source === 'firestore',
    isLockedSlug: true,
    title: article.title,
    excerpt: article.excerpt,
    body: article.content ?? '<p></p>',
    coverImage: article.coverImage,
    coverAlt: article.coverAlt ?? '',
    authorId: article.authorId || FOUNDER_AUTHOR_ID,
    categorySlug: article.categorySlug,
    format: article.format,
    tagsText: (article.tags ?? []).join(', '),
    productSlugs: article.productSlugs ?? [],
    status: article.status ?? 'published',
    isFeatured: article.isFeatured,
    isEditorsPick: article.isEditorsPick,
    publishedAt: (article.publishedAt || new Date().toISOString()).slice(0, 10),
    seoTitle: article.seoTitle ?? '',
    seoDescription: article.seoDescription ?? '',
    revisionSummary: '',
  }
}

function friendlyStatusLabel(status: InsightArticleStatus): string {
  switch (status) {
    case 'published':
      return 'Live'
    case 'approved':
      return 'Approved'
    case 'in_review':
      return 'Sent for review'
    default:
      return 'Draft'
  }
}

function statusBadgeStyle(status: InsightArticleStatus): string {
  switch (status) {
    case 'published':
      return 'text-emerald-700 bg-emerald-50 border-emerald-200'
    case 'approved':
      return 'text-forge-blue bg-forge-blue-soft border-forge-blue/25'
    case 'in_review':
      return 'text-amber-800 bg-amber-50 border-amber-200'
    default:
      return 'text-forge-secondary bg-forge-surface border-forge-border'
  }
}

function createEmptyAuthor(): InsightAuthorRecord {
  return {
    uid: '',
    slug: '',
    name: '',
    title: '',
    bio: '',
    role: 'contributor',
    photoUrl: '',
    socials: { linkedin: '', twitter: '', website: '' },
  }
}

// ─── Main Editorial Studio Route ──────────────────────────────────────────────
export default function InsightAdminPage() {
  const {
    user,
    authReady,
    authorProfile,
    role,
    isFounder,
    isEditorOrFounder,
    signIn,
    resetPassword,
    sendVerificationEmail,
    signOut,
  } = useInsightAuth()

  // Sign-in state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [resetMessage, setResetMessage] = useState<string | null>(null)

  // Workspace state
  const [view, setView] = useState<StudioView>('list')
  const [activeTab, setActiveTab] = useState<AdminTab>('articles')
  const [articles, setArticles] = useState<Insight[]>([])
  const [authors, setAuthors] = useState<InsightAuthorRecord[]>(DEFAULT_AUTHORS)
  const [subscribers, setSubscribers] = useState<DispatchSubscriber[]>([])
  const [revisions, setRevisions] = useState<EditorialRevision[]>([])
  const [loadingData, setLoadingData] = useState(false)
  const [notice, setNotice] = useState<{
    tone: 'info' | 'error'
    text: string
    liveHref?: string
  } | null>(null)

  // List filters & founder menu
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | InsightArticleStatus>('all')
  const [moreMenuOpen, setMoreMenuOpen] = useState(false)
  const moreMenuRef = useRef<HTMLDivElement>(null)
  const [seeding, setSeeding] = useState(false)
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null)
  const [confirmRemoveSubId, setConfirmRemoveSubId] = useState<string | null>(null)
  const [hasNewDraftAutosave, setHasNewDraftAutosave] = useState(false)

  // Editor state
  const [form, setForm] = useState<StudioFormValues>(() => createBlankDraft(FOUNDER_AUTHOR_ID))
  const [dirty, setDirty] = useState(false)
  const [editorPreview, setEditorPreview] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false)
  const [coverInputOpen, setCoverInputOpen] = useState(false)
  const [coverPreviewError, setCoverPreviewError] = useState(false)
  const [titleError, setTitleError] = useState<string | null>(null)
  const [excerptError, setExcerptError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [sendingVerification, setSendingVerification] = useState(false)
  const [autosaveLabel, setAutosaveLabel] = useState<string | null>(null)

  // Author form state
  const [authorDraft, setAuthorDraft] = useState<InsightAuthorRecord>(createEmptyAuthor)
  const [authorPhotoError, setAuthorPhotoError] = useState(false)
  const [savingAuthor, setSavingAuthor] = useState(false)

  const reloadWorkspace = useCallback(async () => {
    if (!user) return
    setLoadingData(true)
    try {
      const [articleRes, authorRes, subsRes] = await Promise.allSettled([
        loadAllAdminArticles({ isEditorOrFounder, uid: user.uid }),
        loadAuthors(true),
        isFounder ? loadDispatchSubscribers() : Promise.resolve<DispatchSubscriber[]>([]),
      ])

      if (articleRes.status === 'fulfilled') {
        const existingIds = new Set(articleRes.value.map((a) => a.id))
        const pendingDrafts = isEditorOrFounder
          ? Object.values(insightDraftPreviews).filter((d) => !existingIds.has(d.id))
          : []
        setArticles([...pendingDrafts, ...articleRes.value])
      } else {
        // Keep local draft previews visible even if remote fetch fails
        if (isEditorOrFounder) {
          setArticles(Object.values(insightDraftPreviews))
        }
        const reason =
          articleRes.reason instanceof Error ? articleRes.reason.message : ''
        setNotice({
          tone: 'error',
          text: !user.emailVerified
            ? 'Please verify your email address (and refresh this page) to load saved articles.'
            : reason.toLowerCase().includes('permission')
              ? 'Firestore denied access to articles. Check that your account is verified and database rules are up to date.'
              : 'We couldn’t load your saved articles right now. Please try refreshing.',
        })
      }

      if (authorRes.status === 'fulfilled') {
        setAuthors(authorRes.value)
      }

      if (isFounder && subsRes.status === 'fulfilled') {
        setSubscribers(subsRes.value)
      }
    } finally {
      setLoadingData(false)
    }
  }, [user, isEditorOrFounder, isFounder])

  useEffect(() => {
    if (user && authReady) {
      void reloadWorkspace()
    }
  }, [user, authReady, reloadWorkspace])

  // Check for saved new-draft autosave
  useEffect(() => {
    try {
      setHasNewDraftAutosave(Boolean(window.localStorage.getItem(getAutosaveKey('new'))))
    } catch {
      setHasNewDraftAutosave(false)
    }
  }, [view])

  // Close More menu on outside click
  useEffect(() => {
    if (!moreMenuOpen) return
    const onOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [moreMenuOpen])

  // Per-article debounced local autosave (never overwrites another draft)
  useEffect(() => {
    if (view !== 'editor' || !dirty) return
    const key = getAutosaveKey(form.isLockedSlug ? form.slug : 'new')
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), form }))
        setAutosaveLabel(
          `Saved ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
        )
        if (!form.isLockedSlug) setHasNewDraftAutosave(true)
      } catch {
        // Ignore storage quota issues
      }
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [form, dirty, view])

  // Browser tab-close warning when unsaved changes exist
  useEffect(() => {
    if (view !== 'editor' || !dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [view, dirty])

  const updateForm = useCallback(
    (updater: (prev: StudioFormValues) => StudioFormValues) => {
      setForm(updater)
      setDirty(true)
    },
    []
  )

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setLoginError(null)
    setResetMessage(null)
    setLoginLoading(true)
    try {
      await signIn(loginEmail, loginPassword)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in.'
      if (msg.includes('operation-not-allowed')) {
        setLoginError(
          'Email/Password sign-in isn’t turned on yet in Firebase Authentication.'
        )
      } else {
        setLoginError('That email or password didn’t match. Please try again.')
      }
    } finally {
      setLoginLoading(false)
    }
  }

  const handlePasswordReset = async () => {
    if (!loginEmail.trim()) {
      setLoginError('Enter your email address above first so we know where to send the reset link.')
      return
    }
    setLoginError(null)
    try {
      await resetPassword(loginEmail)
      setResetMessage(`Password reset link sent to ${loginEmail.trim()}.`)
    } catch {
      setLoginError('We couldn’t send a reset link. Double-check the email address.')
    }
  }

  const handleSendVerification = async () => {
    setSendingVerification(true)
    setNotice(null)
    try {
      await sendVerificationEmail()
      setNotice({
        tone: 'info',
        text: `Verification link sent to ${user?.email}. Open it, then sign out and back in.`,
      })
    } catch {
      setNotice({
        tone: 'error',
        text: 'We couldn’t send the verification email right now. Please wait a minute and try again.',
      })
    } finally {
      setSendingVerification(false)
    }
  }

  const clearValidation = () => {
    setTitleError(null)
    setExcerptError(null)
  }

  const openNewArticle = () => {
    setForm(createBlankDraft(authorProfile?.uid ?? FOUNDER_AUTHOR_ID))
    setDirty(false)
    setRevisions([])
    setEditorPreview(false)
    setSettingsOpen(false)
    setReviewOpen(false)
    setLeaveConfirmOpen(false)
    setCoverInputOpen(false)
    setCoverPreviewError(false)
    setAutosaveLabel(null)
    clearValidation()
    setNotice(null)
    setView('editor')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openEditArticle = async (article: Insight) => {
    let initialForm = articleToForm(article)
    let restoredLabel: string | null = null
    try {
      const saved = window.localStorage.getItem(getAutosaveKey(article.id))
      if (saved) {
        const parsed = JSON.parse(saved) as { savedAt?: number; form?: StudioFormValues }
        if (parsed?.form?.title) {
          initialForm = parsed.form
          restoredLabel = 'Restored unsaved edit'
        }
      }
    } catch {
      // Ignore corrupt local draft
    }

    setForm(initialForm)
    setDirty(Boolean(restoredLabel))
    setEditorPreview(false)
    setSettingsOpen(false)
    setReviewOpen(false)
    setLeaveConfirmOpen(false)
    setCoverInputOpen(false)
    setCoverPreviewError(false)
    setAutosaveLabel(restoredLabel)
    clearValidation()
    setNotice(null)
    setView('editor')
    window.scrollTo({ top: 0, behavior: 'instant' })

    if (article.source === 'firestore' && isEditorOrFounder) {
      const revs = await loadEditorialRevisions(article.id)
      setRevisions(revs)
    } else {
      setRevisions([])
    }
  }

  const restoreNewDraft = () => {
    setMoreMenuOpen(false)
    try {
      const raw = window.localStorage.getItem(getAutosaveKey('new'))
      if (!raw) return
      const parsed = JSON.parse(raw) as { form?: StudioFormValues }
      if (parsed?.form) {
        setForm(parsed.form)
        setDirty(true)
        setCoverPreviewError(false)
        setCoverInputOpen(false)
        setEditorPreview(false)
        setAutosaveLabel('Restored local draft')
        clearValidation()
        setView('editor')
      }
    } catch {
      setNotice({ tone: 'error', text: 'Could not restore that saved draft.' })
    }
  }

  const handleBackToList = () => {
    if (dirty) {
      setLeaveConfirmOpen(true)
      return
    }
    setView('list')
    setSettingsOpen(false)
    setReviewOpen(false)
  }

  const discardAndLeave = () => {
    try {
      window.localStorage.removeItem(getAutosaveKey(form.isLockedSlug ? form.slug : 'new'))
    } catch {
      // ignore
    }
    setDirty(false)
    setLeaveConfirmOpen(false)
    setView('list')
  }

  const validateBeforeSave = (requireExcerpt: boolean): boolean => {
    let ok = true
    if (form.title.trim().length < 3) {
      setTitleError('Add a headline (at least 3 characters) before saving.')
      ok = false
    } else {
      setTitleError(null)
    }
    if (requireExcerpt && !form.excerpt.trim()) {
      setExcerptError('Add a short summary so readers know what this article is about.')
      ok = false
    } else {
      setExcerptError(null)
    }
    return ok
  }

  const openPublishReview = () => {
    if (!validateBeforeSave(true)) {
      setEditorPreview(false)
      return
    }
    setReviewOpen(true)
  }

  const handleSaveArticle = async (targetStatus?: InsightArticleStatus) => {
    const nextStatus = targetStatus ?? form.status
    const isPublishing = nextStatus === 'published' || nextStatus === 'in_review'
    if (!validateBeforeSave(isPublishing)) {
      setEditorPreview(false)
      return
    }

    setSaving(true)
    setNotice(null)
    try {
      const tags = form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      const fallbackCover = '/assets/insights/the-trust-deficit/cover.webp'
      const cleanCover = form.coverImage.trim() && isValidSafeUrl(form.coverImage)
        ? form.coverImage.trim()
        : fallbackCover

      const finalSlug = slugify(form.slug || form.title)

      await saveArticle(
        {
          slug: finalSlug,
          title: form.title,
          excerpt: form.excerpt,
          body: form.body,
          coverImage: cleanCover,
          coverAlt: form.coverAlt,
          authorId: form.authorId,
          categorySlug: form.categorySlug,
          format: form.format,
          tags,
          productSlugs: form.productSlugs,
          status: nextStatus,
          isFeatured: form.isFeatured,
          isEditorsPick: form.isEditorsPick,
          publishedAt: form.publishedAt,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          revisionSummary: form.revisionSummary || `Saved as ${friendlyStatusLabel(nextStatus)}`,
          editorName: authorProfile?.name || user?.email || 'Writer',
        },
        {
          isExistingInFirestore: form.isExistingInFirestore,
          isEditorOrFounder,
        }
      )

      try {
        window.localStorage.removeItem(getAutosaveKey(form.isLockedSlug ? form.slug : 'new'))
        window.localStorage.removeItem(getAutosaveKey(finalSlug))
      } catch {
        // ignore
      }

      setForm((prev) => ({
        ...prev,
        slug: finalSlug,
        coverImage: prev.coverImage || cleanCover,
        isExistingInFirestore: true,
        isLockedSlug: true,
        status: nextStatus,
        revisionSummary: '',
      }))
      setDirty(false)
      setReviewOpen(false)
      setAutosaveLabel('All changes saved')
      setHasNewDraftAutosave(false)

      const message =
        nextStatus === 'published'
          ? `“${form.title}” is now live.`
          : nextStatus === 'in_review'
            ? `“${form.title}” was sent for editorial review.`
            : `Draft saved.`

      setNotice({
        tone: 'info',
        text: message,
        liveHref: nextStatus === 'published' ? `/insights/${finalSlug}` : undefined,
      })

      await reloadWorkspace()
      if (isEditorOrFounder) {
        const revs = await loadEditorialRevisions(finalSlug)
        setRevisions(revs)
      }
    } catch (err) {
      setNotice({
        tone: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'We couldn’t save right now. Please try again in a moment.',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteArticle = async (article: Insight) => {
    if (!isFounder || article.source !== 'firestore') return
    try {
      await deleteArticleBySlug(article.id)
      setConfirmDeleteSlug(null)
      setNotice({ tone: 'info', text: `Deleted “${article.title}”.` })
      await reloadWorkspace()
    } catch {
      setNotice({ tone: 'error', text: 'Couldn’t delete that article right now.' })
    }
  }

  const handleImportExisting = async () => {
    setMoreMenuOpen(false)
    setSeeding(true)
    setNotice(null)
    try {
      const res = await seedLegacyContentToFirestore()
      setNotice({
        tone: 'info',
        text: `Imported ${res.articlesSynced} new articles, ${res.categoriesSynced} categories, and ${res.productsSynced} products.`,
      })
      await reloadWorkspace()
    } catch (err) {
      setNotice({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Couldn’t import existing articles right now.',
      })
    } finally {
      setSeeding(false)
    }
  }

  const handleSaveAuthor = async (e: FormEvent) => {
    e.preventDefault()
    if (!isFounder) return
    setSavingAuthor(true)
    setNotice(null)
    try {
      const profileId = slugify(authorDraft.uid || authorDraft.name)
      await saveAuthorProfile({
        ...authorDraft,
        uid: profileId,
        slug: slugify(authorDraft.slug || authorDraft.name) || profileId,
      })
      setNotice({ tone: 'info', text: `Saved profile for ${authorDraft.name}.` })
      setAuthorDraft(createEmptyAuthor())
      setAuthorPhotoError(false)
      await reloadWorkspace()
    } catch {
      setNotice({ tone: 'error', text: 'Couldn’t save that author profile right now.' })
    } finally {
      setSavingAuthor(false)
    }
  }

  const handleExportSubscribersCsv = () => {
    const header = 'email,source,subscribed_at\n'
    const rows = subscribers
      .map(
        (s) =>
          `"${s.email.replace(/"/g, '""')}","${s.source.replace(/"/g, '""')}","${new Date(s.createdAtMs).toISOString()}"`
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `forge-dispatch-subscribers-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const filteredArticles = useMemo(() => {
    const q = searchText.trim().toLowerCase()
    return articles.filter((a) => {
      if (statusFilter !== 'all' && (a.status ?? 'published') !== statusFilter) return false
      if (!q) return true
      return a.title.toLowerCase().includes(q) || a.categoryLabel.toLowerCase().includes(q)
    })
  }, [articles, searchText, statusFilter])

  const previewHtml = useMemo(() => sanitizeArticleHtml(form.body), [form.body])
  const hasValidCover = Boolean(form.coverImage && isValidSafeUrl(form.coverImage) && !coverPreviewError)

  // ── Unconfigured Notice ─────────────────────────────────────────────────────
  if (!isFirebaseConfigured) {
    return (
      <>
        <InsightSeo
          title="Editorial Studio — Fortex Insight"
          description="Protected Fortex Insight editorial workspace."
          canonicalPath="/insights/admin"
          noindex
        />
        <div className="min-h-[70vh] flex items-center justify-center px-5 py-16 bg-forge-surface">
          <div className="max-w-md w-full rounded-2xl border border-forge-border bg-forge-canvas p-8 text-center shadow-card">
            <SectionEyebrow center tone="blue" className="mb-3">
              EDITORIAL STUDIO
            </SectionEyebrow>
            <h1 className="font-display text-2xl font-bold text-forge-ink mb-3">
              Not connected yet
            </h1>
            <p className="text-sm text-forge-secondary leading-relaxed mb-6">
              Add your <code className="font-mono text-xs bg-forge-container px-1.5 py-0.5 rounded">VITE_FIREBASE_*</code> environment settings in your host to open the writing studio.
            </p>
            <Link to="/insights" className="text-sm font-semibold text-forge-blue hover:underline">
              ← Return to Fortex Insight
            </Link>
          </div>
        </div>
      </>
    )
  }

  // ── Loading Session ─────────────────────────────────────────────────────────
  if (!authReady) {
    return (
      <>
        <InsightSeo
          title="Editorial Studio — Fortex Insight"
          description="Protected Fortex Insight editorial workspace."
          canonicalPath="/insights/admin"
          noindex
        />
        <div className="min-h-[60vh] flex items-center justify-center bg-forge-surface">
          <p className="text-sm text-forge-muted">Opening your workspace…</p>
        </div>
      </>
    )
  }

  // ── Sign-In Screen ──────────────────────────────────────────────────────────
  if (!user) {
    return (
      <>
        <InsightSeo
          title="Sign In — Fortex Insight"
          description="Sign in to write and publish on Fortex Insight."
          canonicalPath="/insights/admin"
          noindex
        />
        <section className="min-h-[75vh] flex items-center justify-center px-5 py-14 bg-forge-surface border-b border-forge-border">
          <div className="w-full max-w-md rounded-2xl border border-forge-border bg-forge-canvas p-7 sm:p-9 shadow-card">
            <SectionEyebrow tone="blue" className="mb-3">
              FORTEX INSIGHT
            </SectionEyebrow>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] mb-2">
              Sign in to write
            </h1>
            <p className="text-sm text-forge-secondary mb-7 leading-relaxed">
              Use your writer email and password to draft, review, or publish stories.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="label-base">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="input-base"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="label-base">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-base"
                />
              </div>

              {loginError && (
                <p role="alert" className="text-xs text-red-600 leading-relaxed">
                  {loginError}
                </p>
              )}

              {resetMessage && (
                <p role="status" className="text-xs text-forge-blue leading-relaxed">
                  {resetMessage}
                </p>
              )}

              <Button type="submit" variant="primary" size="md" loading={loginLoading} className="w-full">
                Sign In
              </Button>
            </form>

            <div className="mt-5 pt-5 border-t border-forge-border flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handlePasswordReset}
                className="font-medium text-forge-muted hover:text-forge-blue"
              >
                Forgot password?
              </button>
              <Link to="/insights" className="font-medium text-forge-muted hover:text-forge-ink">
                ← Fortex Insight
              </Link>
            </div>
          </div>
        </section>
      </>
    )
  }

  // ── Distraction-Free Writing Studio (Both Roles; Simpler for Contributors) ──
  if (view === 'editor') {
    const primaryActionLabel = isEditorOrFounder ? 'Publish' : 'Submit for Review'

    return (
      <>
        <InsightSeo
          title={`${form.title || 'New Article'} — Writing Studio`}
          description="Fortex Insight writing studio."
          canonicalPath="/insights/admin"
          noindex
        />

        {/* Sticky Minimal Editor Header */}
        <header className="sticky top-0 z-30 bg-forge-canvas/95 backdrop-blur-md border-b border-forge-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-[56px] flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={handleBackToList}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forge-secondary hover:text-forge-ink whitespace-nowrap shrink-0"
              >
                <span aria-hidden="true">←</span>
                <span className="hidden sm:inline">{isEditorOrFounder ? 'Articles' : 'My Writing'}</span>
              </button>
              <span className="w-px h-4 bg-forge-border hidden sm:block" aria-hidden="true" />
              <span className="text-xs text-forge-muted truncate hidden sm:inline">
                {dirty ? autosaveLabel || 'Unsaved changes' : autosaveLabel || 'Saved'}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setEditorPreview((prev) => !prev)}
                className={[
                  'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap',
                  editorPreview
                    ? 'bg-forge-ink border-forge-ink text-white'
                    : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink',
                ].join(' ')}
              >
                {editorPreview ? 'Back to Writing' : 'Preview'}
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-forge-border bg-forge-canvas text-forge-secondary hover:text-forge-ink whitespace-nowrap"
              >
                {isEditorOrFounder ? 'Settings' : 'Details'}
              </button>

              <div className="hidden sm:flex items-center gap-2 pl-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  loading={saving}
                  onClick={() => void handleSaveArticle(isEditorOrFounder ? 'draft' : 'draft')}
                >
                  Save Draft
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  loading={saving}
                  onClick={openPublishReview}
                >
                  {primaryActionLabel}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <section className="min-h-[calc(100vh-120px)] bg-forge-canvas pb-28 sm:pb-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 space-y-6">
            {/* Inline Unsaved Changes Warning (No window.confirm) */}
            {leaveConfirmOpen && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900"
              >
                <span className="font-medium">
                  You have unsaved changes. Save a draft or leave without saving?
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    loading={saving}
                    onClick={async () => {
                      await handleSaveArticle('draft')
                      setLeaveConfirmOpen(false)
                    }}
                  >
                    Save Draft
                  </Button>
                  <button
                    type="button"
                    onClick={discardAndLeave}
                    className="px-2.5 py-1.5 font-semibold text-red-700 hover:underline"
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeaveConfirmOpen(false)}
                    className="px-2 py-1.5 font-medium text-amber-900 hover:underline"
                  >
                    Keep Writing
                  </button>
                </div>
              </div>
            )}

            {/* Status Notice */}
            {notice && (
              <div
                role={notice.tone === 'error' ? 'alert' : 'status'}
                className={`rounded-xl border px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-3 ${
                  notice.tone === 'error'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-forge-blue-soft/60 border-forge-blue/25 text-forge-ink'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span>{notice.text}</span>
                  {notice.liveHref && (
                    <Link
                      to={notice.liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-forge-blue hover:underline whitespace-nowrap"
                    >
                      View Live Article ↗
                    </Link>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label="Dismiss notice"
                  className="opacity-70 hover:opacity-100"
                >
                  <ForgeIcon name="cross" className="w-4 h-4" />
                </button>
              </div>
            )}

            {!user.emailVerified && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span>Verify your email address so your drafts can be saved and published.</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  loading={sendingVerification}
                  onClick={() => void handleSendVerification()}
                  className="shrink-0 bg-white border-amber-300 text-amber-900 hover:bg-amber-100"
                >
                  Send Verification Link
                </Button>
              </div>
            )}

            {/* Live Preview Mode */}
            {editorPreview ? (
              <article className="pt-2">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <FormatBadge format={form.format} />
                  <span className="text-xs text-forge-muted tabular-nums">
                    {computeReadingTimeMinutes(form.body)} min read · {formatPublishedDate(form.publishedAt)}
                  </span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-forge-ink tracking-[-0.025em] leading-[1.1] mb-4">
                  {form.title || 'Untitled article'}
                </h1>
                {form.excerpt && (
                  <p className="text-base sm:text-lg text-forge-secondary leading-relaxed mb-7">
                    {form.excerpt}
                  </p>
                )}
                {hasValidCover && (
                  <img
                    src={form.coverImage}
                    alt={form.coverAlt || form.title}
                    onError={() => setCoverPreviewError(true)}
                    className="w-full aspect-[16/9] object-cover rounded-2xl border border-forge-border mb-9 bg-forge-container"
                  />
                )}
                <div
                  className="prose-forge"
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              </article>
            ) : (
              /* Calm Writing Canvas */
              <div className="space-y-6">
                {/* Cover Image Strip (Starts blank on new drafts — never reuses another article's photo) */}
                <div>
                  {hasValidCover ? (
                    <div className="relative group rounded-2xl overflow-hidden border border-forge-border bg-forge-container">
                      <img
                        key={form.coverImage}
                        src={form.coverImage}
                        alt={form.coverAlt || 'Cover image preview'}
                        onLoad={() => setCoverPreviewError(false)}
                        onError={() => setCoverPreviewError(true)}
                        className="w-full aspect-[16/9] max-h-[340px] object-cover"
                      />
                      <div className="absolute bottom-3 right-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCoverInputOpen((prev) => !prev)}
                          className="px-3 py-1.5 rounded-pill bg-forge-ink/85 hover:bg-forge-ink text-white text-xs font-semibold backdrop-blur-sm"
                        >
                          Change cover
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCoverPreviewError(false)
                            updateForm((prev) => ({ ...prev, coverImage: '' }))
                            setCoverInputOpen(false)
                          }}
                          className="px-3 py-1.5 rounded-pill bg-white/95 hover:bg-white text-forge-ink text-xs font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCoverInputOpen((prev) => !prev)}
                      className="w-full rounded-xl border border-dashed border-forge-border hover:border-forge-blue/60 bg-forge-surface/70 hover:bg-forge-blue-soft/30 px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                          className="w-4 h-4 text-forge-muted shrink-0"
                        >
                          <rect
                            x="2.5"
                            y="3.5"
                            width="15"
                            height="13"
                            rx="2"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <circle cx="7" cy="8" r="1.25" fill="currentColor" />
                          <path
                            d="M3.5 14l4-4 3 3 2.5-2.5 3.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-sm font-medium text-forge-secondary">
                          {coverPreviewError
                            ? 'That image link couldn’t load — tap to try another'
                            : 'Add a cover image'}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-forge-blue">
                        {coverInputOpen ? 'Close' : 'Add link'}
                      </span>
                    </button>
                  )}

                  {coverInputOpen && (
                    <div className="mt-3 rounded-xl border border-forge-border bg-forge-surface p-4 space-y-2">
                      <label htmlFor="studio-cover-url" className="label-base">
                        Paste a direct image link
                      </label>
                      <input
                        id="studio-cover-url"
                        type="text"
                        autoFocus
                        placeholder="https://... or /assets/insights/.../cover.webp"
                        value={form.coverImage}
                        onChange={(e) => {
                          setCoverPreviewError(false)
                          updateForm((prev) => ({ ...prev, coverImage: e.target.value }))
                        }}
                        className="input-base text-sm bg-white"
                      />
                      <p className="text-[11px] text-forge-muted">
                        Tip: Use a direct link from Cloudinary, ImgBB, Unsplash, or your site&apos;s <code className="font-mono">/assets/</code> folder.
                      </p>
                    </div>
                  )}
                </div>

                {/* Borderless Big Auto-Wrapping Headline */}
                <div>
                  <label htmlFor="studio-title" className="sr-only">
                    Headline
                  </label>
                  <textarea
                    id="studio-title"
                    rows={2}
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value
                      if (titleError && title.trim().length >= 3) setTitleError(null)
                      e.target.style.height = 'auto'
                      e.target.style.height = `${e.target.scrollHeight}px`
                      updateForm((prev) => ({
                        ...prev,
                        title,
                        slug: prev.isLockedSlug ? prev.slug : slugify(title),
                      }))
                    }}
                    ref={(el) => {
                      if (el) {
                        el.style.height = 'auto'
                        el.style.height = `${el.scrollHeight}px`
                      }
                    }}
                    placeholder="Article headline…"
                    className="w-full border-0 bg-transparent px-0 py-1 resize-none overflow-hidden font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-forge-ink placeholder:text-forge-muted/60 tracking-[-0.025em] leading-[1.12] focus:ring-0 focus:outline-none"
                  />
                  {titleError && (
                    <p role="alert" className="text-xs text-red-600 mt-1">
                      {titleError}
                    </p>
                  )}
                </div>

                {/* Quiet Subtitle / Summary */}
                <div className="pb-4 border-b border-forge-border">
                  <label htmlFor="studio-excerpt" className="sr-only">
                    Short summary
                  </label>
                  <textarea
                    id="studio-excerpt"
                    rows={2}
                    value={form.excerpt}
                    onChange={(e) => {
                      const excerpt = e.target.value
                      if (excerptError && excerpt.trim()) setExcerptError(null)
                      updateForm((prev) => ({ ...prev, excerpt }))
                    }}
                    placeholder="Write a short 1–2 sentence summary for readers…"
                    className="w-full border-0 bg-transparent px-0 py-1 text-base sm:text-lg text-forge-secondary placeholder:text-forge-muted/60 leading-relaxed resize-none focus:ring-0 focus:outline-none"
                  />
                  {excerptError && (
                    <p role="alert" className="text-xs text-red-600 mt-1">
                      {excerptError}
                    </p>
                  )}
                </div>

                {/* True Visual Rich-Text Body Editor (No HTML tags required!) */}
                <EditorialRichEditor
                  value={form.body}
                  onChange={(html) => updateForm((prev) => ({ ...prev, body: html }))}
                  allowHtmlToggle={isEditorOrFounder}
                />
              </div>
            )}
          </div>
        </section>

        {/* Sticky Mobile Bottom Action Bar (Never scroll endlessly to save on a phone!) */}
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-forge-canvas/95 backdrop-blur-md border-t border-forge-border px-4 py-3 flex items-center gap-2.5 shadow-nav">
          <Button
            type="button"
            variant="ghost"
            size="md"
            loading={saving}
            onClick={() => void handleSaveArticle('draft')}
            className="flex-1"
          >
            Save Draft
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            loading={saving}
            onClick={openPublishReview}
            className="flex-1"
          >
            {primaryActionLabel}
          </Button>
        </div>

        {/* Slide-Out Post Settings Drawer */}
        <PostSettingsDrawer
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          form={form}
          onChange={updateForm}
          authors={authors}
          isEditorOrFounder={isEditorOrFounder}
          revisions={revisions}
        />

        {/* Pre-Publish Confirmation Sheet */}
        <PrePublishSheet
          open={reviewOpen}
          onClose={() => setReviewOpen(false)}
          onConfirm={() => void handleSaveArticle(isEditorOrFounder ? 'published' : 'in_review')}
          saving={saving}
          form={form}
          mode={isEditorOrFounder ? 'publish' : 'submit'}
        />
      </>
    )
  }

  // ── Dashboard Home (Full for Founder/Editor; Ultra-Simple for Contributors) ─
  return (
    <>
      <InsightSeo
        title={isEditorOrFounder ? 'Editorial Studio — Fortex Insight' : 'My Writing — Fortex Insight'}
        description="Fortex Insight writing workspace."
        canonicalPath="/insights/admin"
        noindex
      />

      <section className="bg-forge-canvas border-b border-forge-border py-6">
        <div className="container-standard">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-forge-muted mb-1">
                <span className="font-semibold text-forge-ink">
                  {isEditorOrFounder ? 'Editorial Studio' : 'Contributor Space'}
                </span>
                {isEditorOrFounder && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-forge-blue font-bold">{role}</span>
                  </>
                )}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em]">
                {isEditorOrFounder ? 'Fortex Insight' : 'My Writing'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button type="button" variant="primary" size="sm" onClick={openNewArticle}>
                + Write Article
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => void signOut()}>
                Sign Out
              </Button>
            </div>
          </div>

          {!user.emailVerified && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <span>
                Please verify your email address so you can save drafts and publish articles.
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                loading={sendingVerification}
                onClick={() => void handleSendVerification()}
                className="shrink-0 bg-white border-amber-300 text-amber-900 hover:bg-amber-100"
              >
                Send Verification Link
              </Button>
            </div>
          )}

          {/* Tabs shown ONLY for Founder / Editor — Contributors go straight to their writing! */}
          {isEditorOrFounder && (
            <div className="flex items-center gap-6 mt-5 pt-2 border-t border-forge-border overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'articles', label: `Articles (${articles.length})` },
                  { id: 'authors', label: `Authors (${authors.length})` },
                  ...(isFounder
                    ? [{ id: 'subscribers' as const, label: `Subscribers (${subscribers.length})` }]
                    : []),
                ] as { id: AdminTab; label: string }[]
              ).map((tab) => {
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      'py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors',
                      active
                        ? 'text-forge-ink border-forge-blue'
                        : 'text-forge-muted hover:text-forge-ink border-transparent',
                    ].join(' ')}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-8 sm:py-10 bg-forge-surface min-h-[70vh] border-b border-forge-border">
        <div className="container-standard">
          {/* Status Banner */}
          {notice && (
            <div
              role={notice.tone === 'error' ? 'alert' : 'status'}
              className={`mb-6 rounded-xl border px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-3 ${
                notice.tone === 'error'
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-forge-blue-soft/60 border-forge-blue/25 text-forge-ink'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span>{notice.text}</span>
                {notice.liveHref && (
                  <Link
                    to={notice.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-forge-blue hover:underline"
                  >
                    View Live Article ↗
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss notice"
                className="shrink-0 opacity-70 hover:opacity-100"
              >
                <ForgeIcon name="cross" className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ══ TAB: ARTICLES (Also the sole calm view for Contributors) ══ */}
          {(activeTab === 'articles' || !isEditorOrFounder) && (
            <div className="space-y-5">
              {/* Calm Search + Filter Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search articles…"
                    className="input-base sm:max-w-xs bg-white"
                  />
                  {isEditorOrFounder && (
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as 'all' | InsightArticleStatus)}
                      className="input-base sm:w-44 bg-white"
                    >
                      <option value="all">All Statuses</option>
                      <option value="draft">Draft</option>
                      <option value="in_review">Sent for review</option>
                      <option value="approved">Approved</option>
                      <option value="published">Live</option>
                    </select>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {hasNewDraftAutosave && (
                    <Button type="button" variant="ghost" size="sm" onClick={restoreNewDraft}>
                      Resume Saved Draft
                    </Button>
                  )}

                  {/* Founder overflow menu keeping daily toolbar clutter-free */}
                  {isFounder && (
                    <div ref={moreMenuRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setMoreMenuOpen((prev) => !prev)}
                        aria-label="More options"
                        aria-expanded={moreMenuOpen}
                        className="h-[38px] px-3 rounded-pill border border-forge-border bg-white text-forge-secondary hover:text-forge-ink text-xs font-semibold"
                      >
                        ⋯ More
                      </button>
                      {moreMenuOpen && (
                        <div className="absolute right-0 top-[calc(100%+6px)] w-60 rounded-xl border border-forge-border bg-white shadow-elevated p-1.5 z-30">
                          <button
                            type="button"
                            disabled={seeding}
                            onClick={() => void handleImportExisting()}
                            className="w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-forge-ink hover:bg-forge-surface disabled:opacity-50"
                          >
                            {seeding ? 'Importing articles…' : 'Import Existing Articles'}
                            <span className="block font-normal text-forge-muted mt-0.5">
                              Copy bundled articles so you can edit them here.
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {loadingData ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-10 text-center text-sm text-forge-muted">
                  Loading articles…
                </div>
              ) : filteredArticles.length > 0 ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border overflow-hidden">
                  {filteredArticles.map((article) => {
                    const st = article.status ?? 'published'
                    return (
                      <div
                        key={article.id}
                        className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-forge-surface/40 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0 flex-1">
                          {article.coverImage && (
                            <img
                              src={article.coverImage}
                              alt=""
                              className="hidden sm:block w-20 h-14 rounded-lg object-cover border border-forge-border bg-forge-container shrink-0"
                              loading="lazy"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <FormatBadge format={article.format} />
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-[4px] border text-[10px] font-semibold uppercase tracking-wide ${statusBadgeStyle(st)}`}
                              >
                                {friendlyStatusLabel(st)}
                              </span>
                              <span className="text-[11px] text-forge-muted">
                                {article.categoryLabel}
                              </span>
                              <span className="text-[11px] text-forge-muted tabular-nums">
                                · {formatPublishedDate(article.publishedAt)}
                              </span>
                            </div>
                            <h2 className="font-display font-bold text-base text-forge-ink truncate">
                              {article.title}
                            </h2>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => void openEditArticle(article)}
                          >
                            Edit
                          </Button>
                          <Link
                            to={`/insights/${article.id}${st !== 'published' ? '?preview=1' : ''}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3.5 py-2 rounded-pill border border-forge-border bg-white text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue min-h-[38px]"
                          >
                            Preview ↗
                          </Link>
                          {isFounder && article.source === 'firestore' && (
                            confirmDeleteSlug === article.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteArticle(article)}
                                  className="px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg min-h-[38px]"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteSlug(null)}
                                  className="px-2.5 py-2 text-xs font-semibold text-forge-secondary hover:text-forge-ink rounded-lg min-h-[38px]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteSlug(article.id)}
                                className="px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg min-h-[38px]"
                              >
                                Delete
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-10 text-center space-y-4">
                  <p className="text-base font-display font-bold text-forge-ink">
                    {isEditorOrFounder
                      ? 'No matching articles'
                      : 'Ready to write your first piece?'}
                  </p>
                  <p className="text-sm text-forge-secondary max-w-sm mx-auto">
                    {isEditorOrFounder
                      ? 'Try clearing your search or start a fresh article.'
                      : 'Write freely in the visual editor, save drafts anytime, and send them for review when ready.'}
                  </p>
                  <Button type="button" variant="primary" size="md" onClick={openNewArticle}>
                    + Write Article
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ══ TAB: AUTHORS (Founder / Editor Only) ══ */}
          {activeTab === 'authors' && isEditorOrFounder && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className={`${isFounder ? 'lg:col-span-7' : 'lg:col-span-12'} rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border`}>
                {authors.map((a) => (
                  <div key={a.uid} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={a.photoUrl}
                        alt={a.name}
                        className="w-12 h-12 rounded-full object-cover object-top border border-forge-border shrink-0 bg-forge-container"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-forge-blue font-bold">
                          {a.role}
                        </div>
                        <div className="font-display font-bold text-base text-forge-ink truncate">
                          {a.name}
                        </div>
                        <div className="text-xs text-forge-muted truncate">{a.title}</div>
                      </div>
                    </div>
                    {isFounder && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setAuthorDraft(a)
                          setAuthorPhotoError(false)
                        }}
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {isFounder && (
                <form
                  onSubmit={handleSaveAuthor}
                  className="lg:col-span-5 rounded-2xl border border-forge-border bg-forge-canvas p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-base text-forge-ink">
                      {authorDraft.uid ? 'Edit Author' : 'Add Author'}
                    </h2>
                    {authorDraft.uid && (
                      <button
                        type="button"
                        onClick={() => {
                          setAuthorDraft(createEmptyAuthor())
                          setAuthorPhotoError(false)
                        }}
                        className="text-xs font-medium text-forge-muted hover:text-forge-ink"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3.5">
                    {authorDraft.photoUrl && isValidSafeUrl(authorDraft.photoUrl) && !authorPhotoError ? (
                      <img
                        src={authorDraft.photoUrl}
                        alt={authorDraft.name || 'Author preview'}
                        onError={() => setAuthorPhotoError(true)}
                        className="w-12 h-12 rounded-full object-cover object-top border border-forge-border bg-forge-container shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full border border-dashed border-forge-border bg-forge-surface flex items-center justify-center text-forge-muted text-xs font-semibold shrink-0">
                        {(authorDraft.name || '?').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <label htmlFor="au-photo" className="label-base">
                        Photo Link
                      </label>
                      <input
                        id="au-photo"
                        type="text"
                        value={authorDraft.photoUrl}
                        onChange={(e) => {
                          setAuthorPhotoError(false)
                          setAuthorDraft((p) => ({ ...p, photoUrl: e.target.value }))
                        }}
                        placeholder="https://... or /assets/..."
                        className="input-base text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="au-name" className="label-base">
                        Full Name
                      </label>
                      <input
                        id="au-name"
                        type="text"
                        required
                        value={authorDraft.name}
                        onChange={(e) =>
                          setAuthorDraft((p) => ({
                            ...p,
                            name: e.target.value,
                            slug: p.slug || slugify(e.target.value),
                            uid: p.uid || slugify(e.target.value),
                          }))
                        }
                        placeholder="e.g. Jane Doe"
                        className="input-base"
                      />
                    </div>
                    <div>
                      <label htmlFor="au-role" className="label-base">
                        Role
                      </label>
                      <select
                        id="au-role"
                        value={authorDraft.role}
                        onChange={(e) =>
                          setAuthorDraft((p) => ({ ...p, role: e.target.value as AuthorRole }))
                        }
                        className="input-base"
                      >
                        <option value="contributor">Contributor</option>
                        <option value="editor">Editor</option>
                        <option value="founder">Founder</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="au-title" className="label-base">
                      Job Title
                    </label>
                    <input
                      id="au-title"
                      type="text"
                      value={authorDraft.title}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g. Staff Writer"
                      className="input-base"
                    />
                  </div>

                  <div>
                    <label htmlFor="au-bio" className="label-base">
                      Short Bio
                    </label>
                    <textarea
                      id="au-bio"
                      rows={3}
                      value={authorDraft.bio}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, bio: e.target.value }))}
                      placeholder="One or two sentences about this writer…"
                      className="input-base resize-y"
                    />
                  </div>

                  <div>
                    <label htmlFor="au-uid" className="label-base">
                      Profile ID (auto-filled)
                    </label>
                    <input
                      id="au-uid"
                      type="text"
                      required
                      value={authorDraft.uid}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, uid: e.target.value }))}
                      placeholder="e.g. jane-doe"
                      className="input-base font-mono text-xs"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="sm" loading={savingAuthor} className="w-full">
                    Save Author
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* ══ TAB: SUBSCRIBERS (Founder Only) ══ */}
          {activeTab === 'subscribers' && isFounder && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-forge-secondary tabular-nums">
                  {subscribers.length} Forge Dispatch{' '}
                  {subscribers.length === 1 ? 'subscriber' : 'subscribers'}
                </p>
                {subscribers.length > 0 && (
                  <Button type="button" variant="ghost" size="sm" onClick={handleExportSubscribersCsv}>
                    Download CSV
                  </Button>
                )}
              </div>

              {subscribers.length > 0 ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border overflow-x-auto">
                  {subscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-forge-ink">{sub.email}</div>
                        <div className="text-xs text-forge-muted tabular-nums">
                          {sub.source} ·{' '}
                          {new Date(sub.createdAtMs).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                      </div>

                      {confirmRemoveSubId === sub.id ? (
                        <div className="inline-flex items-center gap-2 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteDispatchSubscriber(sub.id)
                              setConfirmRemoveSubId(null)
                              await reloadWorkspace()
                            }}
                            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                          >
                            Confirm Remove
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveSubId(null)}
                            className="px-2 py-1.5 text-xs font-medium text-forge-secondary hover:text-forge-ink"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveSubId(sub.id)}
                          className="text-xs font-semibold text-red-600 hover:underline self-start sm:self-auto"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-10 text-center text-sm text-forge-secondary">
                  No Forge Dispatch subscribers yet.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
