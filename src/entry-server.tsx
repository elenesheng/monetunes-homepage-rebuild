import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async'
import { StaticRouter } from 'react-router'
import { App } from '@/App'

export { routes } from '@/routes'
export { SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/seo/site'

export interface RenderResult {
  html: string
  head: string
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
  const { helmet } = helmetContext
  const head = helmet
    ? [helmet.title, helmet.priority, helmet.meta, helmet.link, helmet.script]
        .map((tags) => tags.toString())
        .join('')
    : ''
  return { html, head }
}
