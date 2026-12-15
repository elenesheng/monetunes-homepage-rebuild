import { describe, expect, it } from 'vitest'
import { posts } from '@/content/posts'
import { article, breadcrumbs, organization, serializeJsonLd } from './jsonLd'

describe('JSON-LD', () => {
  it('cannot close its own script tag', () => {
    const json = serializeJsonLd({ '@type': 'Thing', name: '</script><script>alert(1)</script>' })
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Thing',
      name: '</script><script>alert(1)</script>',
    })
  })

  it('gives an article a complete publisher, not a reference to another page', () => {
    const [post] = posts
    if (!post) throw new Error('No posts to test')
    const data = article(post, organization(['https://example.com/profile']))

    expect(data.publisher).toMatchObject({ '@type': 'Organization', name: 'Monetunes' })
    expect(data.publisher).toHaveProperty('logo', `${__SITE_URL__}/icon-512.png`)
    expect(data.mainEntityOfPage).toBe(`${__SITE_URL__}/blog/${post.slug}`)
    expect(data.image).toEqual([`${__SITE_URL__}${post.ogImage}`])
  })

  it('numbers breadcrumbs from 1 with absolute URLs', () => {
    const data = breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ])
    expect(data.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${__SITE_URL__}/` },
      { '@type': 'ListItem', position: 2, name: 'Pricing', item: `${__SITE_URL__}/pricing` },
    ])
  })
})
