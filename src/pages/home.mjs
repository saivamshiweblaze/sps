import { company, contact, leadership, facts, navGroups, SITE_URL } from '../data/site.mjs';
import { published, bySlug, serviceUrl } from '../data/services.mjs';
import { customers } from '../data/customers.mjs';
import { industries } from '../data/industries.mjs';
import { photos } from '../data/equipment.mjs';
import { page, esc, icon, img, photo, eyebrow, ctaBand, credit } from '../templates/layout.mjs';
import { sld, drawingSheet } from '../templates/components.mjs';

// Hero legend: each service mapped to the bay element it acts on.
const legend = [
  ['protection-relay-testing', 'relay'],
  ['substation-automation-scada', 'bcu'],
  ['circuit-breaker-testing', 'cb'],
  ['transformer-testing', 'tr'],
  ['instrument-transformer-testing', 'ct'],
  ['switchgear-testing-commissioning', 'lt'],
  ['substation-generator-equipment-testing', 'gen'],
  ['electrical-measurement-diagnostics', 'meter'],
  ['power-system-studies', ''],
  ['customer-training', ''],
];
const legendShort = {
  'protection-relay-testing': 'Protection relays',
  'substation-automation-scada': 'SAS & SCADA',
  'circuit-breaker-testing': 'Circuit breakers',
  'transformer-testing': 'Transformers',
  'instrument-transformer-testing': 'CT & PT',
  'switchgear-testing-commissioning': 'LT & HT switchgear',
  'substation-generator-equipment-testing': 'Switchyard & generator',
  'electrical-measurement-diagnostics': 'Meters & diagnostics',
  'power-system-studies': 'Power system studies',
  'customer-training': 'Customer training',
};

export function logoGrid(list = customers) {
  return `<ul class="logos" role="list">${list
    .map((c) => {
      const im = c.svg
        ? `<img src="/assets/img/${c.svg}" width="${c.w}" height="${c.h}" alt="${esc(c.name)}" loading="lazy" decoding="async">`
        : img(c.key, { alt: c.name, sizes: '170px' });
      return `<li${c.tall ? ' class="scale-up"' : ''}>${im}</li>`;
    })
    .join('')}</ul>`;
}

export default {
  path: '/',
  active: 'home',
  title: 'Electrical Testing & Commissioning, Hyderabad | SPS Engineering',
  description:
    'Protection relay testing, SAS & SCADA, and substation equipment testing and commissioning from 400 V to 765 kV. SPS Engineering Solutions, Hyderabad.',
  og: 'home',
  render() {
    const tags = {};
    legend.forEach(([, el], i) => { if (el) tags[el] = String(i + 1).padStart(2, '0'); });

    const legendHtml = legend
      .map(([slug, el], i) => `<li><a href="${serviceUrl(slug)}"${el ? ` data-k="${el}"` : ''}><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(legendShort[slug])}</span>${icon.arrow}</a></li>`)
      .join('');

    const schedule = navGroups
      .map((grp) => {
        const list = published.filter((s) => s.group === grp.id);
        return `<div class="schedule-group g-${grp.id} reveal">
  <h3>${esc(grp.label)} <span class="label">${String(list.length).padStart(2, '0')}</span></h3>
  <ul>${list
    .map((s) => `<li><a href="${serviceUrl(s.slug)}"><span class="n">${String(published.indexOf(s) + 1).padStart(2, '0')}</span><span class="t">${esc(s.name)}</span>${icon.arrow}<span class="d">${esc(s.short)}</span></a></li>`)
    .join('')}</ul>
</div>`;
      })
      .join('');

    const relay = bySlug['protection-relay-testing'];
    const sas = bySlug['substation-automation-scada'];
    const kits = [
      [photos.cmc356, 'Three-phase relay test set', 'OMICRON CMC 356'],
      [photos.cpc100, 'Primary & multifunction test kit', 'OMICRON CPC 100 · CP TD1'],
      [photos.caseKit2, 'Portable field test instruments', 'Breaker, winding & ratio testing'],
      [photos.multimeters, 'Multimeters', 'Fluke'],
    ];

    const body = `
<section class="hero" aria-labelledby="hero-h">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${eyebrow(`${company.city}, India — ${company.tagline}`)}
      <h1 id="hero-h">Electrical testing and commissioning, <em>from relay to switchyard.</em></h1>
      <p class="lead">${esc(company.name)} tests and commissions protection relays, substation automation and SCADA, and substation equipment from ${facts.voltageRange.from} to ${facts.voltageRange.to} — for power generation, transmission, distribution and industry.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/#enquiry">Request a quote ${icon.arrow}</a>
        <a class="btn btn-line" href="${contact.phone.href}">${icon.phone} ${esc(contact.phone.display)}</a>
      </div>
      <dl class="spec-rail">
        <div><dt class="label">Voltage range</dt><dd>${facts.voltageRange.from} – ${facts.voltageRange.to}</dd></div>
        <div><dt class="label">Substations</dt><dd>AIS &amp; GIS</dd></div>
        <div><dt class="label">IEC 61850</dt><dd>Edition 1 &amp; 2</dd></div>
        <div><dt class="label">Leadership</dt><dd>Ex General Electric</dd></div>
      </dl>
    </div>
    <div class="hero-bay bay">
      ${drawingSheet(sld({ tags }))}
      <h2 class="sr-only">Services by equipment</h2>
      <ol class="bay-legend">${legendHtml}</ol>
    </div>
  </div>
</section>

<section class="band" aria-labelledby="band-h">
  <div class="band-media">${img('photography/aerial-breaker-bay', { alt: '', sizes: '100vw' })}</div>
  <p class="credit">${credit('photography/aerial-breaker-bay')}</p>
  <div class="wrap">
    ${eyebrow('Secondary systems · Primary equipment')}
    <h2 id="band-h">From secondary systems to primary equipment — tested, commissioned and documented.</h2>
    <div class="vscale" aria-label="Voltage range ${facts.voltageRange.from} to ${facts.voltageRange.to}">
      <ol><li class="end">${facts.voltageRange.from}</li><li>11 kV</li><li>33 kV</li><li>132 kV</li><li>220 kV</li><li class="end">${facts.voltageRange.to}</li></ol>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="svc-h">
  <div class="wrap">
    <header class="sec-head">
      ${eyebrow('Services', '01')}
      <h2 id="svc-h">What we test and commission</h2>
      <p class="lead">Each service has its own page with scope, supported makes and protocols, and the test equipment used.</p>
    </header>
    <div class="schedule">${schedule}</div>
  </div>
</section>

<section class="section bg-white hairline-top" aria-labelledby="pa-h">
  <div class="wrap split">
    <div class="split-media reveal">${photo(relay.image.key, { alt: relay.image.alt, cls: 'ph-4x5', sizes: '(min-width: 900px) 45vw, 100vw' })}</div>
    <div class="split-body reveal">
      ${eyebrow('Protection & automation', '02')}
      <h2 id="pa-h">Relay testing and SAS, led from the protection field.</h2>
      <p class="lead" style="margin:20px 0 32px">Numerical relay testing, relay coordination and setting recommendations; Substation Automation Systems, SCADA and Bay Control Units — the secondary systems that decide how a substation behaves.</p>
      <dl class="plate">
        <div><dt class="label">Relay makes</dt><dd><ul class="tags">${relay.makes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></dd></div>
        <div><dt class="label">Protocols</dt><dd><ul class="tags">${['IEC 61850 Ed 1', 'IEC 61850 Ed 2', 'Modbus', 'DNP3.0', 'IEC 101', 'IEC 103', 'IEC 104'].map((m) => `<li>${m}</li>`).join('')}</ul></dd></div>
        <div><dt class="label">Relay test set</dt><dd>OMICRON CMC 356, three-phase numerical secondary injection</dd></div>
        <div><dt class="label">SAS scope</dt><dd>SAS · SCADA · Bay Control Units · Gateway to Load Dispatch Centre</dd></div>
      </dl>
      <div class="btn-row" style="margin-top:32px">
        <a class="link-arrow" href="${serviceUrl(relay.slug)}">Protection relay testing ${icon.arrow}</a>
        <a class="link-arrow" href="${serviceUrl(sas.slug)}">SAS &amp; SCADA ${icon.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="eq-h">
  <div class="wrap">
    <header class="sec-head">
      ${eyebrow('Testing equipment', '03')}
      <h2 id="eq-h">Our own test equipment, matched to each service</h2>
      <a class="sec-link link-arrow" href="/testing-equipment/">Full equipment list ${icon.arrow}</a>
    </header>
    <ul class="kit-row reveal" role="list">${kits
      .map(([p, t, s]) => `<li class="kit"><div class="kit-img">${img(p.key, { alt: p.alt, sizes: '(min-width: 900px) 25vw, 50vw' })}</div><div class="kit-cap"><p class="t">${esc(t)}</p><p class="s mono">${esc(s)}</p></div></li>`)
      .join('')}</ul>
  </div>
</section>

<section class="section bg-white hairline-top" aria-labelledby="ind-h">
  <div class="wrap">
    <header class="sec-head">
      ${eyebrow('Industries', '04')}
      <h2 id="ind-h">Utilities, power plants and heavy industry</h2>
      <a class="sec-link link-arrow" href="/industries/">Industries we serve ${icon.arrow}</a>
    </header>
    <ol class="ind-list reveal">${industries.map((d, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${esc(d.name)}</span></li>`).join('')}</ol>
    <div style="margin-top:clamp(56px,7vw,96px)">
      <header class="sec-head" style="margin-bottom:32px">
        ${eyebrow('Customers', '05')}
        <h2>Organisations we have worked with</h2>
        <a class="sec-link link-arrow" href="/customers/">All customers ${icon.arrow}</a>
      </header>
      <div class="reveal">${logoGrid(customers.filter((c) => !c.verify).slice(0, 12))}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="lead-h">
  <div class="wrap leader">
    <div class="leader-name reveal">
      ${eyebrow('Leadership', '06')}
      <h2 id="lead-h" class="sr-only">Leadership</h2>
      <p class="big">${esc(leadership.name)}</p>
      <p class="label" style="margin-top:12px">${esc(leadership.role)}</p>
    </div>
    <div class="leader-body reveal">
      <dl class="plate">
        ${leadership.facts.map((f, i) => `<div><dt class="label">${i ? 'Experience' : 'Background'}</dt><dd>${esc(f)}</dd></div>`).join('')}
        <div><dt class="label">Reporting</dt><dd>${esc(facts.reports)}</dd></div>
      </dl>
      <p style="margin-top:28px"><a class="link-arrow" href="/about/">About SPS Engineering Solutions ${icon.arrow}</a></p>
    </div>
  </div>
</section>

${ctaBand()}
`;
    return page({
      ...this,
      body,
      schema: [{ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: company.name, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#organization` } }],
    });
  },
};
