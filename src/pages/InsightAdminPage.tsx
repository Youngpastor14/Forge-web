import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  DEFAULT_AUTHORS,
  FOUNDER_AUTHOR_ID,
  INSIGHT_CATEGORIES,
  INSIGHT_FORMATS,
  INSIGHT_PRODUCTS,
} from '@/data/insightTaxonomy'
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
  InsightCategorySlug,
  InsightFormat,
} from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import FormatBadge from '@/components/insights/FormatBadge'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'

type AdminTab = 'articles' | 'editor' | 'authors' | 'subscribers'

interface EditorFormState {
  slug: string
  isExistingInFirestore: boolean
  isLockedSlug: boolean
  title: string
  excerpt: string
  body: string
  coverImage: string
  coverAlt: string
  authorId: string
  categorySlug: InsightCategorySlug
  format: InsightFormat
  tagsText: string
  productSlugs: string[]
  status: InsightArticleStatus
  isFeatured: boolean
  isEditorsPick: boolean
  publishedAt: string
  seoTitle: string
  seoDescription: string
  revisionSummary: string
}

const LOCAL_DRAFT_KEY = 'fortex_insight_admin_autosave_v1'

function createBlankDraft(defaultAuthorId: string): EditorFormState {
  return {
    slug: '',
    isExistingInFirestore: false,
    isLockedSlug: false,
    title: '',
    excerpt: '',
    body: '<p></p>',
    coverImage: '/assets/insights/the-trust-deficit/cover.webp',
    coverAlt: '',
    authorId: defaultAuthorId,
    categorySlug: 'business',
    format: 'insight',
    tagsText: '',
    productSlugs: ['fortex-forge'],
    status: 'draft',
    isFeatured: false,
    isEditorsPick: false,
    publishedAt: new Date().toISOString().slice(0, 10),
    seoTitle: '',
    seoDescription: '',
    revisionSummary: '',
  }
}

function articleToForm(article: Insight): EditorFormState {
  return {
    slug: article.id,
    isExistingInFirestore: article.source === 'firestore',
    isLockedSlug: true,
    title: article.title,
    excerpt: article.excerpt,
    body: article.content ?? '',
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

function statusStyle(status: InsightArticleStatus): string {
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

// ─── Main Route Component ─────────────────────────────────────────────────────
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

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [resetMessage, setResetMessage] = useState<string | null>(null)

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('articles')
  const [articles, setArticles] = useState<Insight[]>([])
  const [authors, setAuthors] = useState<InsightAuthorRecord[]>(DEFAULT_AUTHORS)
  const [subscribers, setSubscribers] = useState<DispatchSubscriber[]>([])
  const [revisions, setRevisions] = useState<EditorialRevision[]>([])
  const [loadingData, setLoadingData] = useState(false)
  const [notice, setNotice] = useState<{ tone: 'info' | 'error'; text: string } | null>(null)

  // Filter state
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | InsightArticleStatus>('all')

  // Editor state
  const [form, setForm] = useState<EditorFormState>(() => createBlankDraft(FOUNDER_AUTHOR_ID))
  const [editorPreview, setEditorPreview] = useState(false)
  const [saving, setSaving] = useState(false)
  const [coverPreviewError, setCoverPreviewError] = useState(false)
  const [sendingVerification, setSendingVerification] = useState(false)
  const [autosaveStatus, setAutosaveStatus] = useState<string | null>(null)
  const [hasSavedLocalDraft, setHasSavedLocalDraft] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null)

  // Author form state
  const [authorDraft, setAuthorDraft] = useState<InsightAuthorRecord>({
    uid: '',
    slug: '',
    name: '',
    title: '',
    bio: '',
    role: 'contributor',
    photoUrl: '',
    socials: { linkedin: '', twitter: '', website: '' },
  })
  const [savingAuthor, setSavingAuthor] = useState(false)

  const reloadWorkspace = useCallback(async () => {
    if (!user) return
    setLoadingData(true)
    try {
      const [articleList, authorList] = await Promise.all([
        loadAllAdminArticles({ isEditorOrFounder, uid: user.uid }),
        loadAuthors(true),
      ])
      setArticles(articleList)
      setAuthors(authorList)
      if (isFounder) {
        const subs = await loadDispatchSubscribers()
        setSubscribers(subs)
      }
    } catch {
      setNotice({
        tone: 'error',
        text: 'Could not load editorial records. Verify your permissions and email verification status.',
      })
    } finally {
      setLoadingData(false)
    }
  }, [user, isEditorOrFounder, isFounder])

  useEffect(() => {
    if (user && authReady) {
      void reloadWorkspace()
    }
  }, [user, authReady, reloadWorkspace])

  // Check if a local autosave draft exists
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LOCAL_DRAFT_KEY)
      setHasSavedLocalDraft(Boolean(raw))
    } catch {
      setHasSavedLocalDraft(false)
    }
  }, [])

  // Debounced autosave to localStorage while editing (never spams Firestore on keystrokes)
  useEffect(() => {
    if (activeTab !== 'editor' || (!form.title.trim() && !form.excerpt.trim())) return
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), form }))
        setAutosaveStatus(`Draft autosaved locally at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`)
        setHasSavedLocalDraft(true)
      } catch {
        // Ignore storage errors
      }
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [form, activeTab])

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
          'Email/Password sign-in is not yet enabled in your Firebase Console (Authentication → Sign-in method → Email/Password).'
        )
      } else {
        setLoginError('Invalid email or password. Please try again.')
      }
    } finally {
      setLoginLoading(false)
    }
  }

  const handlePasswordReset = async () => {
    if (!loginEmail.trim()) {
      setLoginError('Enter your email address above first to receive a reset link.')
      return
    }
    setLoginError(null)
    try {
      await resetPassword(loginEmail)
      setResetMessage(`Password reset email sent to ${loginEmail.trim()}.`)
    } catch {
      setLoginError('Could not send password reset email. Confirm the account exists.')
    }
  }

  const openNewArticle = () => {
    setForm(createBlankDraft(authorProfile?.uid ?? FOUNDER_AUTHOR_ID))
    setCoverPreviewError(false)
    setRevisions([])
    setEditorPreview(false)
    setAutosaveStatus(null)
    setActiveTab('editor')
  }

  const openEditArticle = async (article: Insight) => {
    setForm(articleToForm(article))
    setCoverPreviewError(false)
    setEditorPreview(false)
    setAutosaveStatus(null)
    setActiveTab('editor')
    if (article.source === 'firestore') {
      const revs = await loadEditorialRevisions(article.id)
      setRevisions(revs)
    } else {
      setRevisions([])
    }
  }

  const restoreLocalDraft = () => {
    try {
      const raw = window.localStorage.getItem(LOCAL_DRAFT_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as { form?: EditorFormState }
      if (parsed?.form) {
        setForm(parsed.form)
        setCoverPreviewError(false)
        setActiveTab('editor')
        setNotice({ tone: 'info', text: 'Restored your local autosaved draft.' })
      }
    } catch {
      setNotice({ tone: 'error', text: 'Could not parse the saved draft.' })
    }
  }

  const handleSendVerification = async () => {
    setSendingVerification(true)
    setNotice(null)
    try {
      await sendVerificationEmail()
      setNotice({
        tone: 'info',
        text: `Verification email sent to ${user?.email}. Open the link, then sign out and back in.`,
      })
    } catch {
      setNotice({
        tone: 'error',
        text: 'Could not send verification email right now. Please wait a minute and try again.',
      })
    } finally {
      setSendingVerification(false)
    }
  }

  const handleSaveArticle = async (targetStatus?: InsightArticleStatus) => {
    setSaving(true)
    setNotice(null)
    const nextStatus = targetStatus ?? form.status
    try {
      const tags = form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      await saveArticle(
        {
          slug: form.slug || slugify(form.title),
          title: form.title,
          excerpt: form.excerpt,
          body: form.body,
          coverImage: form.coverImage,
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
          revisionSummary: form.revisionSummary || `Saved as ${nextStatus}`,
          editorName: authorProfile?.name || user?.email || 'Editor',
        },
        {
          isExistingInFirestore: form.isExistingInFirestore,
          isEditorOrFounder,
        }
      )

      const finalSlug = slugify(form.slug || form.title)
      setForm((prev) => ({
        ...prev,
        slug: finalSlug,
        isExistingInFirestore: true,
        isLockedSlug: true,
        status: nextStatus,
        revisionSummary: '',
      }))
      try {
        window.localStorage.removeItem(LOCAL_DRAFT_KEY)
        setHasSavedLocalDraft(false)
      } catch {
        // ignore
      }
      setNotice({
        tone: 'info',
        text:
          nextStatus === 'published'
            ? `Published "${form.title}".`
            : `Saved "${form.title}" as ${nextStatus.replace('_', ' ')}.`,
      })
      await reloadWorkspace()
      const revs = await loadEditorialRevisions(finalSlug)
      setRevisions(revs)
    } catch (err) {
      setNotice({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Unable to save article.',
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
      setNotice({ tone: 'info', text: `Deleted "${article.title}".` })
      await reloadWorkspace()
    } catch {
      setNotice({ tone: 'error', text: 'Failed to delete article.' })
    }
  }

  const handleSeedLegacy = async () => {
    setSeeding(true)
    setNotice(null)
    try {
      const res = await seedLegacyContentToFirestore()
      setNotice({
        tone: 'info',
        text: `Synced ${res.articlesSynced} new articles, ${res.categoriesSynced} categories, and ${res.productsSynced} products to Firestore.`,
      })
      await reloadWorkspace()
    } catch (err) {
      setNotice({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Could not sync legacy content to Firestore.',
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
      await saveAuthorProfile(authorDraft)
      setNotice({ tone: 'info', text: `Saved author profile for ${authorDraft.name}.` })
      setAuthorDraft({
        uid: '',
        slug: '',
        name: '',
        title: '',
        bio: '',
        role: 'contributor',
        photoUrl: '',
        socials: { linkedin: '', twitter: '', website: '' },
      })
      await reloadWorkspace()
    } catch {
      setNotice({ tone: 'error', text: 'Failed to save author profile.' })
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
      return a.title.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)
    })
  }, [articles, searchText, statusFilter])

  const previewHtml = useMemo(() => sanitizeArticleHtml(form.body), [form.body])

  // ── Unconfigured Notice ─────────────────────────────────────────────────────
  if (!isFirebaseConfigured) {
    return (
      <>
        <InsightSeo
          title="Editorial Dashboard — Fortex Insight"
          description="Protected Fortex Insight editorial workspace."
          canonicalPath="/insights/admin"
          noindex
        />
        <div className="min-h-[70vh] flex items-center justify-center px-5 py-16 bg-forge-surface">
          <div className="max-w-md w-full rounded-2xl border border-forge-border bg-forge-canvas p-8 text-center shadow-card">
            <SectionEyebrow center tone="blue" className="mb-3">
              EDITORIAL DESK
            </SectionEyebrow>
            <h1 className="font-display text-2xl font-bold text-forge-ink mb-3">
              Firebase is not connected here
            </h1>
            <p className="text-sm text-forge-secondary leading-relaxed mb-6">
              Add your <code className="font-mono text-xs bg-forge-container px-1.5 py-0.5 rounded">VITE_FIREBASE_*</code> variables to sign in and manage Fortex Insight articles.
            </p>
            <Link to="/insights" className="text-sm font-semibold text-forge-blue hover:underline">
              ← Return to Fortex Insight
            </Link>
          </div>
        </div>
      </>
    )
  }

  // ── Auth Loading ────────────────────────────────────────────────────────────
  if (!authReady) {
    return (
      <>
        <InsightSeo
          title="Editorial Dashboard — Fortex Insight"
          description="Protected Fortex Insight editorial workspace."
          canonicalPath="/insights/admin"
          noindex
        />
        <div className="min-h-[60vh] flex items-center justify-center bg-forge-surface">
          <p className="text-sm text-forge-muted">Checking editorial session...</p>
        </div>
      </>
    )
  }

  // ── Sign-In Screen ──────────────────────────────────────────────────────────
  if (!user) {
    return (
      <>
        <InsightSeo
          title="Sign In — Fortex Insight Editorial Desk"
          description="Sign in to manage Fortex Insight publications."
          canonicalPath="/insights/admin"
          noindex
        />
        <section className="min-h-[75vh] flex items-center justify-center px-5 py-14 bg-forge-surface border-b border-forge-border">
          <div className="w-full max-w-md rounded-2xl border border-forge-border bg-forge-canvas p-7 sm:p-9 shadow-card">
            <SectionEyebrow tone="blue" className="mb-3">
              FORTEX INSIGHT ADMIN
            </SectionEyebrow>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] mb-2">
              Editorial sign in
            </h1>
            <p className="text-sm text-forge-secondary mb-7 leading-relaxed">
              Sign in with your authorized email and password to draft, review, and publish articles.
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
                  placeholder="you@fortexforge.com"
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
                Sign In to Dashboard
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

  // ── Authenticated Editorial Dashboard ───────────────────────────────────────
  return (
    <>
      <InsightSeo
        title="Editorial Dashboard — Fortex Insight"
        description="Protected Fortex Insight editorial workspace."
        canonicalPath="/insights/admin"
        noindex
      />

      {/* Compact Mobile-Friendly Workspace Header */}
      <section className="bg-forge-canvas border-b border-forge-border py-5">
        <div className="container-standard">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-forge-muted mb-1">
                <span className="font-semibold text-forge-ink">Editorial Desk</span>
                <span aria-hidden="true">·</span>
                <span className="text-forge-blue font-bold">
                  {role ?? 'contributor'}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] truncate">
                Publication Console
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button type="button" variant="primary" size="sm" onClick={openNewArticle}>
                + New Article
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
                Your email address is not yet verified. Verify your email so role-based Firestore rules allow publishing.
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                loading={sendingVerification}
                onClick={() => void handleSendVerification()}
                className="shrink-0 bg-white border-amber-300 text-amber-900 hover:bg-amber-100"
              >
                Send Verification Email
              </Button>
            </div>
          )}

          {/* Tab Strip */}
          <div className="flex items-center gap-2 overflow-x-auto mt-5 pt-4 border-t border-forge-border">
            {(
              [
                { id: 'articles', label: `Articles (${articles.length})` },
                { id: 'editor', label: form.isLockedSlug ? 'Edit Article' : 'New Draft' },
                { id: 'authors', label: `Authors (${authors.length})` },
                ...(isFounder ? [{ id: 'subscribers' as const, label: `Subscribers (${subscribers.length})` }] : []),
              ] as { id: AdminTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
                    active
                      ? 'bg-forge-ink border-forge-ink text-white'
                      : 'bg-forge-canvas border-forge-border text-forge-secondary hover:text-forge-ink'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-10 bg-forge-surface min-h-[70vh] border-b border-forge-border">
        <div className="container-standard">
          {/* Status Notice Banner */}
          {notice && (
            <div
              role={notice.tone === 'error' ? 'alert' : 'status'}
              className={`mb-6 rounded-xl border px-4 py-3 text-sm flex items-start justify-between gap-3 ${
                notice.tone === 'error'
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-forge-blue-soft/60 border-forge-blue/25 text-forge-ink'
              }`}
            >
              <span>{notice.text}</span>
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

          {/* ══ TAB: ARTICLES ══ */}
          {activeTab === 'articles' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Filter by title or slug..."
                    className="input-base sm:max-w-xs"
                  />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'all' | InsightArticleStatus)}
                    className="input-base sm:w-44"
                  >
                    <option value="all">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="in_review">In Review</option>
                    <option value="approved">Approved</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {hasSavedLocalDraft && (
                    <Button type="button" variant="ghost" size="sm" onClick={restoreLocalDraft}>
                      Restore Local Draft
                    </Button>
                  )}
                  {isFounder && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      loading={seeding}
                      onClick={() => void handleSeedLegacy()}
                    >
                      Sync Legacy to Firestore
                    </Button>
                  )}
                </div>
              </div>

              {loadingData ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-8 text-center text-sm text-forge-muted">
                  Loading publications...
                </div>
              ) : filteredArticles.length > 0 ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border overflow-hidden">
                  {filteredArticles.map((article) => {
                    const st = article.status ?? 'published'
                    return (
                      <div
                        key={article.id}
                        className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <FormatBadge format={article.format} />
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-[4px] border text-[10px] font-mono uppercase font-bold ${statusStyle(st)}`}
                            >
                              {st.replace('_', ' ')}
                            </span>
                            <span className="text-[11px] text-forge-muted">
                              {article.categoryLabel}
                            </span>
                            <span className="text-[11px] text-forge-muted tabular-nums">
                              · {formatPublishedDate(article.publishedAt)}
                            </span>
                            {article.source === 'local' && (
                              <span className="text-[10px] font-mono text-forge-muted">
                                · Local Seed
                              </span>
                            )}
                          </div>
                          <h2 className="font-display font-bold text-base text-forge-ink truncate">
                            {article.title}
                          </h2>
                          <p className="text-xs text-forge-muted truncate mt-0.5">
                            /insights/{article.id}
                          </p>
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
                            className="inline-flex items-center px-3.5 py-2 rounded-pill border border-forge-border text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue min-h-[38px]"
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
                                  Confirm Delete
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
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-10 text-center">
                  <p className="text-sm text-forge-secondary mb-4">No articles match your filters.</p>
                  <Button type="button" variant="primary" size="sm" onClick={openNewArticle}>
                    Create First Draft
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ══ TAB: EDITOR ══ */}
          {activeTab === 'editor' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditorPreview(false)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border min-h-[38px] ${
                      !editorPreview
                        ? 'bg-forge-ink border-forge-ink text-white'
                        : 'bg-forge-canvas border-forge-border text-forge-secondary'
                    }`}
                  >
                    Compose
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorPreview(true)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border min-h-[38px] ${
                      editorPreview
                        ? 'bg-forge-ink border-forge-ink text-white'
                        : 'bg-forge-canvas border-forge-border text-forge-secondary'
                    }`}
                  >
                    Live Preview
                  </button>
                </div>

                {autosaveStatus && (
                  <span className="text-xs text-forge-muted tabular-nums">{autosaveStatus}</span>
                )}
              </div>

              {editorPreview ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-6 sm:p-10 max-w-3xl mx-auto">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <FormatBadge format={form.format} />
                    <span className="text-xs text-forge-muted">
                      {computeReadingTimeMinutes(form.body)} min read · {form.publishedAt}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-forge-ink tracking-[-0.025em] mb-3">
                    {form.title || 'Untitled Article'}
                  </h2>
                  <p className="text-base text-forge-secondary mb-6">{form.excerpt}</p>
                  {form.coverImage && (
                    <img
                      src={form.coverImage}
                      alt={form.coverAlt || form.title}
                      className="w-full aspect-[16/9] object-cover rounded-xl border border-forge-border mb-8"
                    />
                  )}
                  <div
                    className="prose-forge"
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Core Content */}
                  <div className="lg:col-span-8 rounded-2xl border border-forge-border bg-forge-canvas p-5 sm:p-7 space-y-5">
                    <div>
                      <label htmlFor="ed-title" className="label-base">
                        Headline *
                      </label>
                      <input
                        id="ed-title"
                        type="text"
                        value={form.title}
                        onChange={(e) => {
                          const title = e.target.value
                          setForm((prev) => ({
                            ...prev,
                            title,
                            slug: prev.isLockedSlug ? prev.slug : slugify(title),
                          }))
                        }}
                        placeholder="Write a clear, memorable headline..."
                        className="input-base font-display font-bold text-base"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="ed-slug" className="label-base">
                          Permanent URL Slug
                        </label>
                        <input
                          id="ed-slug"
                          type="text"
                          value={form.slug}
                          disabled={form.isLockedSlug}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                          }
                          placeholder="auto-generated-from-title"
                          className="input-base font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label htmlFor="ed-date" className="label-base">
                          Publication Date
                        </label>
                        <input
                          id="ed-date"
                          type="date"
                          value={form.publishedAt}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, publishedAt: e.target.value }))
                          }
                          className="input-base"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ed-excerpt" className="label-base">
                        Excerpt / Summary *
                      </label>
                      <textarea
                        id="ed-excerpt"
                        rows={3}
                        value={form.excerpt}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                        }
                        placeholder="One crisp paragraph summarizing why this piece matters..."
                        className="input-base resize-y"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="ed-body" className="label-base mb-0">
                          Article Body (HTML / Prose)
                        </label>
                        <span className="text-[11px] font-mono text-forge-muted tabular-nums">
                          {computeReadingTimeMinutes(form.body)} min read
                        </span>
                      </div>
                      <textarea
                        id="ed-body"
                        rows={14}
                        value={form.body}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, body: e.target.value }))
                        }
                        placeholder="<p>Start writing...</p>"
                        className="input-base font-mono text-xs leading-relaxed resize-y"
                      />
                      <p className="text-[11px] text-forge-muted mt-1.5">
                        Supports clean semantic tags: &lt;p&gt;, &lt;h2&gt;, &lt;h3&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;blockquote&gt;, &lt;strong&gt;, &lt;a&gt;, &lt;hr /&gt;. Scripts are automatically stripped.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="ed-rev" className="label-base">
                        Revision Note (Optional)
                      </label>
                      <input
                        id="ed-rev"
                        type="text"
                        value={form.revisionSummary}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, revisionSummary: e.target.value }))
                        }
                        placeholder="e.g. Updated section two examples and SEO title"
                        className="input-base"
                      />
                    </div>
                  </div>

                  {/* Right: Taxonomy, Media, Workflow & SEO */}
                  <div className="lg:col-span-4 space-y-5">
                    <div className="rounded-2xl border border-forge-border bg-forge-canvas p-5 space-y-4">
                      <h2 className="font-display font-bold text-sm text-forge-ink">
                        Workflow &amp; Placement
                      </h2>

                      <div>
                        <label htmlFor="ed-status" className="label-base">
                          Status
                        </label>
                        <select
                          id="ed-status"
                          value={form.status}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              status: e.target.value as InsightArticleStatus,
                            }))
                          }
                          className="input-base"
                        >
                          <option value="draft">Draft</option>
                          <option value="in_review">In Review</option>
                          {isEditorOrFounder && <option value="approved">Approved</option>}
                          {isEditorOrFounder && <option value="published">Published</option>}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="ed-cat" className="label-base">
                          Editorial Pillar (1 Primary)
                        </label>
                        <select
                          id="ed-cat"
                          value={form.categorySlug}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              categorySlug: e.target.value as InsightCategorySlug,
                            }))
                          }
                          className="input-base"
                        >
                          {INSIGHT_CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="ed-format" className="label-base">
                          Format Label
                        </label>
                        <select
                          id="ed-format"
                          value={form.format}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              format: e.target.value as InsightFormat,
                            }))
                          }
                          className="input-base"
                        >
                          {INSIGHT_FORMATS.map((f) => (
                            <option key={f.slug} value={f.slug}>
                              {f.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="ed-author" className="label-base">
                          Author
                        </label>
                        <select
                          id="ed-author"
                          value={form.authorId}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, authorId: e.target.value }))
                          }
                          className="input-base"
                        >
                          {authors.map((a) => (
                            <option key={a.uid} value={a.uid}>
                              {a.name} ({a.role})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="ed-tags" className="label-base">
                          Tags (comma-separated)
                        </label>
                        <input
                          id="ed-tags"
                          type="text"
                          value={form.tagsText}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, tagsText: e.target.value }))
                          }
                          placeholder="Positioning, SaaS, Strategy"
                          className="input-base"
                        />
                      </div>

                      <div>
                        <span className="label-base">Associated Products</span>
                        <div className="grid grid-cols-2 gap-2">
                          {INSIGHT_PRODUCTS.map((prod) => {
                            const checked = form.productSlugs.includes(prod.slug)
                            return (
                              <label
                                key={prod.slug}
                                className="flex items-center gap-2 text-xs text-forge-ink py-1 cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      productSlugs: checked
                                        ? prev.productSlugs.filter((s) => s !== prod.slug)
                                        : [...prev.productSlugs, prod.slug],
                                    }))
                                  }
                                  className="rounded border-forge-border text-forge-blue focus:ring-forge-blue"
                                />
                                <span>{prod.name}</span>
                              </label>
                            )
                          })}
                        </div>
                      </div>

                      {isEditorOrFounder && (
                        <div className="pt-2 border-t border-forge-border space-y-2">
                          <label className="flex items-center gap-2 text-xs font-medium text-forge-ink cursor-pointer">
                            <input
                              type="checkbox"
                              checked={form.isFeatured}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, isFeatured: e.target.checked }))
                              }
                              className="rounded border-forge-border text-forge-blue focus:ring-forge-blue"
                            />
                            Featured Story on Homepage
                          </label>
                          <label className="flex items-center gap-2 text-xs font-medium text-forge-ink cursor-pointer">
                            <input
                              type="checkbox"
                              checked={form.isEditorsPick}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, isEditorsPick: e.target.checked }))
                              }
                              className="rounded border-forge-border text-forge-blue focus:ring-forge-blue"
                            />
                            Include in Editor&apos;s Picks
                          </label>
                        </div>
                      )}

                      <div className="pt-2 flex flex-col gap-2">
                        <Button
                          type="button"
                          variant="primary"
                          size="md"
                          loading={saving}
                          onClick={() => void handleSaveArticle()}
                          className="w-full"
                        >
                          Save Article
                        </Button>
                        {isEditorOrFounder && form.status !== 'published' && (
                          <Button
                            type="button"
                            variant="inverse"
                            size="sm"
                            loading={saving}
                            onClick={() => void handleSaveArticle('published')}
                            className="w-full"
                          >
                            Publish Live Now
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Featured Image (Direct URL + Live Preview — Firebase Spark Compatible) */}
                    <div className="rounded-2xl border border-forge-border bg-forge-canvas p-5 space-y-3">
                      <h2 className="font-display font-bold text-sm text-forge-ink">
                        Featured Image
                      </h2>
                      {form.coverImage && isValidSafeUrl(form.coverImage) && !coverPreviewError ? (
                        <img
                          key={form.coverImage}
                          src={form.coverImage}
                          alt={form.coverAlt || 'Featured preview'}
                          onLoad={() => setCoverPreviewError(false)}
                          onError={() => setCoverPreviewError(true)}
                          className="w-full aspect-[16/9] object-cover rounded-lg border border-forge-border bg-forge-container"
                        />
                      ) : (
                        <div className="w-full aspect-[16/9] rounded-lg border border-dashed border-forge-border bg-forge-container flex items-center justify-center px-4 text-center text-xs text-forge-muted">
                          {coverPreviewError
                            ? 'Preview failed to load. Check that this URL points directly to an image.'
                            : form.coverImage
                              ? 'Enter a valid https:// URL or /assets/... path to preview.'
                              : 'Live cover preview will appear here.'}
                        </div>
                      )}
                      <div>
                        <label htmlFor="ed-cover-url" className="label-base">
                          Direct Image URL
                        </label>
                        <input
                          id="ed-cover-url"
                          type="text"
                          placeholder="https://... or /assets/insights/.../cover.webp"
                          value={form.coverImage}
                          onChange={(e) => {
                            setCoverPreviewError(false)
                            setForm((prev) => ({ ...prev, coverImage: e.target.value }))
                          }}
                          className="input-base text-xs"
                        />
                        <p className="text-[11px] text-forge-muted mt-1.5 leading-relaxed">
                          Paste a direct image link (e.g., from Cloudinary, ImgBB, or a <code className="font-mono">/assets/</code> path in your repo). No Firebase Storage required.
                        </p>
                      </div>
                      <div>
                        <label htmlFor="ed-cover-alt" className="label-base">
                          Alt Text (Accessibility &amp; SEO)
                        </label>
                        <input
                          id="ed-cover-alt"
                          type="text"
                          value={form.coverAlt}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, coverAlt: e.target.value }))
                          }
                          placeholder="Describe what appears in the image..."
                          className="input-base text-xs"
                        />
                      </div>
                    </div>

                    {/* SEO Controls */}
                    <div className="rounded-2xl border border-forge-border bg-forge-canvas p-5 space-y-3">
                      <h2 className="font-display font-bold text-sm text-forge-ink">
                        SEO Metadata
                      </h2>
                      <div>
                        <label htmlFor="ed-seo-title" className="label-base">
                          Meta Title ({form.seoTitle.length}/120)
                        </label>
                        <input
                          id="ed-seo-title"
                          type="text"
                          maxLength={120}
                          value={form.seoTitle}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, seoTitle: e.target.value }))
                          }
                          placeholder="Defaults to article headline"
                          className="input-base text-xs"
                        />
                      </div>
                      <div>
                        <label htmlFor="ed-seo-desc" className="label-base">
                          Meta Description ({form.seoDescription.length}/320)
                        </label>
                        <textarea
                          id="ed-seo-desc"
                          rows={3}
                          maxLength={320}
                          value={form.seoDescription}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, seoDescription: e.target.value }))
                          }
                          placeholder="Defaults to article excerpt"
                          className="input-base text-xs resize-y"
                        />
                      </div>
                    </div>

                    {/* Revision History */}
                    {revisions.length > 0 && (
                      <div className="rounded-2xl border border-forge-border bg-forge-canvas p-5 space-y-3">
                        <h2 className="font-display font-bold text-sm text-forge-ink">
                          Editorial Revisions
                        </h2>
                        <ul className="divide-y divide-forge-border text-xs">
                          {revisions.map((rev) => (
                            <li key={rev.id} className="py-2.5 first:pt-0 last:pb-0">
                              <div className="font-semibold text-forge-ink">{rev.summary}</div>
                              <div className="text-forge-muted mt-0.5 tabular-nums">
                                {rev.editorName} · {rev.status.replace('_', ' ')} ·{' '}
                                {new Date(rev.createdAtMs).toLocaleDateString('en-GB', {
                                  day: 'numeric',
                                  month: 'short',
                                })}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ══ TAB: AUTHORS ══ */}
          {activeTab === 'authors' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className={`${isFounder ? 'lg:col-span-7' : 'lg:col-span-12'} rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border`}>
                {authors.map((a) => (
                  <div key={a.uid} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={a.photoUrl}
                        alt={a.name}
                        className="w-12 h-12 rounded-full object-cover object-top border border-forge-border shrink-0"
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
                        onClick={() => setAuthorDraft(a)}
                      >
                        Edit Profile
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
                  <h2 className="font-display font-bold text-base text-forge-ink">
                    Add / Update Author
                  </h2>
                  <div>
                    <label htmlFor="au-uid" className="label-base">
                      Author ID / Firebase Auth UID
                    </label>
                    <input
                      id="au-uid"
                      type="text"
                      required
                      value={authorDraft.uid}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, uid: e.target.value }))}
                      placeholder="e.g. melo-kaji or Auth UID"
                      className="input-base font-mono text-xs"
                    />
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
                          }))
                        }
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
                        <option value="founder">Founder</option>
                        <option value="editor">Editor</option>
                        <option value="contributor">Contributor</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="au-title" className="label-base">
                      Title
                    </label>
                    <input
                      id="au-title"
                      type="text"
                      value={authorDraft.title}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g. Editor, Fortex Insight"
                      className="input-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="au-photo" className="label-base">
                      Photo URL
                    </label>
                    <input
                      id="au-photo"
                      type="text"
                      value={authorDraft.photoUrl}
                      onChange={(e) => setAuthorDraft((p) => ({ ...p, photoUrl: e.target.value }))}
                      placeholder="/assets/..."
                      className="input-base text-xs"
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
                      className="input-base resize-y"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="sm" loading={savingAuthor} className="w-full">
                    Save Author Profile
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* ══ TAB: SUBSCRIBERS (FOUNDER ONLY) ══ */}
          {activeTab === 'subscribers' && isFounder && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-forge-secondary tabular-nums">
                  {subscribers.length} Forge Dispatch{' '}
                  {subscribers.length === 1 ? 'subscriber' : 'subscribers'} stored in Firestore.
                </p>
                {subscribers.length > 0 && (
                  <Button type="button" variant="ghost" size="sm" onClick={handleExportSubscribersCsv}>
                    Export CSV
                  </Button>
                )}
              </div>

              {subscribers.length > 0 ? (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas divide-y divide-forge-border overflow-x-auto">
                  {subscribers.map((sub) => (
                    <div key={sub.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-forge-ink">{sub.email}</div>
                        <div className="text-xs text-forge-muted tabular-nums">
                          {sub.source} · {new Date(sub.createdAtMs).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteDispatchSubscriber(sub.id)
                          await reloadWorkspace()
                        }}
                        className="text-xs font-semibold text-red-600 hover:underline self-start sm:self-auto"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-forge-border bg-forge-canvas p-10 text-center text-sm text-forge-secondary">
                  No Forge Dispatch subscribers in Firestore yet.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
