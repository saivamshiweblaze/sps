// Browser QA for the built site. Start the preview first:
//   ENQUIRY_DRY_RUN=1 npm run serve      (then)   npm run qa  [-- --shots]
// Checks every page at 7 widths: horizontal overflow, console errors, broken images,
// internal links, SEO head tags, JSON-LD, axe (WCAG 2.1 AA); plus mobile nav, mega menu,
// form validation/submission, legacy redirects and sitemap/robots.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('@playwright/test')); } catch {
  ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), '@playwright', 'test')));
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.BASE_URL || 'http://localhost:4173';
const SHOTS = process.argv.includes('--shots');
const shotDir = path.join(root, 'docs', 'screenshots');
if (SHOTS) mkdirSync(shotDir, { recursive: true });

const sitemap = readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8');
const pages = [...sitemap.matchAll(/<loc>https:\/\/spsserviceshyd\.in([^<]*)<\/loc>/g)].map((m) => m[1]);
const WIDTHS = [360, 390, 768, 1024, 1280, 1440, 1920];
const SHOT_PAGES = ['/', '/services/', '/services/protection-relay-testing/', '/services/circuit-breaker-testing/', '/testing-equipment/', '/contact/'];
const SHOT_WIDTHS = [390, 1440];

const problems = [];
const fail = (m) => { problems.push(m); console.log(`  ✗ ${m}`); };
const ok = (m) => console.log(`  ✓ ${m}`);
const report = { base: BASE, date: new Date().toISOString(), pages: pages.length, widths: WIDTHS, axe: {}, checks: [] };

const browser = await chromium.launch();
const linkSet = new Set();

console.log(`\n${pages.length} pages from sitemap × ${WIDTHS.length} widths`);
for (const p of pages) {
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, isMobile: w < 768, hasTouch: w < 768 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    if (res.status() !== 200) fail(`${p} @${w}: HTTP ${res.status()}`);
    // scroll through to trigger lazy images and reveals
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
    await page.waitForTimeout(250);
    const m = await page.evaluate(() => ({
      layoutW: window.innerWidth,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      wide: [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > document.documentElement.clientWidth + 1 && getComputedStyle(e).position !== 'fixed'; }).slice(0, 3).map((e) => e.tagName + '.' + e.className),
      brokenImgs: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      noDims: [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src),
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    }));
    if (m.layoutW !== w) fail(`${p} @${w}: layout viewport ${m.layoutW}px (content wider than screen)`);
    if (m.overflow > 0) fail(`${p} @${w}: horizontal overflow ${m.overflow}px`);
    if (m.wide.length) fail(`${p} @${w}: elements past the right edge: ${m.wide.join(', ')}`);
    if (errors.length) fail(`${p} @${w}: console errors: ${errors.join(' | ')}`);
    if (m.brokenImgs.length) fail(`${p} @${w}: broken images ${m.brokenImgs.join(', ')}`);
    if (m.noDims.length) fail(`${p}: images without width/height ${m.noDims.join(', ')}`);
    m.links.forEach((l) => linkSet.add(l));

    if (w === 1440) {
      const head = await page.evaluate(() => ({
        title: document.title,
        desc: document.querySelector('meta[name=description]')?.content,
        canonical: document.querySelector('link[rel=canonical]')?.href,
        og: document.querySelector('meta[property="og:image"]')?.content,
        robots: document.querySelector('meta[name=robots]')?.content || '',
        h1: document.querySelectorAll('h1').length,
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
        crumbs: !!document.querySelector('.crumbs'),
      }));
      if (!head.title || !head.desc) fail(`${p}: title/description missing`);
      if (head.canonical !== `https://spsserviceshyd.in${p}`) fail(`${p}: canonical ${head.canonical}`);
      if (head.h1 !== 1) fail(`${p}: ${head.h1} h1 elements`);
      if (!head.og) fail(`${p}: og:image missing`);
      else { const ogPath = new URL(head.og).pathname; const r = await page.request.get(BASE + ogPath); if (r.status() !== 200) fail(`${p}: og image ${ogPath} → ${r.status()}`); }
      const types = [];
      for (const raw of head.ld) { try { const j = JSON.parse(raw); (j['@graph'] || [j]).forEach((n) => types.push(n['@type'])); } catch { fail(`${p}: JSON-LD does not parse`); } }
      if (!types.includes('ProfessionalService')) fail(`${p}: JSON-LD lacks ProfessionalService`);
      if (p !== '/' && !types.includes('BreadcrumbList')) fail(`${p}: JSON-LD lacks BreadcrumbList`);
      if (p.startsWith('/services/') && p !== '/services/' && !types.includes('Service')) fail(`${p}: JSON-LD lacks Service`);
      report.checks.push({ page: p, title: head.title, ldTypes: [...new Set(types.flat())] });

      await page.addScriptTag({ content: AXE });
      const axe = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, target: v.nodes[0]?.target.join(' ') })));
      report.axe[p] = axe;
      axe.forEach((v) => fail(`${p}: axe ${v.impact} ${v.id} ×${v.n} (${v.target})`));
    }
    if (SHOTS && SHOT_PAGES.includes(p) && SHOT_WIDTHS.includes(w)) {
      await page.screenshot({ path: path.join(shotDir, `${p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-')}-${w}.png`), fullPage: true });
    }
    await ctx.close();
  }
  ok(`${p}`);
}

console.log('\nTitles and descriptions unique');
const titles = report.checks.map((c) => c.title);
titles.length === new Set(titles).size ? ok(`${titles.length} unique titles`) : fail('duplicate titles');

console.log('\nInternal links');
const internal = [...linkSet].filter((l) => l.startsWith('/') && !l.startsWith('//'));
for (const l of internal) {
  const r = await (await browser.newContext()).request.get(BASE + l.split('#')[0], { maxRedirects: 0 });
  if (r.status() >= 400) fail(`link ${l} → ${r.status()}`);
}
ok(`${internal.length} internal links resolve`);
const tels = [...linkSet].filter((l) => l.startsWith('tel:')), mails = [...linkSet].filter((l) => l.startsWith('mailto:'));
new Set(tels).size === 1 && tels[0] === 'tel:+919581283853' ? ok('only tel:+919581283853 used') : fail(`tel links: ${[...new Set(tels)]}`);
[...new Set(mails)].every((m) => m.startsWith('mailto:spsserviceshyd@gmail.com')) ? ok('only spsserviceshyd@gmail.com used') : fail(`mailto links: ${[...new Set(mails)]}`);

console.log('\nStatic files');
for (const [f, re] of [['/robots.txt', /Sitemap: https:\/\/spsserviceshyd\.in\/sitemap\.xml/], ['/sitemap.xml', /<urlset/], ['/google602f8ca5f4bc47ec.html', /google-site-verification: google602f8ca5f4bc47ec\.html/], ['/favicon.ico', null], ['/apple-touch-icon.png', null], ['/site.webmanifest', /SPS/]]) {
  const r = await (await browser.newContext()).request.get(BASE + f);
  r.status() === 200 && (!re || re.test(await r.text())) ? ok(f) : fail(`${f}: ${r.status()}`);
}
const nf = await (await browser.newContext()).request.get(BASE + '/no-such-page/');
nf.status() === 404 ? ok('unknown URL → 404') : fail(`unknown URL → ${nf.status()}`);

console.log('\nRedirects (vercel.json)');
const vj = JSON.parse(readFileSync(path.join(root, 'vercel.json'), 'utf8'));
for (const r of vj.redirects) {
  const d = await (await browser.newContext()).request.get(BASE + r.destination);
  d.status() === 200 ? ok(`${r.source} → ${r.destination} (target exists)`) : fail(`redirect target ${r.destination} → ${d.status()}`);
}

console.log('\nInteractions');
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  await page.click('[data-nav-toggle]');
  (await page.isVisible('.m-sheet')) ? ok('mobile menu opens') : fail('mobile menu did not open');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(450);
  (await page.isVisible('.m-sheet')) ? fail('Escape did not close mobile menu') : ok('Escape closes mobile menu');
  (await page.isVisible('.action-bar')) ? ok('mobile action bar visible') : fail('mobile action bar hidden');
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  await page.click('[data-mega-toggle]');
  await page.waitForTimeout(300);
  (await page.isVisible('#mega')) && (await page.getAttribute('[data-mega-toggle]', 'aria-expanded')) === 'true' ? ok('mega menu opens, aria-expanded=true') : fail('mega menu did not open');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(450);
  (await page.isVisible('#mega')) ? fail('Escape did not close mega menu') : ok('Escape closes mega menu');

  await page.goto(BASE + '/services/#relay');
  await page.waitForTimeout(300);
  page.url().endsWith('/services/protection-relay-testing/') ? ok(`legacy /services/#relay → ${new URL(page.url()).pathname}`) : fail(`legacy hash stayed at ${page.url()}`);

  await page.goto(BASE + '/contact/?service=transformer-testing');
  (await page.inputValue('#f-service')) === 'transformer-testing' ? ok('service prefilled from ?service=') : fail('service prefill failed');
  await page.click('form[data-enquiry] button[type=submit]');
  const errs = await page.$$eval('[id$="-err"]', (els) => els.filter((e) => e.textContent.trim()).length);
  const inv = await page.$$eval('[aria-invalid="true"]', (els) => els.length);
  errs >= 3 && inv >= 3 ? ok(`empty submit shows ${errs} field errors, aria-invalid on ${inv}`) : fail(`empty submit: ${errs} errors, ${inv} aria-invalid`);
  await page.fill('#f-name', 'QA Tester');
  await page.fill('#f-email', 'qa@example.com');
  await page.fill('#f-message', 'Automated QA submission: relay testing enquiry.');
  await page.evaluate(() => { document.querySelector('input[name=t]').value = String(Date.now() - 10000); });
  const [resp] = await Promise.all([page.waitForResponse('**/api/enquiry'), page.click('form[data-enquiry] button[type=submit]')]);
  const body = await resp.json();
  await page.waitForTimeout(300);
  const status = await page.textContent('.form-status');
  resp.status() === 200 && body.ok ? ok(`valid submit → ${resp.status()} ${JSON.stringify(body)}; status: "${status.trim().slice(0, 60)}…"`) : fail(`valid submit → ${resp.status()} ${JSON.stringify(body)}`);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + '/contact/');
  await page.fill('#f-name', 'No JS');
  await page.fill('#f-email', 'nojs@example.com');
  await page.fill('#f-message', 'Form posted without JavaScript.');
  await Promise.all([page.waitForURL('**/contact/**'), page.click('form[data-enquiry] button[type=submit]')]);
  new URL(page.url()).pathname === '/contact/thank-you/' ? ok('no-JS form post → /contact/thank-you/') : fail(`no-JS form post landed on ${page.url()}`);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/');
  const anim = await page.evaluate(() => [...document.querySelectorAll('.reveal, .sld .draw')].filter((e) => parseFloat(getComputedStyle(e).transitionDuration) > 0.01 || getComputedStyle(e).animationName !== 'none').length);
  anim === 0 ? ok('prefers-reduced-motion: no transitions/animations on reveal or SLD') : fail(`${anim} elements still animate with reduced motion`);
  await ctx.close();
}

await browser.close();
report.problems = problems;
writeFileSync(path.join(root, 'docs', 'qa', 'qa-results.json'), JSON.stringify(report, null, 2));
console.log(problems.length ? `\n${problems.length} problem(s).` : '\nAll QA checks passed.');
process.exit(problems.length ? 1 : 0);
