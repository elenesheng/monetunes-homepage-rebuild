export interface LinkEntry {
  label: string
  href: string
  newTab?: boolean
}

export interface MenuEntry {
  label: string
  items: LinkEntry[]
}

export type NavEntry = ({ kind: 'link' } & LinkEntry) | ({ kind: 'menu' } & MenuEntry)

export const LIVE_SITE_URL = 'https://www.monetunes.com'
const live = (path: string) => `${LIVE_SITE_URL}${path}`

export const mainNav: NavEntry[] = [
  { kind: 'link', label: 'Pricing', href: '/pricing' },
  { kind: 'link', label: 'Partners', href: live('/partners') },
  { kind: 'link', label: 'How it works', href: live('/how-it-works') },
  {
    kind: 'menu',
    label: 'Use Cases',
    items: [
      { label: 'For Booking Agencies', href: live('/for/booking-agencies') },
      { label: 'For Management Agencies', href: live('/for/management-agencies') },
      { label: 'For Songwriters', href: live('/for/songwriters') },
      { label: 'For Record Labels', href: live('/for/record-labels') },
      { label: 'For Producers', href: live('/for/producers') },
      { label: 'For Artists', href: live('/for/artists') },
    ],
  },
  { kind: 'link', label: 'Blog', href: live('/blog') },
]

export const highlightLink: LinkEntry = {
  label: 'Free Royalty Calculator',
  href: live('/free-royalty-calculator'),
}

export const bookDemoLink: LinkEntry = {
  label: 'Book a demo',
  href: 'https://cal.com/team/monetunes',
  newTab: true,
}

export const accountLinks: { signIn: LinkEntry; signUp: LinkEntry } = {
  signIn: { label: 'Sign in', href: 'https://app.monetunes.com/login' },
  signUp: { label: 'Sign up', href: 'https://app.monetunes.com/signup' },
}
