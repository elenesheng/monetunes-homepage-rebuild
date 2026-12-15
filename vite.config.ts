import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { staticHostingPreview } from './scripts/staticHostingPreview.ts'

interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[]
}

const vercel = JSON.parse(
  readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'),
) as VercelConfig
const securityHeaders = Object.fromEntries(
  (vercel.headers.find((rule) => rule.source === '/(.*)')?.headers ?? []).map(({ key, value }) => [
    key,
    value,
  ]),
)

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (
  process.env.SITE_URL ?? (productionHost ? `https://${productionHost}` : 'http://localhost:4173')
).replace(/\/$/, '')

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), tailwindcss(), staticHostingPreview()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    assetsInlineLimit: 0,
  },
  preview: {
    headers: securityHeaders,
  },
}))
