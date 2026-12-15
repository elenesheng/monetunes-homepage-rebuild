import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

function pageFile(outDir: string, requestUrl: string): string | undefined {
  let pathname: string
  try {
    pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname)
  } catch {
    return undefined
  }
  const file = path.join(outDir, pathname, 'index.html')
  return file.startsWith(outDir + path.sep) && existsSync(file) ? file : undefined
}

export function staticHostingPreview(): Plugin {
  return {
    name: 'static-hosting-preview',
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir)
      const { headers } = server.config.preview

      server.middlewares.use((req, res, next) => {
        const requestUrl = req.url ?? '/'
        if (path.extname(requestUrl.split('?')[0] ?? '')) {
          next()
          return
        }
        const file = pageFile(outDir, requestUrl)
        if (file) {
          req.url = `/${path.relative(outDir, file).split(path.sep).join('/')}`
          next()
          return
        }
        res.statusCode = 404
        for (const [key, value] of Object.entries(headers)) {
          if (value !== undefined) res.setHeader(key, value)
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(path.join(outDir, '404.html')))
      })
    },
  }
}
