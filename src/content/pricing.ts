import { accountLinks, type LinkEntry } from './navigation'

export interface PricingContent {
  plan: string
  summary: string
  points: string[]
  cta: LinkEntry
  reading: { heading: string }
}

export const pricing: PricingContent = {
  plan: 'Commission only',
  summary: 'You pay nothing until we recover royalties for you.',
  points: [
    'No subscription',
    'No upfront fee',
    'Keep 100% ownership of your rights',
    'Statements for every payment we collect',
  ],
  cta: { label: 'Get started free', href: accountLinks.signUp.href },
  reading: { heading: 'Further reading' },
}
