import { LIVE_SITE_URL, type LinkEntry } from './navigation'

export type SocialIcon = 'discord' | 'instagram' | 'linkedin' | 'x'

export interface FooterColumn {
  heading: string
  links: LinkEntry[]
}

export interface FooterContent {
  tagline: string
  social: (LinkEntry & { icon: SocialIcon })[]
  columns: FooterColumn[]
  copyright: string
  legal: LinkEntry[]
}

const live = (path: string) => `${LIVE_SITE_URL}${path}`
const discord = 'https://discord.gg/7bVDbByd7M'

export const footer: FooterContent = {
  tagline: 'The modern alternative to publishing deals.',
  social: [
    { label: 'Discord', href: discord, icon: 'discord', newTab: true },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/getmonetunes',
      icon: 'instagram',
      newTab: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/company/monetunes',
      icon: 'linkedin',
      newTab: true,
    },
    { label: 'X', href: 'https://x.com/getmonetunes', icon: 'x', newTab: true },
  ],
  columns: [
    {
      heading: 'Company',
      links: [
        { label: 'Team', href: live('/team') },
        { label: 'Catalog', href: live('/catalog') },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      heading: 'Product',
      links: [
        { label: 'Partners', href: live('/partners') },
        { label: 'Partner with us', href: live('/partner-with-us') },
        { label: 'Blog', href: live('/blog') },
        { label: 'Case Studies', href: live('/case-studies') },
      ],
    },
    {
      heading: 'Compare',
      links: [
        { label: 'vs Songtrust', href: live('/compare/songtrust') },
        { label: 'vs Sentric', href: live('/compare/sentric') },
        { label: 'vs CD Baby (CDB Boost)', href: live('/compare/cdb-boost') },
        { label: 'vs Kobalt', href: live('/compare/kobalt') },
        { label: 'See all comparisons', href: live('/compare') },
      ],
    },
    {
      heading: 'Contact',
      links: [
        { label: 'support@monetunes.com', href: 'mailto:support@monetunes.com' },
        { label: 'Join on Discord', href: discord, newTab: true },
      ],
    },
  ],
  copyright: '© {year} Monetunes. All rights reserved',
  legal: [
    { label: 'Cookies Policy', href: live('/cookies-policy') },
    { label: 'Privacy Policy', href: live('/privacy-policy') },
    { label: 'Terms of use', href: live('/terms-of-use') },
  ],
}

export const socialProfileUrls = footer.social.map(({ href }) => href)
