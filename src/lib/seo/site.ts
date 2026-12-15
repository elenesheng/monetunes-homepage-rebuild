export const SITE_URL = __SITE_URL__
export const SITE_NAME = 'Monetunes'

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).href
}
export const DEFAULT_OG_IMAGE = '/og/home.png'
