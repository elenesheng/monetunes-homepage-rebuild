import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, type Page } from 'playwright'
import { MARK_PATH, MARK_VIEW_BOX, WORDMARK_PATH } from '../src/assets/logoPaths.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const publicDir = path.join(root, 'public')
const fontFile = 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'

const cards = [
  {
    file: 'home',
    eyebrow: 'Royalty recovery',
    title: 'Find royalties you’re <span>owed</span>.',
    text: 'Monetunes scans 200+ collection societies to find black box royalties that belong to you.',
  },
  {
    file: 'pricing',
    eyebrow: 'Pricing',
    title: 'You pay nothing until we <span>recover</span> royalties.',
    text: 'No subscription. No upfront fee. Keep 100% ownership.',
  },
  {
    file: 'why-royalties-go-unclaimed',
    eyebrow: 'Blog',
    title: 'Why royalties go <span>unclaimed</span>, and how to find yours',
    text: 'Monetunes Team · November 20, 2026',
  },
]

function squareMark(fill: string): string {
  const [x = 0, y = 0, width = 0, height = 0] = MARK_VIEW_BOX.split(' ').map(Number)
  const viewBox = [x, (y - (width - height) / 2).toFixed(2), width, width].join(' ')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><path fill="${fill}" fill-rule="evenodd" d="${MARK_PATH}"/></svg>`
}

function ico(png: Buffer, size: number): Buffer {
  const header = Buffer.alloc(22)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(1, 4)
  header.writeUInt8(size, 6)
  header.writeUInt8(size, 7)
  header.writeUInt16LE(1, 10)
  header.writeUInt16LE(32, 12)
  header.writeUInt32LE(png.length, 14)
  header.writeUInt32LE(header.length, 18)
  return Buffer.concat([header, png])
}

async function shoot(page: Page, size: [number, number], body: string, opaque = true) {
  const [width, height] = size
  await page.setViewportSize({ width, height })
  await page.setContent(body)
  await page.evaluate(() => document.fonts.ready)
  return page.screenshot({ omitBackground: !opaque })
}

async function generate(): Promise<void> {
  const tokens = await readFile(path.join(root, 'src/styles/tokens.css'), 'utf8')
  const font = (await readFile(path.join(root, fontFile))).toString('base64')
  const style = `<style>${tokens}
    @font-face { font-family: Inter; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900 }
    * { margin: 0; box-sizing: border-box }
    body { display: flex; height: 100vh; font-family: Inter; color: hsl(var(--fg-primary)) }
    .icon { align-items: center; justify-content: center }
    .icon svg { width: var(--mark-size) }
    .card { flex-direction: column; justify-content: space-between; padding: 72px 80px 72px 68px; background: hsl(var(--bg-canvas)); border-left: 12px solid hsl(var(--accent-brand)) }
    .card svg { width: 236px }
    .card small { font-size: 22px; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; color: hsl(var(--fg-secondary)) }
    .card h1 { max-width: 960px; margin-top: 20px; font-size: 76px; font-weight: 800; line-height: 1; letter-spacing: -0.025em }
    .card h1 span { color: hsl(var(--accent-brand)) }
    .card p { max-width: 900px; margin-top: 28px; font-size: 28px; line-height: 1.4; color: hsl(var(--fg-secondary)) }
  </style>`

  const browser = await chromium.launch()
  const page = await browser.newPage()

  await page.setContent(`${style}<i style="color: hsl(var(--logo-mark))"></i>`)
  const markColor = await page.locator('i').evaluate((element) => getComputedStyle(element).color)
  const mark = squareMark(markColor)
  const icon = (size: number, markSize: string, background = 'transparent') =>
    shoot(
      page,
      [size, size],
      `${style}<body class="icon" style="--mark-size: ${markSize}; background: ${background}">${mark}`,
      background !== 'transparent',
    )

  await mkdir(path.join(publicDir, 'og'), { recursive: true })
  await writeFile(path.join(publicDir, 'favicon.svg'), `${mark}\n`)
  await writeFile(path.join(publicDir, 'favicon.ico'), ico(await icon(32, '100%'), 32))
  await writeFile(path.join(publicDir, 'icon-512.png'), await icon(512, '100%'))
  await writeFile(
    path.join(publicDir, 'apple-touch-icon.png'),
    await icon(180, '64%', 'hsl(var(--bg-canvas))'),
  )

  for (const { file, eyebrow, title, text } of cards) {
    const logo = `<svg viewBox="0 0 1920 359"><path fill="${markColor}" fill-rule="evenodd" d="${MARK_PATH}"/><path fill="currentColor" fill-rule="evenodd" d="${WORDMARK_PATH}"/></svg>`
    const body = `${style}<body class="card">${logo}<div><small>${eyebrow}</small><h1>${title}</h1><p>${text}</p></div>`
    await writeFile(path.join(publicDir, 'og', `${file}.png`), await shoot(page, [1200, 630], body))
  }

  await browser.close()
}

await generate()
