# Decisions

Each entry says what was chosen, why, and what it beat.

## 0. Setup and pre-rendering

- **Pre-render at build time, then hydrate.**
  - _Why:_ every route ships as real HTML with its own head and content. Link-preview bots and AI crawlers that don't run JavaScript see the page (SEO). The first paint needs no JS (performance). Static files keep hosting simple.
  - _Alternatives:_ a client-only SPA, which is the live site's problem. Runtime SSR, which needs a server for content that only changes on deploy.
- **Hand-written prerender script following Vite's SSR guide.**
  - _Why:_ about 100 readable lines, no framework lock-in, and it maps directly onto their existing Vite app.
  - _Alternatives:_ a prerender plugin, which is less transparent and harder to fit to their CloudFront setup. Moving to a framework, which is too big a change for their codebase.
- **`src/routes.ts` is the single route list for the router, the prerender script and the sitemap.**
  - _Why:_ a page can't exist without being pre-rendered and listed in the sitemap, or the other way round (SEO).
  - _Alternative:_ separate lists that drift apart.
- **Dynamic routes list their concrete URLs (`/blog/:slug` with one URL per post) and pages render `<PageMeta>` themselves.**
  - _Why:_ this is the same shape as Contentful entries, so real posts slot in from an API call at build time.
  - _Alternative:_ one hard-coded route per post.
- **react-router 7 instead of 6.**
  - _Why:_ every 6.x release has high-severity advisories (open redirect, ReDoS) and the plan requires a clean `npm audit` (security). The live site already turns on the v7 future flags, so for them this is the natural upgrade.
  - _Alternative:_ pinning 6.30, which fails the audit.
- **React 18.3 and react-helmet-async 2.**
  - _Why:_ these are the exact versions in the live bundle, so the rebuild drops into their stack. Helmet's `data-rh` tags written on the server are taken over on hydration without duplicates.
  - _Alternative:_ React 19's native `<title>` and `<meta>`, which would mean upgrading their whole app first.
- **react-helmet-async is bundled into the server build (`ssr.noExternal`).**
  - _Why:_ it ships CommonJS, and Node can't resolve its named exports.
  - _Alternative:_ a CJS interop shim.
- **The client-only `/design-system` route gets a shell with `noindex` and no content, and is not in the sitemap.**
  - _Why:_ the lazy chunk stays out of the homepage bundle (performance). The shell's tags carry `data-rh`, so Helmet replaces them and doesn't duplicate them.
  - _Alternative:_ pre-rendering it, which would put internal tooling in the crawlable HTML.
- **The 404 is pre-rendered to `404.html`, with `noindex` and no canonical, and there's no catch-all rewrite in `vercel.json`.**
  - _Why:_ unknown URLs return a real 404 status with a real page, and unknown blog slugs also render the not-found page after hydration (SEO).
  - _Alternative:_ an SPA rewrite to `index.html`, which produces soft 404s.
- **`robots.txt` doesn't block `/design-system`.**
  - _Why:_ a URL that `robots.txt` blocks is never fetched, so Google never sees its `noindex`. `noindex` alone is the reliable signal.
- **`robots.txt` and `sitemap.xml` are generated in the prerender step, not kept in `public/`.**
  - _Why:_ both need the absolute site URL, which depends on the environment.
- **The canonical origin comes from one value: `SITE_URL`, falling back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, then localhost. It's injected with `define`.**
  - _Why:_ canonicals and the sitemap always point at the production host, never at a preview URL (SEO). It isn't a `VITE_*` variable because it isn't meant to be configurable from the client.
- **Security headers live in `vercel.json` and are reused by `vite preview`.**
  - _Why:_ CSP violations show up locally before deploy (security), with one source of truth.
  - _Alternative:_ setting headers only on Vercel and finding CSP errors in production.
- **The CSP allows `style-src-attr 'unsafe-inline'` only, plus `object-src 'none'`.**
  - _Why:_ React and motion write `style=""` attributes. Blocking `<style>` and inline scripts entirely is much stronger than `style-src 'unsafe-inline'`.
  - _Known follow-up:_ Radix Dialog's scroll lock injects a `<style>` element. It is handled when the mobile menu is built.
- **`trailingSlash: false` on Vercel.**
  - _Why:_ one URL per page (`/pricing`, never `/pricing/`), so canonical, sitemap and served URL all agree (SEO).
- **`/assets/*` is cached for a year, `immutable`.**
  - _Why:_ Vite hashes the file names, so repeat visits download no JS or CSS (performance). HTML keeps Vercel's default revalidation, so new deploys show up at once.
- **A preview plugin serves `<dir>/index.html` and `404.html` with status 404.**
  - _Why:_ Vite's own preview server does neither. Local checks of status codes and hydration would otherwise not match Vercel.
- **TypeScript strict with `noUncheckedIndexedAccess`, and typescript-eslint `strictTypeChecked`.**
  - _Why:_ this catches `undefined` lookups (for example an unknown blog slug) at compile time.
  - _Alternative:_ the default `recommended` config.
- **An SSR test covers every pre-rendered route.**
  - _Why:_ it fails the build if a page loses its `<h1>`, its canonical or a unique title, or if a 404 becomes indexable (SEO).
