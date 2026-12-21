import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { computeReadingTimeMinutes } from '@/lib/insightCms'

interface EditorialRichEditorProps {
  value: string
  onChange: (html: string) => void
  allowHtmlToggle?: boolean
  placeholder?: string
}

interface ToolbarButtonProps {
  active?: boolean
  disabled?: boolean
  label: string
  onClick: () => void
  children: ReactNode
}

function ToolbarButton({ active, disabled, label, onClick, children }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={[
        'inline-flex items-center justify-center min-w-[34px] h-[34px] px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
        active
          ? 'bg-forge-ink text-white'
          : 'text-forge-secondary hover:text-forge-ink hover:bg-forge-surface',
        disabled ? 'opacity-35 cursor-not-allowed' : '',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  if (trimmed.startsWith('/')) return trimmed
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`
  return null
}

/**
 * Clean, distraction-free WYSIWYG rich-text editor backed by Tiptap v3.
 * Saves clean semantic HTML compatible with Fortex Insight's existing `body` field.
 */
export default function EditorialRichEditor({
  value,
  onChange,
  allowHtmlToggle = false,
  placeholder = 'Start writing your story… Highlight any text to bold, italicize, or add a link.',
}: EditorialRichEditorProps) {
  const [showHtml, setShowHtml] = useState(false)
  const [linkOpen, setLinkOpen] = useState(false)
  const [linkInput, setLinkInput] = useState('')
  const [linkError, setLinkError] = useState<string | null>(null)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            rel: 'noopener noreferrer',
            target: '_blank',
          },
        },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || '<p></p>',
    editorProps: {
      attributes: {
        class: 'prose-forge focus:outline-none',
        spellcheck: 'true',
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange(current.getHTML())
    },
  })

  // Keep Tiptap synced when an external article is loaded or switched
  useEffect(() => {
    if (!editor || showHtml) return
    const currentHtml = editor.getHTML()
    const nextHtml = value || '<p></p>'
    if (nextHtml !== currentHtml) {
      editor.commands.setContent(nextHtml, { emitUpdate: false })
    }
  }, [editor, value, showHtml])

  const stats = useMemo(() => {
    const plain = (value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    const words = plain ? plain.split(' ').filter(Boolean).length : 0
    return {
      words,
      minutes: computeReadingTimeMinutes(value || ''),
    }
  }, [value])

  const openLinkBar = () => {
    if (!editor) return
    const existing = editor.getAttributes('link').href as string | undefined
    setLinkInput(existing || '')
    setLinkError(null)
    setLinkOpen((prev) => !prev)
  }

  const applyLink = () => {
    if (!editor) return
    if (!linkInput.trim()) {
      editor.chain().focus().unsetLink().run()
      setLinkOpen(false)
      setLinkError(null)
      return
    }
    const safeUrl = normalizeUrl(linkInput)
    if (!safeUrl) {
      setLinkError('Enter a valid web address (e.g. https://fortexforge.com).')
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: safeUrl }).run()
    setLinkOpen(false)
    setLinkError(null)
  }

  const switchMode = (htmlMode: boolean) => {
    if (!htmlMode && editor) {
      editor.commands.setContent(value || '<p></p>', { emitUpdate: false })
    }
    setShowHtml(htmlMode)
    setLinkOpen(false)
  }

  return (
    <div className="space-y-3">
      {/* Formatting Toolbar */}
      <div className="sticky top-0 z-20 -mx-1 px-2 py-1.5 rounded-xl border border-forge-border bg-forge-canvas/95 backdrop-blur-sm flex items-center justify-between gap-2 overflow-x-auto no-scrollbar shadow-subtle">
        {!showHtml && editor ? (
          <div className="flex items-center gap-0.5 shrink-0">
            <ToolbarButton
              label="Section Heading"
              active={editor.isActive('heading', { level: 2 })}
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            >
              H2
            </ToolbarButton>
            <ToolbarButton
              label="Subheading"
              active={editor.isActive('heading', { level: 3 })}
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            >
              H3
            </ToolbarButton>

            <span className="w-px h-5 bg-forge-border mx-1" aria-hidden="true" />

            <ToolbarButton
              label="Bold"
              active={editor.isActive('bold')}
              onClick={() => editor.chain().focus().toggleBold().run()}
            >
              <strong className="font-bold">B</strong>
            </ToolbarButton>
            <ToolbarButton
              label="Italic"
              active={editor.isActive('italic')}
              onClick={() => editor.chain().focus().toggleItalic().run()}
            >
              <em className="italic font-serif text-[13px]">I</em>
            </ToolbarButton>

            <span className="w-px h-5 bg-forge-border mx-1" aria-hidden="true" />

            <ToolbarButton
              label="Bullet List"
              active={editor.isActive('bulletList')}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4" aria-hidden="true">
                <circle cx="3" cy="4.5" r="0.9" fill="currentColor" stroke="none" />
                <circle cx="3" cy="8" r="0.9" fill="currentColor" stroke="none" />
                <circle cx="3" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
                <path d="M6 4.5h7M6 8h7M6 11.5h7" strokeLinecap="round" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              label="Numbered List"
              active={editor.isActive('orderedList')}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4" aria-hidden="true">
                <path d="M6 4.5h7M6 8h7M6 11.5h7" strokeLinecap="round" />
                <path d="M2.5 3.7l1-.7v3M2 8.2c0-.6.5-1 1-1s1 .4 1 .9c0 .7-2 1.2-2 1.9h2M2 12h1.2c.5 0 .8-.3.8-.7s-.3-.6-.7-.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              label="Quote"
              active={editor.isActive('blockquote')}
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                <path d="M3 6.5C3 4.6 4.3 3.2 6.2 2.7l.4 1.1C5.4 4.2 4.8 5 4.8 6h1.7v4.5H3V6.5zm6.3 0c0-1.9 1.3-3.3 3.2-3.8l.4 1.1c-1.2.4-1.8 1.2-1.8 2.2h1.7v4.5H9.3V6.5z" />
              </svg>
            </ToolbarButton>

            <span className="w-px h-5 bg-forge-border mx-1" aria-hidden="true" />

            <ToolbarButton
              label="Add or edit link"
              active={editor.isActive('link') || linkOpen}
              onClick={openLinkBar}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4" aria-hidden="true">
                <path d="M6.5 9.5l3-3M5.2 10.8a2.5 2.5 0 010-3.5l1.5-1.5a2.5 2.5 0 013.5 0M10.8 5.2a2.5 2.5 0 010 3.5L9.3 10.2a2.5 2.5 0 01-3.5 0" strokeLinecap="round" />
              </svg>
            </ToolbarButton>
            <ToolbarButton
              label="Insert divider line"
              onClick={() => editor.chain().focus().setHorizontalRule().run()}
            >
              <span className="font-mono text-sm leading-none">—</span>
            </ToolbarButton>

            <span className="w-px h-5 bg-forge-border mx-1 hidden sm:block" aria-hidden="true" />

            <div className="hidden sm:flex items-center gap-0.5">
              <ToolbarButton
                label="Undo"
                disabled={!editor.can().undo()}
                onClick={() => editor.chain().focus().undo().run()}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M4.5 6.5H10a3 3 0 110 6H8M4.5 6.5L7 4M4.5 6.5L7 9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </ToolbarButton>
              <ToolbarButton
                label="Redo"
                disabled={!editor.can().redo()}
                onClick={() => editor.chain().focus().redo().run()}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M11.5 6.5H6a3 3 0 100 6h2M11.5 6.5L9 4M11.5 6.5L9 9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </ToolbarButton>
            </div>
          </div>
        ) : (
          <span className="text-[11px] font-semibold text-forge-muted px-2 whitespace-nowrap">
            Advanced HTML view
          </span>
        )}

        <div className="flex items-center gap-2.5 shrink-0 pl-2">
          <span className="text-[11px] text-forge-muted tabular-nums whitespace-nowrap hidden md:inline">
            {stats.words} words · {stats.minutes} min read
          </span>
          {allowHtmlToggle && (
            <button
              type="button"
              onClick={() => switchMode(!showHtml)}
              className="text-[11px] font-semibold text-forge-muted hover:text-forge-blue px-2 py-1 rounded-md border border-forge-border bg-forge-surface whitespace-nowrap"
            >
              {showHtml ? 'Visual Editor' : 'HTML'}
            </button>
          )}
        </div>
      </div>

      {/* Inline Link Input Bar (No browser prompt dialogs) */}
      {linkOpen && !showHtml && (
        <div className="rounded-xl border border-forge-border bg-forge-surface p-3 flex flex-col sm:flex-row sm:items-center gap-2">
          <input
            type="text"
            autoFocus
            value={linkInput}
            onChange={(e) => {
              setLinkInput(e.target.value)
              if (linkError) setLinkError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                applyLink()
              } else if (e.key === 'Escape') {
                setLinkOpen(false)
              }
            }}
            placeholder="Paste link (e.g. https://fortexforge.com)"
            className="input-base text-xs py-2 flex-1"
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={applyLink}
              className="px-3 py-1.5 rounded-lg bg-forge-blue text-white text-xs font-semibold hover:bg-forge-blue-hover"
            >
              Apply Link
            </button>
            {editor?.isActive('link') && (
              <button
                type="button"
                onClick={() => {
                  editor.chain().focus().unsetLink().run()
                  setLinkOpen(false)
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Remove
              </button>
            )}
            <button
              type="button"
              onClick={() => setLinkOpen(false)}
              className="px-2 py-1.5 text-xs font-medium text-forge-muted hover:text-forge-ink"
            >
              Cancel
            </button>
          </div>
          {linkError && (
            <p className="text-[11px] text-red-600 w-full sm:basis-full">{linkError}</p>
          )}
        </div>
      )}

      {/* Writing Surface */}
      {showHtml ? (
        <textarea
          rows={16}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="<p>Write clean HTML...</p>"
          className="input-base font-mono text-xs leading-relaxed resize-y"
        />
      ) : (
        <div className="pt-2 pb-4 cursor-text">
          <EditorContent editor={editor} />
        </div>
      )}

      <div className="md:hidden text-[11px] text-forge-muted tabular-nums pt-1 border-t border-forge-border/60">
        {stats.words} words · {stats.minutes} min read
      </div>
    </div>
  )
}
