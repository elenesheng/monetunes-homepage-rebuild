// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { render, routes } from '@/entry-server'

const prerendered = routes
  .filter((route) => route.render === 'prerender')
  .flatMap((route) => route.urls.map((url) => url.path))

function titleOf(head: string): string | undefined {
  return /<title[^>]*>([^<]*)<\/title>/.exec(head)?.[1]
}

describe('server render', () => {
  it.each(prerendered)('%s renders its content and its own head', (path) => {
    const { html, head } = render(path)
    expect(html).toContain('<h1')
    expect(titleOf(head)).toBeTruthy()
    expect(head).toContain(`rel="canonical" href="${new URL(path, `${__SITE_URL__}/`).href}"`)
  })

  it.each([
    ['/', 'website', ['Organization', 'WebSite']],
    ['/pricing', 'website', ['BreadcrumbList']],
    ['/blog/why-royalties-go-unclaimed', 'article', ['Article', 'BreadcrumbList']],
  ])('%s has its own Open Graph, Twitter and JSON-LD tags', (path, type, schemaTypes) => {
    const { head } = render(path)
    const url = new URL(path, `${__SITE_URL__}/`).href
    const title = titleOf(head) ?? ''
    expect(head).toContain(`property="og:url" content="${url}"`)
    expect(head).toContain(`property="og:type" content="${type}"`)
    expect(head).toContain(`property="og:title" content="${title}"`)
    expect(head).toContain(`name="twitter:card" content="summary_large_image"`)
    expect(head).toMatch(
      new RegExp(`property="og:image" content="${__SITE_URL__}/og/[a-z-]+\\.png"`),
    )

    const blocks = [
      ...head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/g),
    ]
    const types = blocks.map(
      ([, json]) => (JSON.parse(json ?? '{}') as { '@type': string })['@type'],
    )
    expect(types).toEqual(schemaTypes)
  })

  it.each([...prerendered, '/this-page-does-not-exist'])(
    '%s has no inline style attributes, which the CSP would block',
    (path) => {
      expect(render(path).html).not.toMatch(/\sstyle="/)
    },
  )

  it('links the pricing page and the post to each other', () => {
    expect(render('/pricing').html).toContain('href="/blog/why-royalties-go-unclaimed"')
    expect(render('/blog/why-royalties-go-unclaimed').html).toMatch(/<main[^]*href="\/pricing"/)
  })

  it('gives every prerendered page a unique title', () => {
    const titles = prerendered.map((path) => titleOf(render(path).head))
    expect(new Set(titles).size).toBe(prerendered.length)
  })

  it('renders unknown paths as a noindex not-found page', () => {
    const { html, head } = render('/this-page-does-not-exist')
    expect(html).toContain('Page not found')
    expect(head).toContain('name="robots" content="noindex"')
    expect(head).not.toContain('rel="canonical"')
  })
})
