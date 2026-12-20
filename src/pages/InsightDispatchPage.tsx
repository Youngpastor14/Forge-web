import { useEffect, useState } from 'react'
import { canonicalInsights } from '@/data/insights'
import { loadPublishedArticles } from '@/lib/insightCms'
import type { Insight } from '@/types/content'
import InsightSeo from '@/components/insights/InsightSeo'
import InsightSubNav from '@/components/insights/InsightSubNav'
import DispatchSignupForm from '@/components/insights/DispatchSignupForm'
import ArticleCard from '@/components/insights/ArticleCard'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { ForgeIcon, type IconName } from '@/components/ui/Icons'

const PILLARS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'target',
    title: 'Sharp Ideas, Not Noise',
    body: 'Practical frameworks on positioning, pricing power, and founder decision-making grounded in real work.',
  },
  {
    icon: 'monitor',
    title: 'Technology & AI Systems',
    body: 'Clear breakdowns of modern web architecture, product design, and durable digital systems.',
  },
  {
    icon: 'rocket',
    title: 'First-Look Developments',
    body: 'Direct announcements on Fortex Partners, Wagora, Clavex, and new initiatives across Fortex Forge.',
  },
  {
    icon: 'clock',
    title: 'Considered Cadence',
    body: 'No weekly filler emails. We only send Forge Dispatch when an essay or update genuinely merits your attention.',
  },
]

export default function InsightDispatchPage() {
  const [recent, setRecent] = useState<Insight[]>(canonicalInsights.slice(0, 3))

  useEffect(() => {
    let active = true
    loadPublishedArticles()
      .then((list) => {
        if (active && list.length > 0) setRecent(list.slice(0, 3))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <InsightSeo
        title="Forge Dispatch — The Newsletter of Fortex Insight"
        description="Subscribe to Forge Dispatch for sharp essays, perspectives, and official Fortex Forge company and product developments."
        canonicalPath="/insights/dispatch"
      />

      <InsightSubNav />

      <section className="py-14 sm:py-20 bg-forge-ink text-white border-b border-white/10">
        <div className="container-standard">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow tone="light" className="mb-4">
                FORGE DISPATCH
              </SectionEyebrow>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-[-0.03em] leading-[1.08] mb-4 max-w-2xl">
                Direct thinking for founders{' '}
                <span className="text-forge-blue-soft">building what lasts.</span>
              </h1>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-8 max-w-xl">
                Every issue pairs our newest long-form insights and perspectives with official developments across Fortex Forge, Fortex Partners, Wagora, and Clavex.
              </p>

              <div className="max-w-lg">
                <DispatchSignupForm source="Dispatch Landing Page" tone="dark" idPrefix="page-dispatch" />
                <p className="text-xs text-white/55 mt-3">
                  Free forever. Zero spam. Unsubscribe anytime in one click.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] bg-forge-ink">
                <img
                  src="/assets/insights/05-newsletter-banner.webp"
                  alt="Engraved stone composition representing Forge Dispatch"
                  className="w-full h-full object-cover object-[22%_center]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-forge-canvas border-b border-forge-border">
        <div className="container-standard">
          <SectionEyebrow tone="blue" className="mb-3">
            WHAT YOU RECEIVE
          </SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] mb-10">
            Written to be read once and kept.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-forge-border rounded-2xl bg-forge-surface divide-y sm:divide-y-0 sm:divide-x divide-forge-border overflow-hidden">
            {PILLARS.map((item) => (
              <div key={item.title} className="p-6 sm:p-7">
                <div className="w-9 h-9 rounded-lg bg-forge-canvas border border-forge-border text-forge-blue flex items-center justify-center mb-4">
                  <ForgeIcon name={item.icon} className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-forge-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-forge-secondary leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-forge-surface border-b border-forge-border">
        <div className="container-standard">
          <SectionEyebrow tone="blue" className="mb-3">
            RECENT DISPATCHES
          </SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] mb-8">
            Sample what lands in your inbox.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {recent.map((article, idx) => (
              <ArticleCard key={article.id} article={article} index={idx} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
