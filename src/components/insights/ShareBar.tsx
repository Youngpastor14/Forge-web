import { useState } from 'react'

interface ShareBarProps {
  title: string
  url: string
}

export default function ShareBar({ title, url }: ShareBarProps) {
  const [copied, setCopied] = useState(false)

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard fallback ignored if blocked by browser context
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[11px] font-mono uppercase tracking-wider text-forge-muted mr-1">
        Share
      </span>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-forge-border bg-forge-canvas text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors whitespace-nowrap min-h-[38px]"
      >
        {copied ? 'Link Copied' : 'Copy Link'}
      </button>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-3 py-2 rounded-lg border border-forge-border bg-forge-canvas text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors whitespace-nowrap min-h-[38px]"
      >
        LinkedIn
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-3 py-2 rounded-lg border border-forge-border bg-forge-canvas text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors whitespace-nowrap min-h-[38px]"
      >
        X
      </a>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-3 py-2 rounded-lg border border-forge-border bg-forge-canvas text-xs font-semibold text-forge-ink hover:border-forge-blue hover:text-forge-blue transition-colors whitespace-nowrap min-h-[38px]"
      >
        WhatsApp
      </a>
    </div>
  )
}
