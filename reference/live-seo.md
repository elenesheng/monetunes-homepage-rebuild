# Live SEO check: monetunes.com

Captured 2026-12-14. "Raw" means the HTML the server sends, fetched with `curl` and no JavaScript, which is what link-preview bots (LinkedIn, X, Slack) and most AI crawlers see. "Rendered" means after React runs, measured with Playwright.

## Host

```
$ curl -sI https://monetunes.com/        → HTTP/2 301, location: https://www.monetunes.com/
$ curl -sI https://monetunes.com/pricing → HTTP/2 301, location: https://www.monetunes.com/pricing
```

`www` is the canonical host and the bare domain redirects to it with a 301. Served by CloudFront.

## Raw HTML per route

| | `/` | `/pricing` | `/blog` |
|---|---|---|---|
| Status | 200 | 200 | 200 |
| Bytes | 4282 | 4282 (**byte-identical to `/`**) | 4366 |
| `<title>` | Monetunes \| Collect Every Royalty You're Owed | same | same |
| `description` | Find royalties you're owed. Monetunes scans 200+ collection societies… Get a free royalty estimate now! | same | same |
| `canonical` | **missing** | **missing** | `https://www.monetunes.com/blog` (`data-rh="true"`) |
| `og:type` | website | website | website |
| `og:url` | `https://www.monetunes.com/` | `https://www.monetunes.com/` | `https://www.monetunes.com/` |
| `og:title` | same as title | same | same |
| `og:image` | `https://www.monetunes.com/og-default.png` (1200×630) | same | same |
| `twitter:card` | summary_large_image | same | same |
| JSON-LD | none | none | none |
| `<div id="root">` | **empty** | **empty** | **empty** |

`/blog` is the only route with a route-specific tag in the raw HTML: a canonical carrying react-helmet's `data-rh` attribute. Someone has already started injecting head tags after the build, for this one route only.

## Rendered (after JavaScript)

| | `/` | `/pricing` | `/blog` |
|---|---|---|---|
| `document.title` | Monetunes \| Collect Every Royalty You're Owed | Pricing: Commission-Based Royalty Recovery \| Monetunes | Blog \| Monetunes |
| canonical | `https://www.monetunes.com/` | `https://www.monetunes.com/pricing` | `https://www.monetunes.com/blog` |
| `og:url` | `https://www.monetunes.com/` | **`https://www.monetunes.com/`** | **`https://www.monetunes.com/`** |
| `og:title` | homepage title | **homepage title** | **homepage title** |
| JSON-LD blocks | 3 | 2 | 1 |
| `<h1>` count | 1 | 1 | 1 |

Even after React runs, Helmet updates only `<title>` and the canonical. `og:*` and `twitter:*` stay on the homepage values on every route, so a shared `/pricing` link previews as the homepage **even for a crawler that runs JavaScript**. The JSON-LD exists, but only after JavaScript.

## Not-found handling

```
$ curl -sI https://www.monetunes.com/this-page-does-not-exist → HTTP/2 404
```

The status is a real **404** (this corrects the plan's soft-404 assumption). The body is the same empty SPA shell with `<meta name="robots" content="noindex">` and the homepage title, description and og tags.

## robots.txt and sitemap

- `robots.txt`: `Allow: /` for Googlebot, Bingbot, Twitterbot, facebookexternalhit and `*`.
- `sitemap.xml`: 200, `application/xml`, **12 `<loc>` entries**.

## Security headers on `https://www.monetunes.com/`

None of these are present: `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `X-Frame-Options`.

The raw HTML contains two inline `<script>` blocks (one is `tb-widget-embed-js-init`), so a strict `script-src 'self'` CSP couldn't be added there without moving them out first.

## What this means for the rebuild (updates to the plan's assumptions)

1. **Confirmed:** every route sends an empty `#root` and the homepage title, description, `og:*` and `twitter:*`. `og:url` is always the homepage.
2. **Corrected:** unknown URLs already return **404** (with `noindex`). Our 404 still needs to be at least as good: a real status, a real page and correct tags.
3. **Corrected:** the bare host is not "browsed at" while the tags say `www`. It **301-redirects to `www`**, so the host is consistent. The actual host problem is that `/` and `/pricing` have **no canonical at all** in the raw HTML.
4. **New:** even client-side, OG and Twitter tags never change per route. This is the strongest point for the Loom: a pasted `/pricing` link shows the homepage card.
5. **New:** no security headers at all, plus inline scripts.
