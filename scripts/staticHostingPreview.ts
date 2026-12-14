import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

export function staticHostingPreview(): Plugin {
  return {
    name: 'static-hosting-preview',
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir)
      const { headers } = server.config.preview

      server.middlewares.use((req, res, next) => {
        const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname)
        if (path.extname(pathname)) {
          next()
          return
        }
        if (existsSync(path.join(outDir, pathname, 'index.html'))) {
          req.url = path.posix.join(pathname, 'index.html')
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
