import { Link } from 'react-router-dom'
import { footerNav } from '@/data/navigation'
import { CONTACT_EMAIL } from '@/data/brand'

// ─── GlobalFooter ─────────────────────────────────────────────────────────────
// Quiet dark Forge Ink footer:
//   - 3 balanced columns: Platform, Company, Connect (with direct email)
//   - Bottom bar: Copyright ("© 2026 Fortex Forge Ltd") + legal links
// ─────────────────────────────────────────────────────────────────────────────

export default function GlobalFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      className="bg-forge-ink text-forge-canvas"
    >
      {/* ── Main Footer Body ──────────────────────────────────────────────── */}
      <div className="container-standard py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-12">

          {/* ── Col 1: Platform ───────────────────────────────────────────── */}
          <div>
            <h3 className="text-label-sm font-semibold text-white/40 uppercase tracking-widest mb-5">
              Platform
            </h3>
            <ul role="list" className="space-y-3.5">
              {footerNav.platform.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-body-sm text-white/70 hover:text-white transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 2: Company ────────────────────────────────────────────── */}
          <div>
            <h3 className="text-label-sm font-semibold text-white/40 uppercase tracking-widest mb-5">
              Company
            </h3>
            <ul role="list" className="space-y-3.5">
              {footerNav.company.map((item) => (
                <li key={`company-${item.label}`}>
                  <Link
                    to={item.href}
                    className="text-body-sm text-white/70 hover:text-white transition-colors duration-fast"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Connect ────────────────────────────────────────────── */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-label-sm font-semibold text-white/40 uppercase tracking-widest mb-5">
              Connect
            </h3>
            <ul role="list" className="space-y-3.5">
              {footerNav.connect.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-body-sm text-white/70 hover:text-white transition-colors duration-fast inline-flex items-center gap-1.5"
                    target={item.href !== '#' ? '_blank' : undefined}
                    rel={item.href !== '#' ? 'noopener noreferrer' : undefined}
                  >
                    {item.label}
                    {item.href !== '#' && (
                      <span aria-hidden="true" className="text-xs text-white/30">↗</span>
                    )}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-body-sm text-white/60 hover:text-white transition-colors duration-fast inline-block"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Footer Bar ────────────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="container-standard py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Copyright — CRIT: corrected from "Technologies Inc." to "Ltd", 2026 */}
          <p className="text-label-sm text-white/40">
            © {currentYear} Fortex Forge Ltd. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-label-sm text-white/40 hover:text-white/70 transition-colors duration-fast"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-label-sm text-white/40 hover:text-white/70 transition-colors duration-fast"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
