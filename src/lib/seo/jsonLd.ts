import { postPath, type Post } from '@/content/posts'
import { absoluteUrl, SITE_NAME, SITE_URL } from './site'

export type JsonLd = Record<string, unknown> & { '@type': string }

const LOGO_PATH = '/icon-512.png'

export function organization(sameAs: string[]): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    logo: absoluteUrl(LOGO_PATH),
    sameAs,
  }
}

export function website(description: string): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absoluteUrl('/'),
    description,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function breadcrumbs(trail: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  }
}

export function article(post: Post, publisher: JsonLd): JsonLd {
  return {
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: [absoluteUrl(post.ogImage)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: post.author.name, url: absoluteUrl('/') },
    publisher,
    mainEntityOfPage: absoluteUrl(postPath(post)),
  }
}

export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')
}
