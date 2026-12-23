import { FOUNDER } from '@/data/brand'
import type { Insight } from '@/types/content'

const PARTNERS_COVER = '/assets/insights/introducing-fortex-partners/cover.jpg'
const PARTNERS_OPPORTUNITY = '/assets/insights/introducing-fortex-partners/opportunity.jpg'
const PARTNERS_LOGO_BANNER = '/assets/insights/introducing-fortex-partners/fortex-partners-logo.jpg'
const PARTNERS_PROCESS = '/assets/insights/introducing-fortex-partners/referral-process.jpg'
const PARTNERS_COMMISSION = '/assets/insights/introducing-fortex-partners/commission-tiers.jpg'

/**
 * Unpublished editorial draft previews.
 * Strictly NEVER merged into `canonicalInsights`, homepage feeds, archive listings,
 * or category pages. Loaded ONLY on `/insights/:slug?preview=1` until approved.
 */
export const insightDraftPreviews: Record<string, Insight> = {
  'introducing-fortex-partners': {
    id: 'introducing-fortex-partners',
    slug: 'introducing-fortex-partners',
    title: 'What If Your Connections Could Earn You More? Introducing Fortex Partners.',
    excerpt:
      'Discover Fortex Partners, an independent sales partnership programme by Fortex Forge. Introduce businesses to digital solutions and earn commissions on eligible projects.',
    category: 'perspective',
    categorySlug: 'developments',
    categoryLabel: 'Company & Product Developments',
    format: 'company-news',
    authorId: 'ayobami-egbewole',
    author: {
      name: FOUNDER.name,
      role: 'Founder & Creative Director, Fortex Forge Ltd',
      avatarSrc: FOUNDER.portraitSrc,
    },
    publishedAt: '2026-12-23T09:00:00.000Z',
    updatedAt: '2026-12-23T09:00:00.000Z',
    readTime: '6 min read',
    readingTime: 6,
    coverImage: PARTNERS_COVER,
    coverAlt:
      'Two professionals having a thoughtful conversation across a sunlit wooden table in a modern studio',
    tags: [
      'Sales',
      'Business Referrals',
      'Partnerships',
      'Entrepreneurship',
      'Digital Solutions',
    ],
    productSlugs: ['fortex-partners', 'fortex-forge'],
    status: 'draft',
    isFeatured: false,
    isEditorsPick: false,
    seoTitle: 'Fortex Partners: Earn Through Business Referrals.',
    seoDescription:
      'Discover Fortex Partners, an independent sales partnership programme by Fortex Forge. Introduce businesses to digital solutions and earn commissions on eligible projects.',
    seo: {
      title: 'Fortex Partners: Earn Through Business Referrals.',
      description:
        'Discover Fortex Partners, an independent sales partnership programme by Fortex Forge. Introduce businesses to digital solutions and earn commissions on eligible projects.',
      ogImage: PARTNERS_COVER,
    },
    href: '/insights/introducing-fortex-partners',
    content: `
<p>You probably know someone who owns a business. Maybe a friend who runs a company, a business owner in your community, a founder building something interesting, or someone who has been talking about getting a website for their business.</p>

<p>Now, here&apos;s something worth thinking about.</p>

<p>What if you could connect some of these people with the solutions they need and earn a commission when those connections turn into paying projects?</p>

<p>You wouldn&apos;t have to build the website, design the brand, write the code or manage the project.</p>

<p>You&apos;d simply make the right introduction.</p>

<p>Interesting, right?</p>

<p>That&apos;s the idea behind <strong>Fortex Partners</strong>, an independent sales partnership programme by Fortex Forge.</p>

<h2>Sometimes, the opportunity is already in your network.</h2>

<p>Think about how businesses find the people they work with.</p>

<p>Sometimes, it&apos;s through an advertisement. Other times, it&apos;s through a recommendation from someone they trust.</p>

<p>A business owner might need a new website but have no idea who to contact. Another might be looking for someone to help with branding, software or digital solutions.</p>

<p>Meanwhile, someone within their network might already know where to find the right help.</p>

<p>These connections are valuable, but they don&apos;t always lead anywhere.</p>

<p>We believe there&apos;s an opportunity to change that.</p>

<figure>
  <img src="${PARTNERS_OPPORTUNITY}" alt="Minimalist visual showing a central connector linking businesses to digital solutions and modern offices" loading="lazy" />
  <figcaption>One trusted introduction can connect a business directly to the digital solutions it needs.</figcaption>
</figure>

<h2>Meet Fortex Partners.</h2>

<figure>
  <img src="${PARTNERS_LOGO_BANNER}" alt="Fortex Partners logo displayed on a deep navy to electric blue gradient" loading="lazy" />
  <figcaption>Fortex Partners — an independent sales partnership programme by Fortex Forge.</figcaption>
</figure>

<p>Fortex Partners gives people an opportunity to earn commissions by connecting potential clients with Fortex Forge.</p>

<p>Here&apos;s the simple idea:</p>

<p>You identify someone who needs a service we offer, introduce them to us, and we take things from there.</p>

<p>We handle the conversations, understand what the client needs, prepare the proposal, agree on pricing, close the project and deliver the work.</p>

<p>When an eligible referral becomes a paying project, you earn a commission.</p>

<p>You focus on finding opportunities and making connections. We focus on delivering the solutions.</p>

<h2>So, how does it actually work?</h2>

<p>We&apos;ve kept the process straightforward.</p>

<figure>
  <img src="${PARTNERS_PROCESS}" alt="Four-stage Fortex Partners referral process: 01 Spot, 02 Lock, 03 Introduce, 04 Earn" loading="lazy" />
  <figcaption>The referral workflow at a glance: spot an opportunity, lock the lead in the portal, make the introduction, and earn on eligible projects.</figcaption>
</figure>

<ol>
  <li><strong>Apply to become a partner.</strong><br />Visit the Fortex Partners Portal and submit an application. Once your application is reviewed and approved, you&apos;ll receive access to the programme.</li>
  <li><strong>Find opportunities.</strong><br />Look out for businesses, founders and organisations that could benefit from the services Fortex Forge offers.</li>
  <li><strong>Make an introduction.</strong><br />Connect the potential client with Fortex Forge through the programme&apos;s referral process.</li>
  <li><strong>We take it from there.</strong><br />Our team handles the client discussions, project requirements, pricing, closing and delivery.</li>
  <li><strong>Earn your commission.</strong><br />When your eligible referral becomes a paying project, you earn a commission according to the programme&apos;s terms.</li>
</ol>

<p>That&apos;s it. No need to handle the technical work or manage the project yourself.</p>

<div class="editorial-cta-card my-8 rounded-2xl border border-forge-border bg-forge-surface px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
  <p class="text-sm text-forge-secondary mb-0" style="margin-bottom:0;">
    Want to see the full process and client protection rules?
  </p>
  <a href="https://partners.fortexforge.com" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-forge-blue hover:text-forge-blue-hover whitespace-nowrap shrink-0">
    Visit Fortex Partners ↗
  </a>
</div>

<h2>What can you earn from?</h2>

<p>Fortex Partners offers commissions ranging from <strong>5% to 15%</strong> on eligible projects, depending on the applicable commission arrangement.</p>

<figure>
  <img src="${PARTNERS_COMMISSION}" alt="Commission tier graphic showing 5% for introductions, 10% for helping with calls, and 15% for helping close eligible projects" loading="lazy" />
  <figcaption>Commission tiers reflect your level of involvement on eligible projects, from introduction (5%) to calls and follow-ups (10%) to helping close (15%).</figcaption>
</figure>

<p>The opportunity isn&apos;t limited to one type of service either.</p>

<p>Fortex Forge works across different creative and technology services, including:</p>

<ul>
  <li>Brand strategy and identity design.</li>
  <li>Website design and development.</li>
  <li>Software and digital product development.</li>
  <li>AI solutions and business automation.</li>
  <li>Digital systems and technology consulting.</li>
  <li>Other services offered by Fortex Forge.</li>
</ul>

<p>This means you can identify different business needs and connect people with relevant solutions.</p>

<div class="editorial-media-grid my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
  <figure class="rounded-xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/insights/introducing-fortex-partners/service-strategy.webp" alt="Fortex Forge brand strategy and positioning service" loading="lazy" class="w-full aspect-[4/3] object-cover rounded-lg border border-forge-border" />
    <figcaption>Brand Strategy &amp; Positioning</figcaption>
  </figure>
  <figure class="rounded-xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/insights/introducing-fortex-partners/service-identity.jpg" alt="Fortex Forge brand identity design service" loading="lazy" class="w-full aspect-[4/3] object-cover rounded-lg border border-forge-border" />
    <figcaption>Brand Identity Design</figcaption>
  </figure>
  <figure class="rounded-xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/insights/introducing-fortex-partners/service-web.jpg" alt="Fortex Forge website design and development service" loading="lazy" class="w-full aspect-[4/3] object-cover rounded-lg border border-forge-border" />
    <figcaption>Website Design &amp; Development</figcaption>
  </figure>
  <figure class="rounded-xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/insights/introducing-fortex-partners/service-complete.jpg" alt="Fortex Forge complete brand and web system service" loading="lazy" class="w-full aspect-[4/3] object-cover rounded-lg border border-forge-border" />
    <figcaption>Complete Brand &amp; Digital Systems</figcaption>
  </figure>
</div>

<h2>Inside the Fortex Partners Portal.</h2>

<p>Here&apos;s a real look inside the Fortex Partners Portal at <a href="https://partners.fortexforge.com" target="_blank" rel="noopener noreferrer">partners.fortexforge.com</a>—where approved partners add leads with 30-day protection, track commissions, and manage payout details.</p>

<div class="editorial-media-grid my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
  <figure class="rounded-2xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/aistudio/Screenshot_20261223-113241_2_d09b19fb.jpg" alt="Fortex Partners Portal Home dashboard showing potential clients counter, paying clients, and quick Add Client action" loading="lazy" class="w-full h-auto rounded-xl border border-forge-border" />
    <figcaption>Portal Home — track potential clients, paying clients, and commissions at a glance</figcaption>
  </figure>
  <figure class="rounded-2xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/aistudio/Screenshot_20261223-113408_2_fdab302e.jpg" alt="Add a Potential Client screen inside the Fortex Partners Portal with automatic duplicate phone and website checking and 30-day protection" loading="lazy" class="w-full h-auto rounded-xl border border-forge-border" />
    <figcaption>Add Client — lock leads for 30 days with automatic duplicate checks</figcaption>
  </figure>
  <figure class="rounded-2xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/aistudio/Screenshot_20261223-113420_2_58aaffdb.jpg" alt="My Commissions screen inside the Fortex Partners Portal showing cleared payment tracking and 5 business day payout guidance" loading="lazy" class="w-full h-auto rounded-xl border border-forge-border" />
    <figcaption>My Commissions — clear status tracking as client payments arrive</figcaption>
  </figure>
  <figure class="rounded-2xl border border-forge-border bg-forge-surface p-2.5">
    <img src="/assets/aistudio/Screenshot_20261223-113303_2_e2db7ad4.jpg" alt="Account and Payouts settings screen inside the Fortex Partners Portal showing USD and local currency bank account options" loading="lazy" class="w-full h-auto rounded-xl border border-forge-border" />
    <figcaption>Account &amp; Payouts — manage USD or local currency (NGN) bank details</figcaption>
  </figure>
</div>

<h2>Do you need to be a tech expert?</h2>

<p>Not at all.</p>

<p>You don&apos;t need to know how to code, design websites or build software.</p>

<p>You also don&apos;t need to be a professional salesperson to get started.</p>

<p>What matters is your ability to recognise opportunities, communicate with people and make useful introductions.</p>

<p>You might be a freelancer, entrepreneur, consultant, business owner, community builder or simply someone with valuable professional connections.</p>

<p>If you know people who run businesses or work with people who need digital solutions, you may already have a good starting point.</p>

<h2>What makes this different?</h2>

<p>Fortex Partners is an independent partnership programme, not a salaried job.</p>

<p>There is no fixed salary or guaranteed income. Your earnings depend on the successful referrals you make and the applicable programme terms.</p>

<p>You&apos;re not joining a technical team or taking responsibility for delivering client projects.</p>

<p>You&apos;re creating opportunities through your relationships, while Fortex Forge handles the work.</p>

<p>It&apos;s a way to participate in business opportunities without having to become the service provider yourself.</p>

<h2>Ready to put your connections to work?</h2>

<p>Think about the people you know.</p>

<p>Think about the businesses around you.</p>

<p>Think about the conversations you&apos;ve had with people who need better websites, stronger brands, software or other digital solutions.</p>

<p>Somewhere in those connections, there could be an opportunity worth exploring.</p>

<p>And you don&apos;t have to figure everything out before getting started.</p>

<p>Explore the programme, understand how it works and see whether it&apos;s right for you.</p>

<div class="editorial-cta-card my-10 rounded-2xl border border-forge-blue/25 bg-forge-blue-soft/50 p-6 sm:p-8 text-center">
  <h3 class="font-display font-bold text-xl sm:text-2xl text-forge-ink" style="margin-top:0;margin-bottom:0.5rem;">
    Become a Fortex Partner
  </h3>
  <p class="text-sm sm:text-base text-forge-secondary max-w-md mx-auto" style="margin-bottom:1.25rem;">
    Explore the programme and submit your application. Applications are open through the official Fortex Partners Portal.
  </p>
  <a href="https://partners.fortexforge.com" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-full bg-forge-blue hover:bg-forge-blue-hover text-white font-semibold text-sm px-6 py-3 transition-colors">
    Explore the programme and apply ↗
  </a>
</div>

<hr />

<p><strong>FORTEX PARTNERS</strong><br />An independent sales partnership programme by Fortex Forge.<br /><em>Fortex Forge builds. Fortex Partners helps connect the opportunities.</em></p>
    `.trim(),
  },
}
