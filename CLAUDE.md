# CLAUDE.md

Rebuild of the Monetunes homepage (header, hero, footer) plus `/pricing` and one blog post that show per-page SEO. React 18, Vite, Tailwind v4, pre-rendered at build time and hydrated in the browser.

`PLAN.md` holds the full plan and is kept local (gitignored). If it exists, read section 2 before any change. The rules below are the hard rules from that section.

## Commands

- `npm run dev`: Vite dev server (client-rendered, no pre-rendering)
- `npm run build`: type-check, then `scripts/prerender.ts` builds the client and server bundles and writes every route to `dist/client/<route>/index.html`, plus `404.html`, `sitemap.xml` and `robots.txt`
- `npm run preview`: serves `dist/client` the way Vercel does (directory index, `404.html` with status 404, headers from `vercel.json`)
- `npm run images`: regenerates the favicon, app icons and the three social preview images in `public/` from the logo paths and tokens (needs `npx playwright install chromium` once)
- `npm test`, `npm run lint`, `npm run format`

## Architecture

- `src/routes.ts` is the only route list. The router, the prerender script and the sitemap all read it. Add a page there and nowhere else.
- `src/entry-server.tsx` renders a URL to `{ html, head }`. `src/entry-client.tsx` hydrates pre-rendered HTML, or renders client-only routes from scratch.
- Head tags come from `<PageMeta>` (react-helmet-async) inside each page.
- Copy lives in `src/content/` as typed objects shaped like Contentful entries, never inline in components.
- The canonical origin is `SITE_URL` (env), falling back to Vercel's production URL, then `http://localhost:4173`. Read it through `src/lib/seo/site.ts`.

## Hard rules

**Server-render safety**

- Every component renders in Node. No `window`, `document`, `localStorage`, `matchMedia` or `IntersectionObserver` outside `useEffect`.
- Nothing random or time-based during render. Build-time values come through Vite `define`.
- No hydration warnings. Check the browser console on the built preview, not only in dev.

**Performance and animation**

- Animate `transform` and `opacity` only. Inside the hero network SVG, `stroke-dashoffset`, `stroke` and `stroke-width` are allowed too, because they copy live's keyframes and only repaint that one SVG.
- The H1 is the LCP element and is never hidden in the initial render, so it is never hidden in the HTML.
- Animations are CSS keyframes and transitions (`src/styles/animations.css`), copied from live's timings. There is no animation library: don't add `motion` back without measuring the bundle.
- Below-the-fold reveals use `useRevealOnScroll`: elements are only hidden after JS runs and only if they start below the viewport, so pre-rendered HTML never hides content.
- Scroll state uses an `IntersectionObserver` sentinel, never a scroll listener.
- Budgets: homepage JS ≤ 90 KB gzip, CSS ≤ 20 KB gzip. With header, hero and footer it is 81.7 KB / 8.3 KB. Measure after adding any dependency.
- Tailwind must not scan notes: `index.css` excludes `*.md` and `reference/` with `@source not`. Don't use `source()` on the `@import` instead: the editor's CSS checker marks it as an error.
- Keep the homepage HTML under about 13 KB gzip (it is 11.2 KB), so it fits in the first TCP round trip. The logo paths are defined once in `LogoSprite` and referenced with `<use>`.
- Looping animations must stop under `[data-paused]`. The hero sets it from the pause button and while it is off-screen.

**Accessibility**

- Landmarks, a skip link and one `<h1>` per page. `SiteLayout` renders `<main>`; pages render their content inside it and never add their own.
- After an in-app navigation, focus moves to the new page's `<h1>` (`useFocusOnNavigate`).
- Visible focus and 44 px tap targets.
- WCAG AA contrast.
- Match the live site exactly. Measure it with Playwright (rects plus computed styles) before building a section, and compare side-by-side screenshots after. The mobile menu is a toggle-controlled panel and Use Cases is a disclosure. Don't add Radix: its scroll lock injects `<style>` elements, which the CSP blocks, and its menu costs 29 KB gzip.

**SEO**

- Every indexable page has its own title, description, canonical, `og:*`, `twitter:*` and JSON-LD in the pre-rendered HTML.
- Real `<a href>` links.
- Unknown URLs are a real 404.
- The demo is not indexable on purpose: `vercel.json` sends `X-Robots-Tag: noindex, nofollow` on every path. Don't remove it, don't add `Disallow` to `robots.txt` (crawlers must be able to read the header), and leave the per-page tags as they are.

**Security**

- The CSP in `vercel.json` allows no inline scripts, no `<style>` blocks and no inline style attributes. Never use the `style` prop in a pre-rendered component: use a class or a CSS variable set by a class. A test checks every pre-rendered page for `style="`.
- JSON-LD is the only inline `<script>`, and it is data.
- Links that open in a new tab get `rel="noopener noreferrer"`.
- No secrets in client code or in `VITE_*` variables.

**Code**

- One job per component, under about 120 lines.
- Small hooks go in `src/hooks/`.
- TypeScript strict, no `any`. ESLint and Prettier must be clean.
- Use design tokens, never hardcoded colors, z-indexes or arbitrary values. Tokens are in `src/styles/tokens.css` and mapped to utilities in `src/styles/index.css` (`bg-canvas`, `text-fg-primary`, `bg-accent-brand`, `border-border-default`, `duration-fast`, `z-header`…). The default Tailwind palette is turned off.
- `cn` is plain `clsx` (no tailwind-merge), so never pass two classes for the same property: split them into variants instead.
- No comments that repeat the code. Comment only when the reason isn't obvious.

## Reporting

End every task with a **Decisions** list. For each item, say what was chosen and why, in terms of SEO, performance, security, UX, accessibility or animation smoothness. Also name the alternative and why it lost. Append the same entries to `DECISIONS.md`. Explanations go there, not in code comments.

## Reference

`reference/` holds the live site's screenshots, tokens (`tokens.json`), copy and hrefs (`content.md`) and its SEO baseline (`live-seo.md`). Match its look and use its exact copy.
