export interface PageContent {
  path: string
  title: string
  description: string
  heading: string
  intro: string
}

export const homePage: PageContent = {
  path: '/',
  title: "Monetunes | Collect Every Royalty You're Owed",
  description:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership. No subscription, no upfront fee.',
  heading: 'Find royalties you’re owed.',
  intro:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
}

export const pricingPage: PageContent = {
  path: '/pricing',
  title: 'Pricing: Commission-Based Royalty Recovery | Monetunes',
  description:
    'No subscription and no upfront fee. Monetunes earns a commission only on the royalties it recovers for you, and you keep 100% ownership of your rights.',
  heading: 'Pricing',
  intro: 'No subscription. No upfront fee. We only earn when you get paid.',
}

export const notFoundPage: PageContent = {
  path: '/404',
  title: 'Page not found | Monetunes',
  description: 'The page you are looking for does not exist or has moved.',
  heading: 'Page not found',
  intro: 'The page you are looking for does not exist or has moved.',
}

export const designSystemPage: PageContent = {
  path: '/design-system',
  title: 'Design system | Monetunes',
  description: 'Internal reference for tokens and UI primitives.',
  heading: 'Design system',
  intro: 'Tokens and UI primitives.',
}
