// Generates 1200×630 Open Graph images for every page (public/assets/og/<og>.png)
// and the 180×180 apple-touch-icon. Run after changing page titles: `npm run og`.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/pages/index.mjs';
import { contact } from '../src/data/site.mjs';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('@playwright/test')); } catch {
  ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), '@playwright', 'test')));
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/assets/og');
mkdirSync(out, { recursive: true });
const b64 = (p) => readFileSync(path.join(root, p)).toString('base64');
const font = b64('public/assets/fonts/archivo-var.woff2');
const mono = b64('public/assets/fonts/plex-mono-500.woff2');
const logo = b64('public/assets/img/brand/sps-logo.png');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = (kicker, title) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#11291a;color:#f7f5ef;font-family:A;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(247,245,239,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(247,245,239,.06) 1px,transparent 1px);background-size:40px 40px}
.plate{position:absolute;left:72px;top:64px;background:#fff;padding:14px 18px}
.plate img{width:170px;display:block}
.k{position:absolute;left:72px;top:250px;font-family:M;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#8ccf45}
h1{position:absolute;left:72px;right:120px;top:300px;font-size:68px;line-height:1.02;font-weight:600;font-stretch:110%;letter-spacing:-.03em}
.f{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;font-family:M;font-size:22px;color:rgba(247,245,239,.78);border-top:1px solid rgba(247,245,239,.2);padding-top:20px}
.dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#c8201a;margin-right:10px}
.bus{position:absolute;right:72px;top:88px;width:360px;height:4px;background:#f7f5ef;opacity:.85}
.drop{position:absolute;right:252px;top:92px;width:2px;height:120px;background:#f7f5ef;opacity:.85}
.cb{position:absolute;right:238px;top:140px;width:30px;height:30px;border:2px solid #8ccf45;background:#11291a}
</style></head><body><div class="grid"></div><div class="bus"></div><div class="drop"></div><div class="cb"></div>
<div class="plate"><img src="data:image/png;base64,${logo}"></div>
<p class="k">${esc(kicker)}</p><h1>${esc(title)}</h1>
<div class="f"><span>spsserviceshyd.in</span><span><span class="dot"></span>${esc(contact.phone.display)}</span></div></body></html>`;

const jobs = new Map();
jobs.set('default', ['SPS Engineering Solutions', 'Electrical testing & commissioning, Hyderabad']);
for (const p of pages) {
  if (!p.og || jobs.has(p.og)) continue;
  jobs.set(p.og, [p.ogKicker || 'SPS Engineering Solutions', p.ogTitle || 'Electrical testing and commissioning, from relay to switchyard']);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, [k, t]] of jobs) {
  await page.setContent(html(k, t), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `${name}.png`) });
  console.log(`og/${name}.png`);
}
// apple-touch-icon: logo centred on white
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<body style="margin:0;width:180px;height:180px;background:#fff;display:grid;place-items:center"><img style="width:150px" src="data:image/png;base64,${logo}"></body>`);
await icon.screenshot({ path: path.join(root, 'public/apple-touch-icon.png') });
await browser.close();
console.log('apple-touch-icon.png');
