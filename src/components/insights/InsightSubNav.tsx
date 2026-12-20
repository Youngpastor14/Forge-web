import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { INSIGHT_CATEGORIES } from '@/data/insightTaxonomy'

// ─── InsightSubNav ────────────────────────────────────────────────────────────
// Dedicated publication sub-navigation rendered beneath the global Fortex Forge header.
// Sticky at top-0 across mobile, tablet, and desktop so the publication nav stays
// accessible while reading after GlobalHeader scrolls naturally away.
// ──────────────────────────────────────────────────────────────────────────────

export default function InsightSubNav() {
  const [catOpen, setCatOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const isCategoryRoute = location.pathname.startsWith('/insights/category/')

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 56)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setCatOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!catOpen) return
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCatOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [catOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors duration-fast',
      isActive
        ? 'text-forge-ink font-semibold border-b-2 border-forge-blue'
        : 'text-forge-muted hover:text-forge-ink border-b-2 border-transparent',
    ].join(' ')

  return (
    <div
      className={[
        'sticky top-0 z-40 border-b border-forge-border transition-[background-color,box-shadow] duration-standard',
        stuck
          ? 'bg-forge-canvas/95 backdrop-blur-md shadow-nav'
          : 'bg-forge-canvas',
      ].join(' ')}
      role="navigation"
      aria-label="Fortex Insight navigation"
    >
      <div className="container-standard">
        {/* Desktop (sm+) single-row bar — unchanged; Mobile (<sm) compact top identity + CTA row */}
        <div className="flex items-center justify-between gap-3 sm:gap-4 h-[40px] sm:h-[52px]">
          {/* Left: Publication Wordmark & Desktop Primary Links */}
          <div className="flex items-center gap-5 sm:gap-7 min-w-0">
            <Link
              to="/insights"
              className="font-display font-bold text-[12px] sm:text-[13px] tracking-[0.05em] text-forge-ink uppercase whitespace-nowrap shrink-0 hover:text-forge-blue transition-colors"
            >
              Fortex Insight
            </Link>

            <span className="hidden sm:block w-px h-4 bg-forge-border shrink-0" aria-hidden="true" />

            <div className="hidden sm:flex items-center gap-6">
              <NavLink to="/insights" end className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/insights/articles" className={navLinkClass}>
                Articles
              </NavLink>

              {/* Desktop Categories dropdown */}
              <div ref={dropdownRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setCatOpen((prev) => !prev)}
                  aria-expanded={catOpen}
                  aria-haspopup="menu"
                  className={[
                    'inline-flex items-center gap-1 text-[13px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors duration-fast border-b-2',
                    isCategoryRoute || catOpen
                      ? 'text-forge-ink font-semibold border-forge-blue'
                      : 'text-forge-muted hover:text-forge-ink border-transparent',
                  ].join(' ')}
                >
                  <span>Categories</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {catOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-[calc(100%+6px)] w-80 rounded-xl border border-forge-border bg-forge-canvas shadow-elevated p-2 z-50"
                  >
                    {INSIGHT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/insights/category/${cat.slug}`}
                        role="menuitem"
                        onClick={() => setCatOpen(false)}
                        className="block rounded-lg px-3.5 py-2.5 hover:bg-forge-surface transition-colors"
                      >
                        <div className="text-sm font-semibold text-forge-ink">{cat.name}</div>
                        <div className="text-xs text-forge-muted line-clamp-1 mt-0.5">
                          {cat.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/insights/authors" className={navLinkClass}>
                Authors
              </NavLink>

              <Link
                to="/insights#about-insight"
                className="text-[13px] font-medium whitespace-nowrap shrink-0 py-2 text-forge-muted hover:text-forge-ink border-b-2 border-transparent transition-colors duration-fast"
              >
                About Insight
              </Link>
            </div>
          </div>

          {/* Right: Compact Forge Dispatch CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/insights/dispatch"
              className="inline-flex items-center gap-1 rounded-pill bg-forge-blue hover:bg-forge-blue-hover text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-4 py-1 sm:py-2 whitespace-nowrap shrink-0 transition-colors shadow-subtle"
            >
              <span>Forge Dispatch</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Mobile (<sm) slim horizontal navigation strip so all links are accessible */}
        <div className="sm:hidden flex items-center gap-5 overflow-x-auto no-scrollbar border-t border-forge-border/70 h-[34px]">
          <NavLink to="/insights" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/insights/articles" className={navLinkClass}>
            Articles
          </NavLink>
          <button
            type="button"
            onClick={() => setCatOpen((prev) => !prev)}
            aria-expanded={catOpen}
            className={[
              'inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 py-2 transition-colors duration-fast border-b-2',
              isCategoryRoute || catOpen
                ? 'text-forge-ink font-semibold border-forge-blue'
                : 'text-forge-muted hover:text-forge-ink border-transparent',
            ].join(' ')}
          >
            <span>Categories</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className={`w-3 h-3 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            >
              <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <NavLink to="/insights/authors" className={navLinkClass}>
            Authors
          </NavLink>
          <Link
            to="/insights#about-insight"
            className="text-xs font-medium whitespace-nowrap shrink-0 py-2 text-forge-muted hover:text-forge-ink border-b-2 border-transparent transition-colors duration-fast"
          >
            About
          </Link>
        </div>

        {/* Mobile category drawer strip (renders inline so it never clips inside horizontal scroll) */}
        {catOpen && (
          <div className="sm:hidden pb-2.5 pt-1 border-t border-forge-border grid grid-cols-1 gap-0.5 max-h-[55vh] overflow-y-auto">
            {INSIGHT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/insights/category/${cat.slug}`}
                onClick={() => setCatOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-forge-ink hover:bg-forge-surface transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
