import { useEffect } from 'react'
import {
  INSIGHT_CATEGORIES,
  INSIGHT_FORMATS,
  INSIGHT_PRODUCTS,
} from '@/data/insightTaxonomy'
import { computeReadingTimeMinutes, isValidSafeUrl, slugify } from '@/lib/insightCms'
import type {
  EditorialRevision,
  InsightArticleStatus,
  InsightAuthorRecord,
  InsightCategorySlug,
  InsightFormat,
} from '@/types/content'
import { Button } from '@/components/ui/Button'
import { ForgeIcon } from '@/components/ui/Icons'

export interface StudioFormValues {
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

const FORMAT_HINTS: Record<InsightFormat, string> = {
  insight: 'Practical guide or deep dive',
  perspective: 'Opinion, thesis, or analysis',
  'company-news': 'Official Fortex Forge announcement',
  'product-update': 'Wagora, Clavex, or product release',
}

interface PostSettingsDrawerProps {
  open: boolean
  onClose: () => void
  form: StudioFormValues
  onChange: (updater: (prev: StudioFormValues) => StudioFormValues) => void
  authors: InsightAuthorRecord[]
  isEditorOrFounder: boolean
  revisions: EditorialRevision[]
}

/**
 * Slide-out Post Settings drawer keeping the main writing canvas calm and uncluttered.
 * Contributors only see the essentials (Category, Type, Topics, Image Description).
 */
export function PostSettingsDrawer({
  open,
  onClose,
  form,
  onChange,
  authors,
  isEditorOrFounder,
  revisions,
}: PostSettingsDrawerProps) {
  useEffect(() => {
    if (!open) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onEsc)
    return () => document.removeEventListener('keydown', onEsc)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Post settings">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close post settings"
        onClick={onClose}
        className="fixed inset-0 bg-forge-ink/35 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-forge-canvas h-full shadow-2xl border-l border-forge-border flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-forge-border shrink-0">
          <div>
            <h2 className="font-display font-bold text-lg text-forge-ink">
              {isEditorOrFounder ? 'Post Settings' : 'Article Details'}
            </h2>
            <p className="text-xs text-forge-muted">
              {isEditorOrFounder
                ? 'Choose where this appears and how it looks in search.'
                : 'Pick a category and type so editors can review it quickly.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-forge-muted hover:text-forge-ink hover:bg-forge-surface"
          >
            <ForgeIcon name="cross" className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Category */}
          <div>
            <label htmlFor="ps-cat" className="label-base">
              Category
            </label>
            <select
              id="ps-cat"
              value={form.categorySlug}
              onChange={(e) =>
                onChange((prev) => ({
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

          {/* Article Type (Friendly selectable cards) */}
          <div>
            <span className="label-base">Article Type</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {INSIGHT_FORMATS.map((f) => {
                const selected = form.format === f.slug
                return (
                  <button
                    key={f.slug}
                    type="button"
                    onClick={() => onChange((prev) => ({ ...prev, format: f.slug }))}
                    className={[
                      'text-left rounded-xl border px-3.5 py-2.5 transition-colors',
                      selected
                        ? 'border-forge-blue bg-forge-blue-soft/60 text-forge-ink'
                        : 'border-forge-border bg-forge-canvas text-forge-secondary hover:border-forge-ink/30',
                    ].join(' ')}
                  >
                    <div className="text-xs font-bold text-forge-ink">{f.label}</div>
                    <div className="text-[11px] text-forge-muted mt-0.5 leading-snug">
                      {FORMAT_HINTS[f.slug]}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Topics / Tags */}
          <div>
            <label htmlFor="ps-tags" className="label-base">
              Topics (optional)
            </label>
            <input
              id="ps-tags"
              type="text"
              value={form.tagsText}
              onChange={(e) => onChange((prev) => ({ ...prev, tagsText: e.target.value }))}
              placeholder="e.g. Positioning, Strategy, Growth"
              className="input-base text-sm"
            />
            <p className="text-[11px] text-forge-muted mt-1">Separate topics with commas.</p>
          </div>

          {/* Image Description */}
          <div>
            <label htmlFor="ps-alt" className="label-base">
              Cover Image Description
            </label>
            <input
              id="ps-alt"
              type="text"
              value={form.coverAlt}
              onChange={(e) => onChange((prev) => ({ ...prev, coverAlt: e.target.value }))}
              placeholder="Briefly describe what's in the cover photo"
              className="input-base text-sm"
            />
            <p className="text-[11px] text-forge-muted mt-1">
              Helps screen readers and Google understand your image.
            </p>
          </div>

          {/* Editor / Founder-only Settings */}
          {isEditorOrFounder && (
            <>
              <div className="pt-5 border-t border-forge-border space-y-5">
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-forge-muted">
                  Publishing &amp; Placement
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="ps-status" className="label-base">
                      Visibility
                    </label>
                    <select
                      id="ps-status"
                      value={form.status}
                      onChange={(e) =>
                        onChange((prev) => ({
                          ...prev,
                          status: e.target.value as InsightArticleStatus,
                        }))
                      }
                      className="input-base text-sm"
                    >
                      <option value="draft">Draft (private)</option>
                      <option value="in_review">Ready for review</option>
                      <option value="approved">Approved</option>
                      <option value="published">Live (public)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ps-date" className="label-base">
                      Publish Date
                    </label>
                    <input
                      id="ps-date"
                      type="date"
                      value={form.publishedAt}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, publishedAt: e.target.value }))
                      }
                      className="input-base text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ps-author" className="label-base">
                    Author
                  </label>
                  <select
                    id="ps-author"
                    value={form.authorId}
                    onChange={(e) => onChange((prev) => ({ ...prev, authorId: e.target.value }))}
                    className="input-base text-sm"
                  >
                    {authors.map((a) => (
                      <option key={a.uid} value={a.uid}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ps-slug" className="label-base">
                    Web Address
                  </label>
                  <div className="flex items-center rounded-xl border border-forge-border bg-forge-surface overflow-hidden">
                    <span className="text-[11px] font-mono text-forge-muted pl-3 pr-1 whitespace-nowrap">
                      /insights/
                    </span>
                    <input
                      id="ps-slug"
                      type="text"
                      value={form.slug}
                      disabled={form.isLockedSlug}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                      }
                      placeholder="auto-generated"
                      className="w-full bg-transparent border-0 py-2.5 pr-3 pl-0 text-xs font-mono text-forge-ink focus:ring-0 disabled:text-forge-muted"
                    />
                  </div>
                  {form.isLockedSlug && (
                    <p className="text-[11px] text-forge-muted mt-1">
                      Locked after saving so shared links never break.
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  <span className="label-base">Homepage Highlights</span>
                  <label className="flex items-center gap-2.5 text-sm text-forge-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, isFeatured: e.target.checked }))
                      }
                      className="rounded border-forge-border text-forge-blue focus:ring-forge-blue"
                    />
                    Feature at top of homepage
                  </label>
                  <label className="flex items-center gap-2.5 text-sm text-forge-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isEditorsPick}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, isEditorsPick: e.target.checked }))
                      }
                      className="rounded border-forge-border text-forge-blue focus:ring-forge-blue"
                    />
                    Show in Editor&apos;s Picks
                  </label>
                </div>

                <div>
                  <span className="label-base">Mentioned Products</span>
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
                              onChange((prev) => ({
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
              </div>

              {/* Search Appearance (SEO) */}
              <div className="pt-5 border-t border-forge-border space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-forge-muted">
                  Search Preview
                </h3>

                {/* Live Google-style snippet */}
                <div className="rounded-xl border border-forge-border bg-forge-surface p-3.5 space-y-1">
                  <div className="text-[11px] text-forge-muted truncate">
                    fortexforge.com/insights/{form.slug || 'your-article'}
                  </div>
                  <div className="text-sm font-semibold text-forge-blue line-clamp-1">
                    {form.seoTitle || form.title || 'Article headline'}
                  </div>
                  <div className="text-xs text-forge-secondary line-clamp-2 leading-snug">
                    {form.seoDescription || form.excerpt || 'Your short summary appears here in search results.'}
                  </div>
                </div>

                <div>
                  <label htmlFor="ps-seo-title" className="label-base">
                    Search Title (optional)
                  </label>
                  <input
                    id="ps-seo-title"
                    type="text"
                    maxLength={120}
                    value={form.seoTitle}
                    onChange={(e) => onChange((prev) => ({ ...prev, seoTitle: e.target.value }))}
                    placeholder="Defaults to your headline"
                    className="input-base text-xs"
                  />
                </div>

                <div>
                  <label htmlFor="ps-seo-desc" className="label-base">
                    Search Description (optional)
                  </label>
                  <textarea
                    id="ps-seo-desc"
                    rows={2}
                    maxLength={320}
                    value={form.seoDescription}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, seoDescription: e.target.value }))
                    }
                    placeholder="Defaults to your summary"
                    className="input-base text-xs resize-y"
                  />
                </div>

                <div>
                  <label htmlFor="ps-rev" className="label-base">
                    Note about this edit (optional)
                  </label>
                  <input
                    id="ps-rev"
                    type="text"
                    value={form.revisionSummary}
                    onChange={(e) =>
                      onChange((prev) => ({ ...prev, revisionSummary: e.target.value }))
                    }
                    placeholder="e.g. Tightened opening paragraph"
                    className="input-base text-xs"
                  />
                </div>
              </div>

              {revisions.length > 0 && (
                <div className="pt-5 border-t border-forge-border space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-forge-muted">
                    Recent History
                  </h3>
                  <ul className="divide-y divide-forge-border text-xs">
                    {revisions.slice(0, 6).map((rev) => (
                      <li key={rev.id} className="py-2 first:pt-0">
                        <div className="font-medium text-forge-ink">{rev.summary}</div>
                        <div className="text-forge-muted mt-0.5 tabular-nums">
                          {rev.editorName} ·{' '}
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
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-forge-border bg-forge-surface shrink-0">
          <Button type="button" variant="primary" size="md" onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}

interface PrePublishSheetProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  saving: boolean
  form: StudioFormValues
  mode: 'publish' | 'submit'
}

/**
 * Calm one-step pre-publish review modal so writers feel confident before going live.
 */
export function PrePublishSheet({
  open,
  onClose,
  onConfirm,
  saving,
  form,
  mode,
}: PrePublishSheetProps) {
  useEffect(() => {
    if (!open) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onEsc)
    return () => document.removeEventListener('keydown', onEsc)
  }, [open, onClose])

  if (!open) return null

  const categoryName =
    INSIGHT_CATEGORIES.find((c) => c.slug === form.categorySlug)?.name ?? form.categorySlug
  const formatLabel =
    INSIGHT_FORMATS.find((f) => f.slug === form.format)?.label ?? form.format
  const readMins = computeReadingTimeMinutes(form.body)
  const hasValidCover = Boolean(form.coverImage && isValidSafeUrl(form.coverImage))

  const tips: string[] = []
  if (!hasValidCover) tips.push('No cover image added yet.')
  if (hasValidCover && !form.coverAlt.trim()) tips.push('Add a short cover image description in Settings.')
  if (!form.excerpt.trim()) tips.push('A short summary helps readers decide to click.')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'publish' ? 'Confirm publish' : 'Confirm submit for review'}
    >
      <button
        type="button"
        aria-label="Close review"
        onClick={onClose}
        className="fixed inset-0 bg-forge-ink/40 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-forge-canvas border border-forge-border shadow-2xl overflow-hidden">
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl text-forge-ink">
                {mode === 'publish' ? 'Ready to publish?' : 'Send for editorial review?'}
              </h2>
              <p className="text-xs text-forge-muted mt-0.5">
                {mode === 'publish'
                  ? 'This article will immediately be visible to readers.'
                  : 'An editor will review your draft before publishing it.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-forge-muted hover:text-forge-ink hover:bg-forge-surface"
            >
              <ForgeIcon name="cross" className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-xl border border-forge-border bg-forge-surface overflow-hidden">
            {hasValidCover && (
              <img
                src={form.coverImage}
                alt={form.coverAlt || form.title}
                className="w-full aspect-[16/9] object-cover bg-forge-container"
              />
            )}
            <div className="p-4 space-y-1.5">
              <div className="text-[11px] font-medium text-forge-blue">
                {formatLabel} · {categoryName} · {readMins} min read
              </div>
              <div className="font-display font-bold text-base text-forge-ink line-clamp-2">
                {form.title || 'Untitled article'}
              </div>
              {form.excerpt && (
                <p className="text-xs text-forge-secondary line-clamp-2">{form.excerpt}</p>
              )}
            </div>
          </div>

          {tips.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 space-y-1">
              <div className="font-semibold">Quick optional checks</div>
              <ul className="list-disc pl-4 space-y-0.5 text-amber-800">
                {tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <Button type="button" variant="ghost" size="md" onClick={onClose} className="sm:flex-1">
              Keep Editing
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              loading={saving}
              onClick={onConfirm}
              className="sm:flex-1"
            >
              {mode === 'publish' ? 'Publish Live' : 'Submit for Review'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
