import { useEffect } from 'react'

export interface InsightSeoProps {
  title: string
  description: string
  canonicalPath?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown> | null
}

const DEFAULT_ORIGIN = 'https://www.fortexforge.com'
const DEFAULT_OG_IMAGE = 'https://fortexforge.com/assets/brand/og-image.webp'

function setMetaTag(attrName: 'name' | 'property', key: string, content: string): HTMLMetaElement {
  let tag = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
  return tag
}

function setCanonical(url: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : DEFAULT_ORIGIN
  return `${origin}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`
}

/**
 * Dynamically synchronizes page title, meta description, Open Graph, Twitter cards,
 * canonical URL, robots directives (including noindex for /insights/admin & drafts),
 * and Schema.org Article JSON-LD on SPA route transitions.
 */
export default function InsightSeo({
  title,
  description,
  canonicalPath,
  ogImage,
  ogType = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  jsonLd = null,
}: InsightSeoProps) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = title

    const canonicalUrl = resolveAbsoluteUrl(
      canonicalPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/insights')
    )
    const resolvedOgImage = ogImage ? resolveAbsoluteUrl(ogImage) : DEFAULT_OG_IMAGE

    setMetaTag('name', 'description', description)
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setCanonical(canonicalUrl)

    setMetaTag('property', 'og:type', ogType)
    setMetaTag('property', 'og:site_name', 'Fortex Insight')
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:image', resolvedOgImage)
    if (ogType === 'article' && publishedTime) {
      setMetaTag('property', 'article:published_time', publishedTime)
    }
    if (ogType === 'article' && modifiedTime) {
      setMetaTag('property', 'article:modified_time', modifiedTime)
    }

    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)
    setMetaTag('name', 'twitter:image', resolvedOgImage)

    const scriptId = 'fortex-insight-jsonld'
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script')
        scriptEl.id = scriptId
        scriptEl.type = 'application/ld+json'
        document.head.appendChild(scriptEl)
      }
      scriptEl.textContent = JSON.stringify(jsonLd)
    } else if (scriptEl) {
      scriptEl.remove()
    }

    return () => {
      document.title = prevTitle
      const activeScript = document.getElementById(scriptId)
      if (activeScript) activeScript.remove()
      // Restore indexable default when leaving admin/draft routes
      if (noindex) {
        setMetaTag('name', 'robots', 'index, follow')
      }
    }
  }, [title, description, canonicalPath, ogImage, ogType, publishedTime, modifiedTime, noindex, jsonLd])

  return null
}
