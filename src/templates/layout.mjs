import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { company, contact, leadership, nav, navGroups, SITE_URL } from '../data/site.mjs';
import { published, serviceUrl } from '../data/services.mjs';

const manifest = JSON.parse(readFileSync(new URL('../../public/assets/img/images.json', import.meta.url), 'utf8'));
const credits = JSON.parse(readFileSync(new URL('../../source-photography/credits.json', import.meta.url), 'utf8'));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const IMG = '/assets/img/';
// Content hashes for cache-busting CSS/JS, so they can be cached as immutable.
const ver = (rel) => createHash('sha256').update(readFileSync(new URL(rel, import.meta.url))).digest('hex').slice(0, 10);
const V_CSS = ver('../styles/main.css');
const V_JS = ver('../scripts/main.js');

// ───────── Icons (inline, decorative) ─────────
const svg = (cls, d) => `<svg class="i ${cls}" viewBox="0 0 20 20" aria-hidden="true" focusable="false">${d}</svg>`;
export const icon = {
  arrow: svg('i-arrow', '<path d="M3.5 10h12M11 5.5l4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>'),
  chev: svg('i-chev', '<path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/>'),
  plus: svg('i-plus', '<path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="1.5"/>'),
  phone: svg('i-phone', '<path d="M6.6 2.8 8.2 6c.2.4.1.9-.2 1.2L6.8 8.4a9.6 9.6 0 0 0 4.8 4.8l1.2-1.2c.3-.3.8-.4 1.2-.2l3.2 1.6c.4.2.6.7.5 1.2l-.5 2.1c-.1.5-.6.8-1.1.8C8.8 17.2 2.8 11.2 2.5 3.9c0-.5.3-1 .8-1.1l2.1-.5c.5-.1 1 .1 1.2.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>'),
  mail: svg('i-mail', '<rect x="2.5" y="4.5" width="15" height="11" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m3 5.5 7 5.5 7-5.5" fill="none" stroke="currentColor" stroke-width="1.4"/>'),
};

// ───────── Images ─────────
export function img(key, { alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const m = manifest[key];
  if (!m) throw new Error(`Unknown image key: ${key}`);
  const w = m.widths[m.widths.length - 1];
  const h = Math.round((m.height * w) / m.width);
  const srcset = m.widths.map((x) => `${IMG}${key}-${x}.webp ${x}w`).join(', ');
  const loading = eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"';
  return `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}"><img src="${IMG}${m.fallback}" width="${w}" height="${h}" alt="${esc(alt)}" ${loading} decoding="async"${cls ? ` class="${cls}"` : ''}></picture>`;
}
export const imgMeta = (key) => manifest[key];

/** Credit line for third-party (Wikimedia Commons) photography; '' for SPS's own assets. */
export function credit(key) {
  const c = credits[key.replace(/^photography\//, '')];
  if (!c) return '';
  const lic = c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" rel="license noopener">${esc(c.license)}</a>` : esc(c.license);
  return `Illustrative photo · <a href="${esc(c.sourcePage)}" rel="noopener">${esc(c.author)}</a>, Wikimedia Commons · ${lic}`;
}
export const allCredits = () => credits;

export function photo(key, { alt = '', sizes = '100vw', cls = 'ph-4x3', eager = false } = {}) {
  const cr = credit(key);
  return `<figure class="${cls}"><div class="ph-frame">${img(key, { alt, sizes, eager })}</div>${cr ? `<figcaption>${cr}</figcaption>` : ''}</figure>`;
}

export function eyebrow(text, idx = '') {
  return `<p class="eyebrow label">${idx ? `<span class="idx">${esc(idx)}</span>` : ''}${esc(text)}</p>`;
}

// ───────── Structured data ─────────
export const ORG_ID = `${SITE_URL}/#organization`;
function orgNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: company.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/img/brand/sps-logo.png`,
    image: `${SITE_URL}/assets/og/default.png`,
    telephone: contact.phone.e164,
    email: contact.email.display,
    address: { '@type': 'PostalAddress', addressLocality: company.city, addressRegion: company.region, addressCountry: company.countryCode },
    employee: { '@type': 'Person', name: leadership.name, jobTitle: leadership.role },
    knowsAbout: published.map((s) => s.name),
  };
}
export function breadcrumbNode(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: `${SITE_URL}${t.href}` })),
  };
}

// ───────── Header / navigation ─────────
const groupServices = (g) => published.filter((s) => s.group === g);

function megaMenu() {
  const cols = navGroups
    .map(
      (g) => `<div class="mega-col"><h2 class="label">${esc(g.label)}</h2><ul>${groupServices(g.id)
        .map((s) => `<li><a href="${serviceUrl(s.slug)}">${esc(s.name)}<span>${esc(s.short)}</span></a></li>`)
        .join('')}</ul></div>`,
    )
    .join('');
  return `<div class="mega" id="mega" data-mega>
  <div class="wrap mega-inner">${cols}
    <div class="mega-aside"><p class="label">Not sure which service?</p><p>Tell us the equipment and voltage level — we will advise on the right tests.</p><a class="link-arrow" href="/services/">All services ${icon.arrow}</a></div>
  </div>
</div>`;
}

function mobileSheet() {
  const groups = navGroups
    .map((g) => `<h3 class="label">${esc(g.label)}</h3>${groupServices(g.id).map((s) => `<a href="${serviceUrl(s.slug)}">${esc(s.name)}</a>`).join('')}`)
    .join('');
  const links = nav.filter((l) => !l.mega).map((l) => `<a class="m-link" href="${l.href}">${esc(l.label)}</a>`).join('');
  return `<div class="m-sheet" id="m-sheet" data-msheet>
  <nav aria-label="Mobile">
    <details><summary>Services ${icon.plus}</summary><div class="m-group"><a href="/services/"><strong>All services</strong></a>${groups}</div></details>
    ${links}
  </nav>
  <div class="m-contact">
    <a class="btn btn-primary" href="/contact/#enquiry">Request a quote ${icon.arrow}</a>
    <a class="btn btn-line" href="${contact.phone.href}">${icon.phone} ${esc(contact.phone.display)}</a>
    <a class="btn btn-line" href="${contact.email.href}">${icon.mail} ${esc(contact.email.display)}</a>
  </div>
</div>`;
}

function header(active) {
  const items = nav
    .map((l) => {
      const cur = l.key === active ? ' aria-current="page"' : '';
      if (l.mega) {
        return `<li data-mega-item><a class="nav-a" href="${l.href}"${cur}>${esc(l.label)}</a><button class="mega-toggle" type="button" aria-expanded="false" aria-controls="mega" data-mega-toggle><span class="sr-only">Show services menu</span>${icon.chev}</button></li>`;
      }
      return `<li><a class="nav-a" href="${l.href}"${cur}>${esc(l.label)}</a></li>`;
    })
    .join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(company.name)}, home"><img src="/assets/img/brand/sps-logo.png" width="248" height="94" alt="${esc(company.name)}"></a>
    <nav class="primary-nav" aria-label="Primary"><ul class="nav-list">${items}</ul></nav>
    <div class="header-actions">
      <a class="header-phone" href="${contact.phone.href}" aria-label="Call ${esc(contact.phone.display)}"><span class="dot" aria-hidden="true"></span><span class="num">${esc(contact.phone.display)}</span><span class="sr-only">Call</span></a>
      <a class="btn btn-primary btn-sm" href="/contact/#enquiry">Request a quote</a>
    </div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="m-sheet" data-nav-toggle>Menu <span class="bars" aria-hidden="true"></span></button>
  </div>
  ${megaMenu()}
</header>
${mobileSheet()}`;
}

function footer() {
  const svcLinks = (g) => groupServices(g).map((s) => `<li><a href="${serviceUrl(s.slug)}">${esc(s.name)}</a></li>`).join('');
  const year = new Date().getFullYear();
  return `<footer class="site-footer on-dark">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="footer-logo" href="/"><img src="/assets/img/brand/sps-logo.png" width="248" height="94" alt="${esc(company.name)}" loading="lazy"></a>
      <p>Electrical testing and commissioning, protection and substation automation. ${esc(company.city)}, ${esc(company.country)}.</p>
      <ul class="footer-col">
        <li><a href="${contact.phone.href}">${esc(contact.phone.display)}</a></li>
        <li><a href="${contact.email.href}">${esc(contact.email.display)}</a></li>
      </ul>
    </div>
    <div class="footer-col"><h2 class="footer-h label">Testing &amp; commissioning</h2><ul>${svcLinks('testing')}</ul></div>
    <div class="footer-col"><h2 class="footer-h label">Protection &amp; engineering</h2><ul>${svcLinks('protection')}${svcLinks('engineering')}</ul></div>
    <div class="footer-col"><h2 class="footer-h label">Company</h2><ul>
      <li><a href="/services/">All services</a></li>
      <li><a href="/testing-equipment/">Testing equipment</a></li>
      <li><a href="/industries/">Industries</a></li>
      <li><a href="/customers/">Customers</a></li>
      <li><a href="/about/">About</a></li>
      <li><a href="/contact/">Contact</a></li>
    </ul></div>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${year} ${esc(company.name)}. All rights reserved.</p>
    <ul><li><a href="/privacy/">Privacy</a></li><li><a href="/credits/">Image &amp; font credits</a></li></ul>
  </div>
</footer>
<nav class="action-bar" aria-label="Quick contact">
  <a href="${contact.phone.href}">${icon.phone} Call</a>
  <a href="${contact.email.href}">${icon.mail} Email</a>
  <a class="primary" href="/contact/#enquiry">Request a quote</a>
</nav>`;
}

/**
 * Full HTML document.
 * opts: path, title, description, active, body, schema (array of JSON-LD nodes),
 *       og (og image path under /assets/og/), noindex
 */
export function page({ path, title, description, active = '', body, schema = [], og = 'default', noindex = false, file }) {
  const canonical = `${SITE_URL}${path}`;
  const ogUrl = `${SITE_URL}/assets/og/${og}.png`;
  const graph = { '@context': 'https://schema.org', '@graph': [orgNode(), ...schema] };
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
${file ? '' : `<link rel="canonical" href="${canonical}">`}
<link rel="preload" href="/assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=${V_CSS}">
<meta name="theme-color" content="#11291a">
<meta name="geo.region" content="IN-TG">
<meta name="geo.placename" content="${esc(company.city)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">
<meta property="og:site_name" content="${esc(company.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
<script src="/assets/js/main.js?v=${V_JS}" defer></script>
</head>
<body data-page="${esc(active)}">
${header(active)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>
`;
}

/** Breadcrumb trail markup (visual); pair with breadcrumbNode() for JSON-LD. */
export function crumbs(trail) {
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${trail
    .map((t, i) => (i === trail.length - 1 ? `<li><span aria-current="page">${esc(t.name)}</span></li>` : `<li><a href="${t.href}">${esc(t.name)}</a></li>`))
    .join('')}</ol></nav>`;
}

/** Shared contact band closing most pages. `service` pre-selects the enquiry form. */
export function ctaBand({ heading = 'Discuss your testing or commissioning requirement', text = 'Tell us the equipment, voltage level and site. We will come back with scope and next steps.', service = '' } = {}) {
  const q = service ? `?service=${encodeURIComponent(service)}` : '';
  return `<section class="cta-band on-dark section-tight" aria-labelledby="cta-h">
  <div class="wrap cta-grid">
    <div class="cta-copy">
      ${eyebrow('Contact')}
      <h2 id="cta-h">${esc(heading)}</h2>
      <p class="lead" style="margin-top:20px">${esc(text)}</p>
      <div class="btn-row" style="margin-top:28px"><a class="btn btn-primary" href="/contact/${q}#enquiry">Request a quote ${icon.arrow}</a></div>
    </div>
    <div class="cta-lines">
      <a class="cta-line" href="${contact.phone.href}"><span class="label">Phone</span><span class="v">${esc(contact.phone.display)}</span></a>
      <a class="cta-line" href="${contact.email.href}"><span class="label">Email</span><span class="v">${esc(contact.email.display)}</span></a>
    </div>
  </div>
</section>`;
}
