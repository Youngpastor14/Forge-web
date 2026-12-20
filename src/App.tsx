import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageShell from '@/components/layout/PageShell'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import { ButtonLink } from '@/components/ui/Button'
import { InsightAuthProvider } from '@/lib/insightAuth'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ServicesPage from '@/pages/ServicesPage'
import ServiceDetailPage from '@/pages/ServiceDetailPage'
import WorkPage from '@/pages/WorkPage'
import WorkDetailPage from '@/pages/WorkDetailPage'
import InsightsPage from '@/pages/InsightsPage'
import InsightsArchivePage from '@/pages/InsightsArchivePage'
import InsightAuthorsPage from '@/pages/InsightAuthorsPage'
import InsightDispatchPage from '@/pages/InsightDispatchPage'
import InsightCategoryPage from '@/pages/InsightCategoryPage'
import InsightAdminPage from '@/pages/InsightAdminPage'
import InsightDetailPage from '@/pages/InsightDetailPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'

// ─── App ─────────────────────────────────────────────────────────────────────
// Root router and route table.
// Static /insights/* routes are declared before /insights/:slug so React Router
// always resolves archive, authors, dispatch, category, and admin cleanly.
// ─────────────────────────────────────────────────────────────────────────────

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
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
    <InsightAuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <PageShell>
          <ErrorBoundary>
            <Routes>
              <Route path="/"                          element={<HomePage />}             />
              <Route path="/about"                     element={<AboutPage />}            />
              <Route path="/services"                  element={<ServicesPage />}         />
              <Route path="/services/:slug"            element={<ServiceDetailPage />}    />
              <Route path="/work"                      element={<WorkPage />}             />
              <Route path="/work/:slug"                element={<WorkDetailPage />}       />

              {/* Fortex Insight Publication Routes */}
              <Route path="/insights"                  element={<InsightsPage />}         />
              <Route path="/insights/articles"         element={<InsightsArchivePage />}  />
              <Route path="/insights/authors"          element={<InsightAuthorsPage />}   />
              <Route path="/insights/dispatch"         element={<InsightDispatchPage />}  />
              <Route path="/insights/category/:slug"   element={<InsightCategoryPage />}  />
              <Route path="/insights/admin"            element={<InsightAdminPage />}     />
              <Route path="/insights/:slug"            element={<InsightDetailPage />}    />

              <Route path="/contact"                   element={<ContactPage />}          />
              <Route path="/privacy"                   element={<PrivacyPage />}          />
              <Route path="/terms"                     element={<TermsPage />}            />
              <Route path="*"                          element={<NotFound />}             />
            </Routes>
          </ErrorBoundary>
        </PageShell>
      </BrowserRouter>
    </InsightAuthProvider>
  )
}
