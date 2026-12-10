// Fact-coverage check on the built site (run `npm run build` first).
// 1. Every mandatory client term (blueprint §4) appears on its mapped page.
// 2. Old contacts, pending services and unconfirmed claims never appear.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' '));
const norm = (s) => s.toLowerCase().replace(/\s*&\s*/g, ' and ').replace(/[–—-]/g, '-').replace(/\s+/g, ' ');
const page = (p) => { const f = path.join(dist, p, p.endsWith('.html') ? '' : 'index.html'); return existsSync(f) ? readFileSync(f, 'utf8') : null; };

const S = (slug) => `services/${slug}/`;
const required = {
  [S('protection-relay-testing')]: ['Numerical relay testing', 'ABB', 'Hitachi', 'Siemens', 'GE', 'Schneider', 'SEL', 'Protection testing', 'Relay coordination', 'Setting recommendations', 'Relay testing', 'Secondary systems'],
  [S('substation-automation-scada')]: ['SAS', 'SCADA', 'Bay Control Units', 'IEC 61850', 'Edition 1', 'Edition 2', 'Modbus', 'DNP3.0', 'IEC 101', 'IEC 103', 'IEC 104'],
  [S('circuit-breaker-testing')]: ['ACB', 'VCB', 'SF6 circuit breakers', 'IR tests', 'CRM tests', 'Timer tests'],
  [S('transformer-testing')]: ['routine tests', 'Tan Delta', 'SFRA', 'DFRA', 'Partial Discharge', 'oil testing', 'Oil filtration'],
  [S('instrument-transformer-testing')]: ['CT', 'PT', 'Omicron CT Analyser'],
  [S('switchgear-testing-commissioning')]: ['LT and HT switchgear', 'testing and commissioning'],
  [S('substation-generator-equipment-testing')]: ['Switchyard equipment', 'Generator equipment', 'CRP', 'GRP', 'Substation Equipment Testing and Commissioning'],
  [S('electrical-measurement-diagnostics')]: ['Energy meters', 'All meters', 'Thermography', 'Harmonic analysis'],
  [S('customer-training')]: ['Equipment testing', 'Protection testing', 'SAS'],
  [S('power-system-studies')]: ['Relay coordination', 'Setting recommendations', 'Short circuit', 'Arc flash'],
  '': ['Electrical testing and commissioning', 'SAS', 'SCADA', 'Relay testing', 'Secondary systems', 'Omicron', 'Energy meters', '9581283853'.replace(/(\d{5})(\d{5})/, '95812 83853'), 'spsserviceshyd@gmail.com'],
  'contact/': ['95812 83853', 'spsserviceshyd@gmail.com'],
};

const allHtml = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) allHtml.push(p); } })(dist);

const forbidden = [
  [/9052269804|90522 69804/, 'old secondary phone'],
  [/relay@spsserviceshyd\.in/i, 'old email'],
  [/\b30\s+calibrated\b|calibrated (test )?instruments/i, 'unconfirmed calibration claim'],
  [/relay-supply-retrofitting|operation-maintenance-contracts|substation-engineering-design|lightning-protection-earthing/, 'pending service URL'],
  [/contact resistance measurement|dynamic contact resistance|frequency response analysis \(dfra\)|generator relay panel/i, 'invented CRM/DFRA/GRP expansion'],
  [/guarantee[sd]? (first|#1|top) (place|rank)/i, 'ranking guarantee'],
  [/whatsapp|wa\.me/i, 'WhatsApp CTA (number not confirmed)'],
];

let fails = 0;
const bad = (m) => { fails++; console.log(`  ✗ ${m}`); };
for (const [p, terms] of Object.entries(required)) {
  const html = page(p);
  if (!html) { bad(`/${p} missing`); continue; }
  const t = norm(text(html));
  const miss = terms.filter((x) => !t.includes(norm(x)));
  miss.length ? bad(`/${p}: missing ${miss.map((m) => `"${m}"`).join(', ')}`) : console.log(`  ✓ /${p} (${terms.length} terms)`);
}
for (const f of allHtml) {
  const html = readFileSync(f, 'utf8');
  for (const [re, why] of forbidden) if (re.test(html)) bad(`${path.relative(dist, f)}: ${why}`);
  if (!f.includes('google602f8ca5f4bc47ec') && (html.match(/<h1[\s>]/g) || []).length !== 1) bad(`${path.relative(dist, f)}: expected exactly one <h1>`);
}
if (!existsSync(path.join(dist, 'google602f8ca5f4bc47ec.html'))) bad('Search Console verification file missing');
console.log(fails ? `\n${fails} problem(s)` : `\nAll coverage checks passed (${allHtml.length} HTML files scanned).`);
process.exit(fails ? 1 : 0);
