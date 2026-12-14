const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const SHOTS = path.join(OUT, 'screenshots');
const URL = 'https://monetunes.com';
const SIZES = { desktop: [1440, 900], tablet: [768, 1024], mobile: [375, 812] };

async function settle(page) {
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);
  const consent = page.getByRole('button', { name: 'Only necessary' });
  if (await consent.count()) {
    if (!settle.shot) { await page.screenshot({ path: `${SHOTS}/desktop-cookie-consent.png` }); settle.shot = true; }
    await consent.click();
    await page.waitForTimeout(500);
  }
}
async function revealFooter(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(80); }
  await page.waitForTimeout(1200);
}

(async () => {
  const browser = await chromium.launch();
  const log = {};
  for (const [name, [w, hgt]] of Object.entries(SIZES)) {
    const page = await browser.newPage({ viewport: { width: w, height: hgt }, deviceScaleFactor: 2 });
    await settle(page);
    await page.screenshot({ path: `${SHOTS}/${name}-viewport.png` });
    await page.locator('header').first().screenshot({ path: `${SHOTS}/${name}-header.png` });
    const hero = page.locator('section:has(h1)').first();
    await hero.screenshot({ path: `${SHOTS}/${name}-hero.png` });
    await revealFooter(page);
    await page.locator('footer').first().screenshot({ path: `${SHOTS}/${name}-footer.png` });
    await page.screenshot({ path: `${SHOTS}/${name}-full.jpg`, type: "jpeg", quality: 60, scale: "css", fullPage: true });

    if (name === 'desktop') {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      await page.getByRole('button', { name: 'Use Cases' }).click();
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${SHOTS}/desktop-use-cases-open.png`, clip: { x: 0, y: 0, width: 1440, height: 520 } });
      log.useCases = await page.evaluate(() => {
        const btn = [...document.querySelectorAll('header button')].find(b => b.textContent.trim().startsWith('Use Cases'));
        const panel = btn.parentElement;
        return [...panel.querySelectorAll('a')].map(a => ({ text: a.innerText.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') }));
      });
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo(0, 600));
      await page.waitForTimeout(800);
      await page.locator('header').first().screenshot({ path: `${SHOTS}/desktop-header-scrolled.png` });
      log.headerScrolledClass = await page.evaluate(() => document.querySelector('header').className);
    }
    if (name === 'mobile') {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      await page.locator('header button[aria-controls]').first().click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${SHOTS}/mobile-menu-open.png` });
      log.mobileMenu = await page.evaluate(() => {
        const id = document.querySelector('header button[aria-controls]').getAttribute('aria-controls');
        const el = document.getElementById(id);
        if (!el) return null;
        return {
          id, role: el.getAttribute('role'),
          items: [...el.querySelectorAll('a,button')].map(a => ({ tag: a.tagName.toLowerCase(), text: a.innerText.replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') })),
        };
      });
      log.mobileMenuFocus = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 200));
      await page.keyboard.press('Escape');
      await page.waitForTimeout(500);
      log.mobileMenuClosesOnEscape = await page.evaluate(() => document.querySelector('header button[aria-controls]').getAttribute('aria-expanded'));
    }
    await page.close();
  }

  // tokens + computed styles + content (desktop)
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await settle(page);
  await revealFooter(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const data = await page.evaluate(() => {
    const props = {};
    const sources = {};
    const walk = (rules, ctx) => {
      for (const r of rules) {
        if (r.style) {
          for (let i = 0; i < r.style.length; i++) {
            const p = r.style[i];
            if (p.startsWith('--') && !p.startsWith('--tw-')) {
              const sel = (ctx ? ctx + ' ' : '') + r.selectorText;
              props[sel] = props[sel] || {};
              props[sel][p] = r.style.getPropertyValue(p).trim();
            }
          }
        }
        if (r.cssRules) walk(r.cssRules, r.conditionText ? `@${r.constructor.name.replace('CSS', '').replace('Rule', '').toLowerCase()} ${r.conditionText}` : (r.selectorText || ctx));
      }
    };
    for (const s of document.styleSheets) {
      try { walk(s.cssRules, ''); sources[s.href || 'inline'] = 'ok'; } catch (e) { sources[s.href || 'inline'] = 'blocked: ' + e.message; }
    }
    const pick = el => {
      if (!el) return null;
      const c = getComputedStyle(el);
      return {
        fontFamily: c.fontFamily, fontSize: c.fontSize, fontWeight: c.fontWeight, lineHeight: c.lineHeight,
        letterSpacing: c.letterSpacing, color: c.color, backgroundColor: c.backgroundColor,
        borderColor: c.borderTopColor, borderRadius: c.borderTopLeftRadius, height: c.height,
        padding: c.padding,
      };
    };
    const h1 = document.querySelector('h1');
    const hero = h1.closest('section');
    const subtitle = h1.parentElement.querySelector('p') || hero.querySelector('p');
    const computed = {
      body: { ...pick(document.body), backgroundColor: getComputedStyle(document.body).backgroundColor, htmlBackground: getComputedStyle(document.documentElement).backgroundColor },
      h1: pick(h1),
      h1Highlight: pick(h1.querySelector('.brand-highlight')),
      heroSubtitle: pick(subtitle),
      heroInput: pick(hero.querySelector('input')),
      heroInputPlaceholder: (() => { const i = hero.querySelector('input'); const c = getComputedStyle(i, '::placeholder'); return { color: c.color }; })(),
      heroButton: pick(hero.querySelector('button[type=submit]')),
      heroDemoLabel: pick([...hero.querySelectorAll('span')].find(s => s.textContent.includes('Label, publisher'))),
      heroDemoButton: pick([...hero.querySelectorAll('button')].find(b => b.textContent.trim() === 'Book a demo')),
      headerNavLink: pick(document.querySelector('header nav a')),
      headerCalculatorLink: pick([...document.querySelectorAll('header a')].find(a => a.textContent.includes('Calculator'))),
      headerBookDemo: pick([...document.querySelectorAll('header button')].find(b => b.textContent.trim() === 'Book a demo')),
      headerSignIn: pick([...document.querySelectorAll('header button')].find(b => b.textContent.trim() === 'Sign in')),
      footerHeading: pick(document.querySelector('footer h4')),
      footerLink: pick(document.querySelector('footer ul ul a, footer h4 + ul a')),
      footerTagline: pick(document.querySelector('footer p')),
      footerLegal: pick(document.querySelector('footer .text-xs')),
      footer: pick(document.querySelector('footer')),
    };
    const fonts = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.style} ${f.unicodeRange.slice(0, 40)}`))];
    const fontFaces = [];
    for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.constructor.name === 'CSSFontFaceRule') fontFaces.push(r.cssText.slice(0, 300)); } catch {} }

    const txt = el => el.innerText.replace(/\s+/g, ' ').trim();
    const header = document.querySelector('header');
    const headerLinks = [...header.querySelectorAll('a, button')].filter(e => e.offsetParent !== null || e.closest('a')).map(e => ({ tag: e.tagName.toLowerCase(), text: txt(e) || e.getAttribute('aria-label') || (e.querySelector('img')?.alt ?? ''), href: e.getAttribute('href') || e.closest('a')?.getAttribute('href') || null, aria: e.getAttribute('aria-label') }));
    const svg = hero.querySelector('svg[role=img]');
    const network = svg ? {
      ariaLabel: svg.getAttribute('aria-label'),
      viewBox: svg.getAttribute('viewBox'),
      texts: [...svg.querySelectorAll('text')].map(t => t.textContent.trim()).filter(Boolean),
      images: [...svg.querySelectorAll('image')].map(i => i.getAttribute('href') || i.getAttribute('xlink:href')),
      circles: [...svg.querySelectorAll('circle')].map(c => ({ cx: c.getAttribute('cx'), cy: c.getAttribute('cy'), r: c.getAttribute('r'), fill: c.getAttribute('fill'), stroke: c.getAttribute('stroke') })),
      paths: svg.querySelectorAll('path').length,
      classes: [...new Set([...svg.querySelectorAll('[class]')].map(e => e.getAttribute('class')))],
      outerHTMLLength: svg.outerHTML.length,
    } : null;
    const heroImgs = [...hero.querySelectorAll('img')].map(i => ({ alt: i.alt, src: i.getAttribute('src') }));
    const footer = document.querySelector('footer');
    const footerCols = [...footer.querySelectorAll('h4')].map(h => ({ heading: txt(h), links: [...h.parentElement.querySelectorAll('a')].map(a => ({ text: txt(a), href: a.getAttribute('href'), target: a.getAttribute('target') })) }));
    return {
      props, sources, computed, fonts, fontFaces,
      content: {
        headerLinks,
        hero: {
          eyebrow: hero.querySelector('h1').previousElementSibling ? txt(hero.querySelector('h1').previousElementSibling) : null,
          h1: txt(h1), h1Html: h1.innerHTML,
          subtitle: subtitle ? txt(subtitle) : null,
          inputPlaceholder: hero.querySelector('input')?.placeholder,
          inputAria: hero.querySelector('input')?.getAttribute('aria-label'),
          buttons: [...hero.querySelectorAll('button, a')].map(b => ({ tag: b.tagName.toLowerCase(), text: txt(b), href: b.getAttribute('href'), type: b.getAttribute('type') })),
          spans: [...hero.querySelectorAll('span, p')].map(txt).filter(Boolean),
          network, heroImgs,
        },
        footer: {
          tagline: txt(footer.querySelector('p')),
          social: [...footer.querySelectorAll('a[aria-label]')].map(a => ({ label: a.getAttribute('aria-label'), href: a.getAttribute('href') })),
          columns: footerCols,
          bottom: [...footer.querySelectorAll('.border-t li, .border-t p')].map(e => ({ text: txt(e), href: e.querySelector('a')?.getAttribute('href') ?? null, tag: e.querySelector('a,button')?.tagName.toLowerCase() ?? 'p' })),
        },
        sectionsAfterHero: [...document.querySelectorAll('main > section, main section h2')].map(e => e.tagName === 'H2' ? 'h2: ' + txt(e) : null).filter(Boolean),
      },
    };
  });
  data.content.useCases = log.useCases;
  data.content.mobileMenu = log.mobileMenu;
  data.behaviour = { headerScrolledClass: log.headerScrolledClass, mobileMenuFocusAfterOpen: log.mobileMenuFocus, mobileMenuAriaExpandedAfterEscape: log.mobileMenuClosesOnEscape };

  // Search behaviour with one character
  await page.locator('section:has(h1) input').fill('a');
  const before = page.url();
  await page.locator('section:has(h1) button[type=submit]').click();
  await page.waitForTimeout(1500);
  data.behaviour.searchOneChar = { urlBefore: before, urlAfter: page.url(), visibleError: await page.evaluate(() => [...document.querySelectorAll('[role=alert],[aria-live]')].map(e => e.innerText.trim()).filter(Boolean)) };

  // Book a demo
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.locator('header').getByRole('button', { name: 'Book a demo' }).click();
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `${SHOTS}/desktop-book-demo-click.png` });
  data.behaviour.bookDemo = await page.evaluate(() => ({ url: location.href, dialogs: [...document.querySelectorAll('[role=dialog], iframe')].map(e => e.tagName + ' ' + (e.getAttribute('src') || e.innerText?.slice(0, 200) || '')) }));

  fs.writeFileSync(path.join(OUT, 'raw.json'), JSON.stringify(data, null, 2));
  await browser.close();
})();
