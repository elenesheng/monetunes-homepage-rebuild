import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

type ServerEntry = typeof import('../src/entry-server')

const root = fileURLToPath(new URL('..', import.meta.url))
const clientDir = path.join(root, 'dist/client')
const serverDir = path.join(root, 'dist/server')

function outputFile(urlPath: string): string {
  const segments = urlPath.split('/').filter(Boolean)
  return path.join(clientDir, ...segments, 'index.html')
}

function fillTemplate(template: string, head: string, html: string): string {
  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('index.html is missing the <!--app-head--> or <!--app-html--> placeholder')
  }
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

async function buildBundles(): Promise<void> {
  await build({ root, logLevel: 'warn', build: { outDir: clientDir, emptyOutDir: true } })
  await build({
    root,
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: serverDir, emptyOutDir: true },
  })
}

async function writePage(file: string, content: string): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, content)
  console.log(`  ${path.relative(root, file)}`)
}

async function prerender(): Promise<void> {
  await buildBundles()

  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href
  const { render, routes, SITE_NAME, SITE_URL, absoluteUrl } = (await import(
    serverEntryUrl
  )) as ServerEntry
  const template = await readFile(path.join(clientDir, 'index.html'), 'utf8')

  if (new URL(SITE_URL).hostname === 'localhost') {
    const message = 'SITE_URL is not set: canonical URLs, og:url and the sitemap point at localhost'
    if (process.env.VERCEL) throw new Error(message)
    console.warn(`Warning: ${message}`)
  }
  console.log(`Prerendering for ${SITE_URL}`)
  const sitemapEntries: string[] = []

  for (const route of routes) {
    for (const url of route.urls) {
      if (route.render === 'client-only') {
        const head = `<title data-rh="true">${SITE_NAME}</title><meta data-rh="true" name="robots" content="noindex" />`
        await writePage(outputFile(url.path), fillTemplate(template, head, ''))
        continue
      }

      const { html, head } = render(url.path)
      if (!head.includes('<title') || html.length === 0) {
        throw new Error(`Route ${url.path} rendered without a <title> or without content`)
      }

      if (route.render === 'not-found') {
        await writePage(path.join(clientDir, '404.html'), fillTemplate(template, head, html))
        continue
      }

      await writePage(outputFile(url.path), fillTemplate(template, head, html))
      const lastmod = url.lastModified ? `<lastmod>${url.lastModified}</lastmod>` : ''
      sitemapEntries.push(`  <url><loc>${escapeXml(absoluteUrl(url.path))}</loc>${lastmod}</url>`)
    }
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n')
  await writePage(path.join(clientDir, 'sitemap.xml'), sitemap)
  await writePage(
    path.join(clientDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`,
  )

  await rm(serverDir, { recursive: true, force: true })
}

await prerender()
