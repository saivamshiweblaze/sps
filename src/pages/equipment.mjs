import { categories, photos } from '../data/equipment.mjs';
import { published, serviceUrl } from '../data/services.mjs';
import { page, esc, img, eyebrow, ctaBand, crumbs, breadcrumbNode } from '../templates/layout.mjs';

// Which published services use each item (derived from services.mjs `equipment`).
const usedBy = (n) => published.filter((s) => s.equipment.map(String).includes(String(n)));
const shortName = (s) => s.name.replace(' Testing', '').replace('Substation Automation (SAS) & SCADA', 'SAS & SCADA');

export default {
  path: '/testing-equipment/',
  active: 'equipment',
  title: 'Electrical Testing Equipment: Omicron CPC 100, CMC 356 | SPS',
  description:
    'Our testing equipment: Omicron CMC 356 and CPC 100, tan delta kit, sweep frequency analyser, circuit breaker analysers, Hi-Pot, injection kits and meters.',
  og: 'testing-equipment',
  ogTitle: 'Testing equipment',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Testing equipment', href: '/testing-equipment/' }];
    const cats = categories
      .map(
        (c) => `<section class="eq-cat reveal" aria-labelledby="${c.id}">
  <div class="eq-cat-head"><h2 id="${c.id}">${esc(c.title)}</h2></div>
  <div class="table-wrap"><table class="data-table stack eq-table">
    <thead><tr><th scope="col">Instrument</th><th scope="col">Rating / make</th><th scope="col">Used for</th></tr></thead>
    <tbody>${c.items
      .map((it) => {
        const uses = usedBy(it.n);
        return `<tr><th scope="row">${esc(it.name)}</th><td class="mono" data-label="Rating / make">${esc(it.spec) || '—'}</td><td class="uses" data-label="Used for">${
          uses.length ? uses.map((s) => `<a href="${serviceUrl(s.slug)}">${esc(shortName(s))}</a>`).join('') : '<span class="fine">General site testing</span>'
        }</td></tr>`;
      })
      .join('')}</tbody>
  </table></div>
</section>`,
      )
      .join('');

    const gallery = [photos.cmc356, photos.cpc100, photos.testPanel, photos.caseKit1, photos.caseKit2, photos.multimeters]
      .map((p) => `<li class="kit"><div class="kit-img">${img(p.key, { alt: p.alt, sizes: '(min-width: 760px) 33vw, 50vw' })}</div></li>`)
      .join('');

    const body = `
${crumbs(trail)}
<section class="page-head simple" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Testing equipment')}
      <h1 id="h1">Testing equipment</h1>
      <p class="lead">The instruments we use for relay, breaker, transformer, instrument transformer and diagnostic testing — including Omicron CMC 356 and CPC 100 test sets — each linked to the services it supports.</p>
    </div>
  </div>
</section>
<div class="wrap section" style="padding-top:0">
  <nav aria-label="Equipment categories" class="reveal" style="margin-bottom:clamp(40px,5vw,72px)"><ul class="tags">${categories.map((c) => `<li><a href="#${c.id}" style="text-decoration:none">${esc(c.title)}</a></li>`).join('')}</ul></nav>
  ${cats}
  <section class="eq-cat reveal" aria-labelledby="gallery">
    <div class="eq-cat-head"><h2 id="gallery">From our equipment</h2></div>
    <ul class="eq-gallery" role="list">${gallery}</ul>
    <p class="fine" style="margin-top:12px">Product photographs as published on the SPS website.</p>
  </section>
</div>
${ctaBand({ heading: 'Need a specific test performed?', text: 'Tell us the equipment and the test you need. We will confirm the instrument and approach.' })}
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail)] });
  },
};
