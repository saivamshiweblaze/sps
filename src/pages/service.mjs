// One module renders every published service page from src/data/services.mjs.
import { contact, SITE_URL } from '../data/site.mjs';
import { published, relatedOf, serviceUrl, isPublished } from '../data/services.mjs';
import { items as equipment, categories } from '../data/equipment.mjs';
import { page, esc, icon, photo, eyebrow, ctaBand, crumbs, breadcrumbNode, ORG_ID } from '../templates/layout.mjs';
import { sld, drawingSheet, panelDiagram } from '../templates/components.mjs';

const catOf = (n) => categories.find((c) => c.items.some((i) => String(i.n) === String(n)));

function section(sec) {
  const head = `<h2 id="${sec.id}">${esc(sec.h2)}</h2>${sec.intro ? `<p class="intro">${esc(sec.intro)}</p>` : ''}`;
  if (sec.type === 'list') return `${head}<ul class="ticks">${sec.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (sec.type === 'prose') return `${head}<div class="prose">${sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
  if (sec.type === 'table')
    return `${head}<div class="table-wrap"><table class="data-table stack"><thead><tr>${sec.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.rows
      .map((r) => `<tr><th scope="row">${esc(r[0])}</th><td data-label="${esc(sec.head[1])}">${esc(r[1])}</td></tr>`)
      .join('')}</tbody></table></div>`;
  if (sec.type === 'steps')
    return `${head}<ol class="steps">${sec.items.map(([t, d]) => `<li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>`;
  throw new Error(`Unknown section type ${sec.type}`);
}

function render(s) {
  const url = serviceUrl(s.slug);
  const trail = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services/' },
    { name: s.name, href: url },
  ];
  const blocks = [];

  blocks.push({
    id: 'scope',
    label: 'Scope',
    html: `<h2 id="scope">Scope</h2><ol class="scope">${s.scope.map((x) => `<li><span class="term">${esc(x.term)}</span><span class="desc">${esc(x.text)}</span></li>`).join('')}</ol>`,
  });

  if (s.matrix) {
    const m = s.matrix;
    blocks.push({
      id: 'matrix',
      label: 'Breakers & tests',
      html: `<h2 id="matrix">${esc(m.h2)}</h2><div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Breaker type</th>${m.cols.map((c) => `<th scope="col" class="c">${esc(c)}</th>`).join('')}</tr></thead><tbody>${m.rows
        .map((r) => `<tr><th scope="row">${esc(r)}</th>${m.cols.map(() => '<td class="c"><span class="yes" aria-label="Included">●</span></td>').join('')}</tr>`)
        .join('')}</tbody></table></div>`,
    });
  }

  if (s.protocols) {
    blocks.push({
      id: 'protocols',
      label: 'Protocols',
      html: `<h2 id="protocols">Communication standards and protocols</h2><p class="intro">Our engineers work with these standards across SAS, SCADA and protection integration.</p><div class="table-wrap"><table class="data-table stack"><thead><tr><th scope="col">Standard / protocol</th><th scope="col">Typical role</th></tr></thead><tbody>${s.protocols
        .map(([p, r]) => `<tr><th scope="row" class="mono">${esc(p)}</th><td data-label="Role">${esc(r)}</td></tr>`)
        .join('')}</tbody></table></div>`,
    });
  }

  if (s.flow) {
    blocks.push({
      id: 'flow',
      label: 'How studies connect',
      html: `<h2 id="flow">From study to site</h2><ol class="flow">${s.flow
        .map(([t, d], i) => `<li${i === s.flow.length - 1 ? ' class="ext"' : ''}><p class="label">${String(i + 1).padStart(2, '0')}</p><p class="t">${esc(t)}</p><p class="d">${esc(d)}</p></li>`)
        .join('')}</ol>`,
    });
  }

  if (s.panel) {
    blocks.push({
      id: 'panel',
      label: 'Panel compartments',
      html: `<h2 id="panel">What commissioning covers, compartment by compartment</h2>
<div class="split" style="align-items:center">
  <div class="split-media">${panelDiagram()}</div>
  <div class="split-body">
    <ol class="scope scope-stack">
      <li><span class="term">01 · Relay &amp; metering</span><span class="desc">Protection relays, meters and control — see <a href="${serviceUrl('protection-relay-testing')}">relay testing</a> and <a href="${serviceUrl('electrical-measurement-diagnostics')}">meter testing</a>.</span></li>
      <li><span class="term">02 · Breaker</span><span class="desc">ACB or VCB — see <a href="${serviceUrl('circuit-breaker-testing')}">circuit breaker testing</a>.</span></li>
      <li><span class="term">03 · Cable &amp; CT/PT</span><span class="desc">Terminations and instrument transformers — see <a href="${serviceUrl('instrument-transformer-testing')}">CT &amp; PT testing</a>.</span></li>
      <li><span class="term">04 · Busbar</span><span class="desc">Busbar insulation and continuity before energisation.</span></li>
    </ol>
  </div>
</div>`,
    });
  }

  s.sections.forEach((sec) => blocks.push({ id: sec.id, label: sec.h2.length > 30 ? sec.h2.split(/[,:(—]/)[0].trim() : sec.h2, html: section(sec) }));

  if (s.image) {
    blocks.push({ id: 'photo', label: '', html: photo(s.image.key, { alt: s.image.alt, cls: s.image.natural ? '' : 'ph-16x9', sizes: '(min-width: 1024px) 70vw, 100vw' }) });
  }

  if (s.equipment.length) {
    blocks.push({
      id: 'equipment',
      label: 'Test equipment',
      html: `<h2 id="equipment">Test equipment used</h2><p class="intro">From our own equipment list. Ratings and makes are as listed by SPS.</p><ul class="equip-list">${s.equipment
        .map((n) => {
          const e = equipment[n];
          const cat = catOf(n);
          return `<li><a href="/testing-equipment/#${cat.id}"><span>${esc(e.name)}</span><span class="s">${esc(e.spec)}</span></a></li>`;
        })
        .join('')}</ul>`,
    });
  }

  if (s.faqs.length) {
    blocks.push({
      id: 'faq',
      label: 'FAQ',
      html: `<h2 id="faq">Questions</h2><div class="faq">${s.faqs
        .map((f) => `<details><summary>${esc(f.q)}${icon.plus}</summary><div class="a"><p>${esc(f.a)}</p></div></details>`)
        .join('')}</div>`,
    });
  }

  const rel = relatedOf(s);
  blocks.push({
    id: 'related',
    label: 'Related services',
    html: `<h2 id="related">Related services</h2><ul class="related">${rel
      .map((r) => `<li><a href="${serviceUrl(r.slug)}"><span class="t">${esc(r.name)}</span><span class="d">${esc(r.short)}</span></a></li>`)
      .join('')}</ul>`,
  });

  const toc = blocks.filter((b) => b.label).map((b) => `<a href="#${b.id}">${esc(b.label)}</a>`).join('');

  const body = `
${crumbs(trail)}
<section class="page-head" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow(s.eyebrow)}
      <h1 id="h1">${esc(s.h1)}</h1>
      <p class="lead">${esc(s.lead)}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/?service=${s.slug}#enquiry">Request a quote ${icon.arrow}</a>
        <a class="btn btn-line" href="${contact.phone.href}">${icon.phone} ${esc(contact.phone.display)}</a>
      </div>
    </div>
    <div class="page-head-aside" aria-hidden="false">
      ${drawingSheet(sld({ hl: s.sld, title: `Feeder bay single line, highlighting ${s.name}` }), { subject: s.name })}
    </div>
  </div>
</section>
<div class="wrap svc-layout section" style="padding-top:clamp(24px,3vw,48px)">
  <aside class="svc-toc" aria-label="On this page"><nav><p class="label" style="margin-bottom:12px">On this page</p>${toc}</nav></aside>
  <div class="svc-main">${blocks.map((b) => `<section class="svc-block reveal" ${b.label ? `aria-labelledby="${b.id}"` : 'aria-label="Photograph"'}>${b.html}</section>`).join('')}</div>
</div>
${ctaBand({ heading: `Discuss your ${s.name} requirement`, service: s.slug })}
`;

  const schema = [
    breadcrumbNode(trail),
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${url}#service`,
      name: s.h1,
      serviceType: s.name,
      description: s.description,
      url: `${SITE_URL}${url}`,
      provider: { '@id': ORG_ID },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: `${s.name} scope`, itemListElement: s.scope.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.term } })) },
    },
  ];
  if (s.faqs.length) {
    schema.push({ '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }
  return page({ path: url, title: s.title, description: s.description, active: 'services', body, schema, og: `service-${s.slug}` });
}

export const servicePages = published.map((s) => ({ path: serviceUrl(s.slug), og: `service-${s.slug}`, title: s.title, ogTitle: s.h1, ogKicker: s.eyebrow, render: () => render(s) }));
export { isPublished };
