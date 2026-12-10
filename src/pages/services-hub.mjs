import { navGroups, SITE_URL } from '../data/site.mjs';
import { published, serviceUrl } from '../data/services.mjs';
import { page, esc, icon, eyebrow, ctaBand, crumbs, breadcrumbNode } from '../templates/layout.mjs';

const groupIntro = {
  testing: 'Primary equipment and panels, tested and commissioned from 400 V to 765 kV.',
  protection: 'The secondary systems that decide how a substation behaves: protection relays, SAS and SCADA.',
  engineering: 'Studies that set the protection, and training that keeps your team current.',
};

export default {
  path: '/services/',
  active: 'services',
  title: 'Electrical Testing & Commissioning Services | SPS Engineering',
  description:
    'Relay testing, substation automation (SAS) and SCADA, circuit breaker, transformer, CT/PT and switchgear testing, power system studies and customer training.',
  og: 'services',
  ogTitle: 'Electrical testing & commissioning services',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }];
    let n = 0;
    const groups = navGroups
      .map((g) => {
        const list = published.filter((s) => s.group === g.id);
        return `<section class="hub-group" aria-labelledby="g-${g.id}">
  <div class="hub-group-head"><h2 id="g-${g.id}">${esc(g.label)}</h2><p>${esc(groupIntro[g.id])}</p></div>
  <ul class="hub-rows">${list
    .map((s) => {
      n += 1;
      const keys = s.scope.slice(0, 5).map((x) => `<span>${esc(x.term)}</span>`).join('');
      return `<li><a href="${serviceUrl(s.slug)}"><span class="n">${String(n).padStart(2, '0')}</span><span class="t">${esc(s.name)}</span><span class="d">${esc(s.lead.split(' — ')[0].replace(/\.$/, ''))}.</span>${icon.arrow}<span class="k" aria-hidden="true">${keys}</span></a></li>`;
    })
    .join('')}</ul>
</section>`;
      })
      .join('');

    const body = `
${crumbs(trail)}
<section class="page-head simple" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Services')}
      <h1 id="h1">Electrical testing, commissioning and engineering services</h1>
      <p class="lead">Substation equipment testing and commissioning, protection relay testing, Substation Automation Systems and SCADA, power system studies and training — for power generation, transmission, distribution and industry.</p>
    </div>
  </div>
</section>
<div class="wrap section" style="padding-top:0">${groups}</div>
${ctaBand({ heading: 'Not sure which service you need?', text: 'Tell us the equipment, its voltage level and what you are trying to achieve. We will recommend the right tests.' })}
`;
    const schema = [
      breadcrumbNode(trail),
      { '@type': 'ItemList', itemListElement: published.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${serviceUrl(s.slug)}`, name: s.name })) },
    ];
    return page({ ...this, body, schema });
  },
};
