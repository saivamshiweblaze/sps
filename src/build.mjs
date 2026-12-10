// Static site build: renders every page to dist/, copies public assets, CSS and JS,
// and writes sitemap.xml, robots.txt and site.webmanifest. Zero runtime dependencies.
import { mkdirSync, rmSync, writeFileSync, cpSync, existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, company } from './data/site.mjs';
import { pages } from './pages/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

if (!existsSync(path.join(root, 'public/assets/img/images.json'))) {
  console.error('Missing public/assets/img/images.json: run `npm run images` first.');
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
cpSync(path.join(root, 'public'), dist, { recursive: true });
mkdirSync(path.join(dist, 'assets/css'), { recursive: true });
mkdirSync(path.join(dist, 'assets/js'), { recursive: true });
copyFileSync(path.join(root, 'src/styles/main.css'), path.join(dist, 'assets/css/main.css'));
copyFileSync(path.join(root, 'src/scripts/main.js'), path.join(dist, 'assets/js/main.js'));

// Google Search Console ownership file from the live site (must stay at the web root).
copyFileSync(path.join(root, 'source-original/archive/google602f8ca5f4bc47ec.html'), path.join(dist, 'google602f8ca5f4bc47ec.html'));
copyFileSync(path.join(dist, 'assets/img/brand/favicon.ico'), path.join(dist, 'favicon.ico'));

const seen = new Map();
for (const p of pages) {
  const file = p.file ? path.join(dist, p.file) : path.join(dist, p.path, 'index.html');
  const html = p.render();
  // Guard: unique titles and descriptions across indexable pages.
  for (const [k, v] of [['title', html.match(/<title>(.*?)<\/title>/)?.[1]], ['description', html.match(/name="description" content="(.*?)"/)?.[1]]]) {
    const key = `${k}:${v}`;
    if (seen.has(key)) throw new Error(`Duplicate ${k} on ${p.path} and ${seen.get(key)}: ${v}`);
    seen.set(key, p.path || p.file);
  }
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`built ${path.relative(root, file)}`);
}

const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.file && !p.noindex);
const urls = indexable.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`);
writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(
  path.join(dist, 'site.webmanifest'),
  JSON.stringify({ name: company.name, short_name: 'SPS', start_url: '/', display: 'browser', background_color: '#f7f5ef', theme_color: '#11291a', icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }, null, 1),
);
console.log(`built sitemap.xml (${urls.length} URLs), robots.txt, site.webmanifest`);
