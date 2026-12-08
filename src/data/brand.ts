// ─── Canonical Brand Truth ────────────────────────────────────────────────────
// Single source of truth for founder identity, portrait, contact email,
// delivery timeline, client roster, proof metrics, and verified Google reviews.

export const FOUNDER = {
  name: 'Ayobami Egbewole',
  role: 'Founder & Creative Director',
  studio: 'Fortex Forge',
  portraitSrc: '/assets/aistudio/1aaa_2_3a7fadc3.jpg',
  portraitAlt: 'Portrait of Ayobami Egbewole, Founder & Creative Director of Fortex Forge',
} as const

export const CONTACT_EMAIL = 'hello@fortexforge.com'

export const DELIVERY_TIMELINE = '6–8 Weeks'

export const CLIENT_ROSTER = [
  'Haven',
  'Klinara',
  "Chike's Kitchen",
  'Kestrel Atelier',
  'StoneX',
  'Cadence',
  'Avenlum',
  'Guided Cosmos',
  'Eniluxe Care',
  'Tiziano',
  'Merci Solar',
  'Wagora',
] as const

export const PROOF_METRICS = [
  {
    value: '20+',
    label: 'BRANDS SUPPORTED',
    shortLabel: 'Brands supported',
    body: 'Across multiple industries and markets.',
  },
  {
    value: '3x',
    label: 'STRONGER MARKET POSITIONING',
    shortLabel: 'Stronger market positioning',
    body: 'Average improvement within 6 months.',
  },
  {
    value: '90%',
    label: 'CLIENTS CONTINUE WORKING WITH US',
    shortLabel: 'Clients continue working with us',
    body: 'Because the results speak for themselves.',
  },
] as const

export interface GoogleReview {
  id: string
  author: string
  role: string
  service: string
  rating: number
  source: string
  quote: string
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'adefuye-eniola',
    author: 'Adefuye Eniola',
    role: 'Founder & CEO, Eniluxe Care',
    service: 'Business & Brand Design',
    rating: 5,
    source: 'Google Review',
    quote:
      "Working with Fortex Forge on my business design was a great experience! ❤️\n\nThey did an amazing job bringing my vision to life, and I genuinely love how the design turned out. The creativity, attention to detail, and effort put into the work really stood out to me.\n\nIf you're looking for a design agency that can help bring your ideas to life, I highly recommend Fortex Forge. They did a great job with mine, and I'm grateful for their work.",
  },
  {
    id: 'oladoyin-hammed',
    author: 'Oladoyin Hammed',
    role: 'Founder, Upbest Electrical',
    service: 'Business Registration & Design',
    rating: 5,
    source: 'Google Review',
    quote:
      'Fortex Forge did a great job helping us with our business registration and design. They were helpful throughout the process, and we were very happy with the results. I appreciate their service and would gladly recommend them to others.',
  },
  {
    id: 'sobola-adebayo',
    author: 'Sobola Adebayo',
    role: 'Founder, Bayo Electrical',
    service: 'Business Registration',
    rating: 5,
    source: 'Google Review',
    quote:
      "I had a good experience working with Fortex Forge on my business registration. They made the process easier for me and provided the assistance I needed to get things done. I appreciate their support and the way they handled the process. I'm happy with their service and would recommend Fortex Forge to anyone who needs help registering their business.",
  },
  {
    id: 'sanusi-taofeek',
    author: 'Sanusi Taofeek',
    role: 'Founder',
    service: 'Brand Design',
    rating: 5,
    source: 'Google Review',
    quote:
      'Working with Fortex Forge on my brand design was a great experience. I was pleased with the quality of the work and how everything turned out. They did a good job bringing the design together, and I was happy with the final result. I appreciate the effort they put into the project and would recommend Fortex Forge to anyone looking for professional brand design services.',
  },
]
