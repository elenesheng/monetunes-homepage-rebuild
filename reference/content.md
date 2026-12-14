# Live content: monetunes.com homepage

Captured 2026-12-14 with Playwright from `https://monetunes.com`, which 301-redirects to `https://www.monetunes.com/`. Relative hrefs below are relative to `https://www.monetunes.com`.

## Header

| Element | Text | href / action |
|---|---|---|
| Logo | Monetunes (PNG `img alt="Monetunes"`, `h-7`) | `/` |
| Nav link | Pricing | `/pricing` |
| Nav link | Partners | `/partners` |
| Nav link | How it works | `/how-it-works` |
| Nav dropdown | Use Cases (chevron-down) | `<button aria-expanded>`; opens the list below |
| Nav link | Blog | `/blog` |
| Nav link (outlined red) | Free Royalty Calculator | `/free-royalty-calculator` |
| Primary CTA (red) | Book a demo | `<button>`; opens a cal.com embed modal (`app.cal.com/team/monetunes/embed`) |
| Divider | `border-l` before Sign in | — |
| Ghost | Sign in | `https://app.monetunes.com/login` (`<a><button>` nested) |
| Ghost | Sign up | `https://app.monetunes.com/signup` (`<a><button>` nested, `data-cta="header"`) |
| Mobile only (outlined) | Sign up | `https://app.monetunes.com/signup` (`data-cta="header_mobile"`) |
| Mobile only | Menu toggle (`aria-label="Toggle menu"`, `aria-controls="mobile-menu"`) | opens the mobile menu |

### Use Cases dropdown

| Text | href |
|---|---|
| For Booking Agencies | `/for/booking-agencies` |
| For Management Agencies | `/for/management-agencies` |
| For Songwriters | `/for/songwriters` |
| For Record Labels | `/for/record-labels` |
| For Producers | `/for/producers` |
| For Artists | `/for/artists` |

### Mobile menu (375 px, `#mobile-menu`)

Order: Pricing, Partners, How it works, Use Cases (accordion with chevron), Blog, Free Royalty Calculator (full-width outlined red box), divider, **Book a demo** (full-width red), then **Sign in** and **Sign up** side by side (outlined). The header keeps the logo, the "Sign up" button and an X close icon.

## Hero

| Element | Text |
|---|---|
| H1 | Find royalties you’re **owed**. (curly apostrophe `’`; "owed" wrapped in `span.brand-highlight`, brand red; the period is not red) |
| Subtitle | Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership. |
| Input placeholder | Artist name or Spotify link (also its `aria-label`; `type="text"`, `autocomplete="off"`, `spellcheck="false"`, `enterkeyhint="search"`, leading search icon) |
| Submit button | Find my royalties (`type="submit"`) |
| Demo prompt | Label, publisher or manager? |
| Demo button (outlined) | Book a demo (`type="button"`, opens the same cal.com modal) |

### Hero network (right column, `md` and up; hidden on mobile)

- Inline SVG, `viewBox="360 150 532 336"`, `role="img"`, `aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and 200+ collection societies worldwide"`.
- Layout: a large **red rounded-square tile with the Monetunes mark in the center**, three society circles on the left (PRS for Music, GEMA, SACEM) and three on the right (ASCAP, JASRAC, **200+** in brand red text). Circles are dark (`--viz-card #141414`) with a light hairline stroke.
- Thin connecting lines from each circle to the center tile (gradient stroke `#F9F9F9` at 14–34% opacity). Red pulses travel along the lines (`.society-flow`, `stroke #D81A37`, `pathLength=1000`), and `@keyframes society-depart` flashes a line red.
- Society logos are PNG `<image>` elements (`/assets/prs-*.png`, `gema-*.png`, `sacem-*.png`, `ascap-*.png`, `jasrac-*.png`, `/favicon-512.png` for the center). **We don't copy these.** We use society names as text marks instead.
- 102 `<path>` elements, about 27 KB of markup.

### Strip under the hero (part of the same `<section>`)

- Eyebrow: "WE RECONCILE ACROSS 200+ SOCIETIES" (uppercase, wide letter spacing, `--fg-muted`).
- Infinite logo marquee of 12 society logos loaded from Contentful (`images.ctfassets.net`), each rendered three times: AACIMH, ABRAMUS, ACAM, ACDAM, ACUM, ADDAF, AEI-GUATEMALA, AGADU, AKKA-LAA, AKM, ALBAUTOR, AMAR. **Out of scope** for the rebuild; noted so the hero height comparison makes sense.

## Footer

- Logo (PNG, links to `/`, `aria-label="Monetunes home"`).
- Tagline: The modern alternative to publishing deals.
- Social (icon buttons, `size-9`, all `target="_blank" rel="noopener noreferrer"`):

| Label | href |
|---|---|
| Discord | `https://discord.gg/7bVDbByd7M` |
| Instagram | `https://www.instagram.com/getmonetunes` |
| LinkedIn | `https://linkedin.com/company/monetunes` |
| X | `https://x.com/getmonetunes` |

- Columns (headings are `<h4>`, `14px / 500 / --fg-muted`; links `14px / --fg-primary`, hover brand red):

| Company | Product | Compare | Contact |
|---|---|---|---|
| Team → `/team` | Partners → `/partners` | vs Songtrust → `/compare/songtrust` | support@monetunes.com → `mailto:support@monetunes.com` |
| Catalog → `/catalog` | Partner with us → `/partner-with-us` | vs Sentric → `/compare/sentric` | Join on Discord → `https://discord.gg/7bVDbByd7M` (new tab) |
| Pricing → `/pricing` | Blog → `/blog` | vs CD Baby (CDB Boost) → `/compare/cdb-boost` | |
| | Case Studies → `/case-studies` | vs Kobalt → `/compare/kobalt` | |
| | | See all comparisons → `/compare` | |

- Bottom row (`border-t`):
  - © 2026 Monetunes. All rights reserved (`12px`, `--fg-muted`)
  - Cookies Policy → `/cookies-policy`
  - Privacy Policy → `/privacy-policy`
  - Terms of use → `/terms-of-use`
  - Cookie settings → `<button type="button">`

> The plan's footer summary was out of date. The live footer has four named columns (Company, Product, Compare, Contact) and adds **Case Studies**, **vs Kobalt** and **See all comparisons**. "vs CD Baby" is labelled **vs CD Baby (CDB Boost)**.

## Other UI on the page

- **Cookie consent**: a modal dialog (`role="dialog" aria-modal="true"`) over the whole page on first visit with a blurred backdrop. Text: "We use analytics and advertising cookies to understand how the site is used. They load only if you accept. Learn more". Buttons: "Only necessary", "Accept". It blocks every click until dismissed. Screenshot: `screenshots/desktop-cookie-consent.png`.
- Accessibility widget (Tuurbo, bottom left) and chat button (bottom right): third-party, out of scope.
