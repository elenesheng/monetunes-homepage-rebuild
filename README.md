# Monetunes homepage rebuild

A rebuild of the [monetunes.com](https://www.monetunes.com) homepage (header, hero and footer) in React and Tailwind. It also has two small pages, `/pricing` and one blog post, that show per-page SEO.

Every route is pre-rendered to an HTML file at build time and hydrated in the browser.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev       # dev server (client-rendered, no pre-rendering)
npm run build     # type-check, then pre-render every route to dist/client
npm run preview   # serve dist/client the way Vercel does, on http://localhost:4173
npm test
npm run lint      # ESLint and Prettier
```

`SITE_URL` sets the origin used in canonical URLs, `og:url` and the sitemap. On Vercel it falls back to the project's production URL.

## Stack

| Part      | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| UI        | React 18, TypeScript (strict), Tailwind v4                     |
| Routing   | React Router 7                                                 |
| Head tags | react-helmet-async                                             |
| Rendering | Build-time pre-rendering with Vite (`scripts/prerender.ts`)    |
| Animation | CSS keyframes and transitions, no animation library            |
| Hosting   | Vercel, static output with security headers from `vercel.json` |

## How it matches the live site

Each section was measured on the live site with Playwright before it was built, then compared after:

- **Geometry and styles:** position, size, font, line height, color, padding, radius and border of every header, hero and footer element match at 375, 768, 1024, 1280, 1440 and 1920 px, within 0.1 px rounding.
- **Animation:** with all animations frozen at the same seven timestamps, the pulses are in the same place on both sites.
- **Pixels:** about 0.1% of hero pixels differ, all anti-aliasing on logo edges.

### Deliberate differences

- A small pause button in the logo strip stops the pulses and the marquee (WCAG 2.2.2).
- The desktop navigation starts at 1280 px, not 1024. On live, Sign in and Sign up are pushed off-screen between 1024 and about 1150 px.
- The search explains why it didn't run when the query is shorter than 2 characters.
- `support@monetunes.com` in the footer stays on one line inside the page. On live it sticks out past the right edge at most widths. The last footer column is as wide as the address, so the other three are 7 px narrower.
- "Cookie settings" is left out, because this site sets no cookies.
- The hero is visible before JavaScript runs. On live it stays transparent until its script loads.

## SEO: how to check it

The live site sends the same title, description and `og:*` tags for every URL, and its content exists only after JavaScript runs. Here every page is a real HTML file with its own head.

**This demo is not indexable, on purpose.** Every response carries `X-Robots-Tag: noindex, nofollow` (set in `vercel.json`), so the demo never competes with monetunes.com in search. The SEO tags are there to demonstrate the technique. `robots.txt` still allows crawling: a crawler that is blocked there never fetches a page, so it would never see the header.

Run `npm run build && npm run preview`, then:

```bash
SITE=http://localhost:4173   # or the deployed URL

for route in / /pricing /blog/why-royalties-go-unclaimed; do
  echo "== $route"
  curl -s "$SITE$route" | grep -oE '<title[^>]*>[^<]*|rel="canonical" href="[^"]*|property="og:(title|image)" content="[^"]*'
done

curl -s -o /dev/null -w "%{http_code}\n" "$SITE/does-not-exist"   # 404, not 200
curl -s "$SITE/sitemap.xml"
```

The loop prints a different title, canonical, `og:title` and `og:image` for each route.

More checks:

- Turn JavaScript off in DevTools and reload. The content is still there.
- On the deployed URL, paste each page into [opengraph.xyz](https://www.opengraph.xyz) to see one preview card per page.
- On the deployed URL, run Google's [Rich Results Test](https://search.google.com/test/rich-results) on the blog post. It finds an Article and a BreadcrumbList.

| Route                              | Head                                                   | JSON-LD                 |
| ---------------------------------- | ------------------------------------------------------ | ----------------------- |
| `/`                                | own title, description, canonical, `og:*`, `twitter:*` | Organization, WebSite   |
| `/pricing`                         | same set                                               | BreadcrumbList          |
| `/blog/why-royalties-go-unclaimed` | same set, plus `article:*` times                       | Article, BreadcrumbList |
| unknown URL                        | `noindex`, no canonical, HTTP 404                      | none                    |

`src/routes.ts` is the only route list. The router, the pre-render script and the sitemap all read it.

## Results

Measured on the local production preview (`npm run preview`), Lighthouse 12, mobile.

|                          | `/`   | `/pricing` | Blog post |
| ------------------------ | ----- | ---------- | --------- |
| Performance              | 98    | 99         | 99–100    |
| Accessibility            | 100   | 100        | 100       |
| Best practices           | 100   | 100        | 100       |
| SEO, as deployed         | 69    | 66         | 66        |
| SEO, without `noindex`   | 100   | 100        | 100       |
| Layout shift (CLS)       | 0     | 0          | 0         |
| Blocking time (TBT)      | 0 ms  | 0 ms       | 0 ms      |
| Simulated LCP on slow 4G | 2.3 s | 1.8 s      | 1.7–1.8 s |

| Homepage weight | Size (gzip) | Budget                        |
| --------------- | ----------- | ----------------------------- |
| JavaScript      | 81.7 KB     | 90 KB                         |
| CSS             | 8.3 KB      | 20 KB                         |
| HTML            | 11.2 KB     | fits the first TCP round trip |

The deployed SEO score has one failing check, "Page is blocked from indexing". That is the `X-Robots-Tag` header described above, and every other SEO check passes.

On desktop, Lighthouse accessibility is 96. The one failing check is the contrast of "Free Royalty Calculator" (3.81:1), which keeps the live site's red on purpose.

## Security

- The Content Security Policy allows no inline scripts, no `<style>` blocks and no inline style attributes: `default-src 'self'; script-src 'self'; style-src 'self'; …`. JSON-LD is the only inline `<script>`, and it is data.
- `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` are set in `vercel.json`. The local preview sends the same headers.
- Links that open a new tab use `rel="noopener noreferrer"`.
- `npm audit` reports 0 vulnerabilities.

## Accessibility

- Landmarks, a skip link and one `<h1>` per page.
- Visible focus everywhere, and 44 px tap targets.
- The mobile menu keeps Tab inside it, closes on Escape, and makes the page behind it inert.
- After an in-app navigation, focus moves to the new page's heading. Back and Forward keep their scroll position.
- With "reduce motion" on, nothing animates.

## Project layout

```
src/
  routes.ts          the only route list
  entry-server.tsx   renders a URL to { html, head }
  entry-client.tsx   hydrates the pre-rendered HTML
  content/           copy as typed objects, shaped like Contentful entries
  components/
    ui/              primitives: Button, Input, Logo, Container…
    layout/          header, mobile menu, footer
    hero/            heading, search, network diagram, logo strip
    seo/             PageMeta (per-page head tags)
  hooks/             small hooks, one job each
  styles/            tokens.css, index.css (Tailwind theme), animations.css
scripts/
  prerender.ts       builds, then writes every route, 404.html, sitemap.xml and robots.txt
  generateImages.ts  favicon, app icons and social preview images (npm run images)
```

`/design-system` shows the tokens and primitives, with the contrast ratio of every color pair in use.

## Decisions

[DECISIONS.md](DECISIONS.md) lists each decision, why it was made, and the alternative it beat.
