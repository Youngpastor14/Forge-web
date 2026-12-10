import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageShell from '@/components/layout/PageShell'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import { ButtonLink } from '@/components/ui/Button'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ServicesPage from '@/pages/ServicesPage'
import ServiceDetailPage from '@/pages/ServiceDetailPage'
import WorkPage from '@/pages/WorkPage'
import WorkDetailPage from '@/pages/WorkDetailPage'
import InsightsPage from '@/pages/InsightsPage'
import InsightDetailPage from '@/pages/InsightDetailPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'

// ─── App ─────────────────────────────────────────────────────────────────────
// Root router and route table.
// All pages wrapped in PageShell (skip link + GlobalHeader + GlobalFooter).
// ─────────────────────────────────────────────────────────────────────────────

// Scrolls to top of page on every route change so navigation always starts
// at the first section of the new page, not wherever the user was before.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <SectionEyebrow center>404</SectionEyebrow>
      <h1 className="font-display font-bold text-forge-ink text-h2 mb-4">
        Page not found
      </h1>
      <p className="text-body-lg text-forge-secondary mb-8 max-w-md">
        This page doesn't exist. Perhaps it was moved, or you followed a broken link.
      </p>
      <ButtonLink to="/" variant="primary">
        Back to Home <span aria-hidden="true">↗</span>
      </ButtonLink>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageShell>
        <ErrorBoundary>
          <Routes>
            <Route path="/"                element={<HomePage />}          />
            <Route path="/about"           element={<AboutPage />}         />
            <Route path="/services"        element={<ServicesPage />}      />
            <Route path="/services/:slug"  element={<ServiceDetailPage />} />
            <Route path="/work"            element={<WorkPage />}          />
            <Route path="/work/:slug"      element={<WorkDetailPage />}    />
            <Route path="/insights"        element={<InsightsPage />}      />
            <Route path="/insights/:slug"  element={<InsightDetailPage />} />
            <Route path="/contact"         element={<ContactPage />}       />
            <Route path="/privacy"         element={<PrivacyPage />}       />
            <Route path="/terms"           element={<TermsPage />}         />
            <Route path="*"                element={<NotFound />}          />
          </Routes>
        </ErrorBoundary>
      </PageShell>
    </BrowserRouter>
  )
}
