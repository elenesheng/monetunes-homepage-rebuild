export type ContrastUse = 'text' | 'large-text' | 'ui'

export const minimumRatio: Record<ContrastUse, number> = { text: 4.5, 'large-text': 3, ui: 3 }

export const colorTokens = [
  'bg-canvas',
  'surface-1',
  'surface-2',
  'surface-3',
  'fg-primary',
  'fg-secondary',
  'fg-muted',
  'border-strong',
  'accent-brand',
  'accent-brand-press',
  'accent-brand-text',
  'accent-brand-fg',
  'focus-ring',
] as const

export type ColorToken = (typeof colorTokens)[number]

export interface ContrastPair {
  fg: ColorToken
  bg: ColorToken
  use: ContrastUse
  where: string
}

export const contrastPairs: ContrastPair[] = [
  { fg: 'fg-primary', bg: 'bg-canvas', use: 'text', where: 'Headings, body, footer links' },
  { fg: 'fg-secondary', bg: 'bg-canvas', use: 'text', where: 'Nav links, subtitle' },
  { fg: 'fg-muted', bg: 'bg-canvas', use: 'text', where: 'Sign in, footer headings, legal' },
  { fg: 'fg-secondary', bg: 'surface-2', use: 'text', where: 'Use Cases menu items' },
  { fg: 'fg-secondary', bg: 'surface-1', use: 'text', where: 'Input placeholder' },
  { fg: 'accent-brand-text', bg: 'bg-canvas', use: 'text', where: 'Small red text (link button)' },
  {
    fg: 'accent-brand',
    bg: 'bg-canvas',
    use: 'text',
    where: 'Free Royalty Calculator, kept identical to live: fails AA',
  },
  { fg: 'accent-brand-fg', bg: 'accent-brand', use: 'text', where: 'Primary button' },
  {
    fg: 'accent-brand-fg',
    bg: 'accent-brand-press',
    use: 'text',
    where: 'Primary button, pressed',
  },
  { fg: 'accent-brand', bg: 'bg-canvas', use: 'large-text', where: '“owed” in the H1' },
  { fg: 'border-strong', bg: 'surface-1', use: 'ui', where: 'Input border' },
  { fg: 'focus-ring', bg: 'bg-canvas', use: 'ui', where: 'Focus outline' },
  { fg: 'fg-muted', bg: 'surface-2', use: 'text', where: 'Not allowed: fails AA' },
]

export const motionTokens = [
  { name: '--duration-instant', value: '120ms', use: 'Press feedback' },
  { name: '--duration-fast', value: '150ms', use: 'Color and hover transitions' },
  { name: '--duration-base', value: '200ms', use: 'Chevron rotation' },
  { name: '--duration-slow', value: '300ms', use: 'Header background on scroll' },
  { name: '--duration-entrance', value: '500ms', use: 'Menu icon morph, page entrance' },
  { name: '--easing-standard', value: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'Every transition' },
  { name: '--easing-out', value: 'cubic-bezier(0.2, 0.8, 0.2, 1)', use: 'Entrances' },
] as const
