export const SITE_URL = __SITE_URL__
export const SITE_NAME = 'Monetunes'

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).href
}
