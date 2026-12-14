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
    expect(html).toContain('<h1>')
    expect(titleOf(head)).toBeTruthy()
    expect(head).toContain(`rel="canonical" href="${new URL(path, `${__SITE_URL__}/`).href}"`)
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
