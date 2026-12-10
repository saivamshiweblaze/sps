import { company, leadership, purpose, facts, contact } from '../data/site.mjs';
import { page, esc, eyebrow, ctaBand, crumbs, breadcrumbNode, photo, icon } from '../templates/layout.mjs';

export default {
  path: '/about/',
  active: 'about',
  title: 'About SPS Engineering Solutions | Hyderabad',
  description:
    'SPS Engineering Solutions, Hyderabad: protection, substation automation and electrical testing and commissioning, led by an ex General Electric protection engineer.',
  og: 'about',
  ogTitle: 'About SPS Engineering Solutions',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'About', href: '/about/' }];
    const body = `
${crumbs(trail)}
<section class="page-head" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow(company.tagline)}
      <h1 id="h1">About ${esc(company.name)}</h1>
      <p class="lead">An electrical engineering company based in ${esc(company.city)}, focused on protection, substation automation and the testing and commissioning of electrical equipment from ${facts.voltageRange.from} to ${facts.voltageRange.to}.</p>
    </div>
    <div class="page-head-aside">${photo('photography/gis-420kv', { alt: 'Gas-insulated switchgear installation in an outdoor substation', cls: 'ph-4x5', sizes: '(min-width: 1024px) 33vw, 100vw', eager: true })}</div>
  </div>
</section>

<section class="section bg-white hairline-top" aria-labelledby="who">
  <div class="wrap split">
    <div class="split-body" style="grid-column:1 / span 6">
      ${eyebrow('Who we are', '01')}
      <h2 id="who">${esc(company.motto)}.</h2>
    </div>
    <div class="split-body reveal" style="grid-column:8 / -1">
      <dl class="plate">
        <div><dt class="label">Based in</dt><dd>${esc(company.city)}, ${esc(company.region)}, ${esc(company.country)}</dd></div>
        <div><dt class="label">Voltage range</dt><dd>${facts.voltageRange.from} to ${facts.voltageRange.to}; ${esc(facts.substations)}</dd></div>
        <div><dt class="label">Sectors</dt><dd>${esc(facts.sectorsLine)}</dd></div>
        <div><dt class="label">Reports</dt><dd>${esc(facts.reports)}</dd></div>
        <div><dt class="label">Studies</dt><dd>Power system studies in ${facts.studiesTool}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="purpose">
  <div class="wrap">
    <header class="sec-head">${eyebrow('Purpose', '02')}<h2 id="purpose">Mission, vision and direction</h2></header>
    <div class="purpose reveal">${purpose.map((p) => `<div id="${p.id}"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section bg-white hairline-top" aria-labelledby="leadership">
  <div class="wrap leader">
    <div class="leader-name reveal">
      ${eyebrow('Leadership', '03')}
      <h2 id="leadership" class="big">${esc(leadership.name)}</h2>
      <p class="label" style="margin-top:12px">${esc(leadership.role)}</p>
    </div>
    <div class="leader-body reveal">
      <dl class="plate">
        <div><dt class="label">Background</dt><dd>${esc(leadership.facts[0])}</dd></div>
        <div><dt class="label">Experience</dt><dd>${esc(leadership.facts[1])}</dd></div>
      </dl>
      <p style="margin-top:28px"><a class="link-arrow" href="${contact.email.href}">${icon.mail} ${esc(contact.email.display)}</a></p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="safety">
  <div class="wrap split">
    <div class="split-body" style="grid-column:1 / span 5">${eyebrow('Safety & quality', '04')}<h2 id="safety">Safety underscores every aspect of our operations.</h2></div>
    <div class="split-body prose reveal" style="grid-column:7 / -1">
      <p>Our mission commits us to a steadfast focus on safety, and our vision places it beneath every aspect of how we work — from the way a test is planned on site to the way results are recorded.</p>
      <p>${esc(facts.reports)}</p>
    </div>
  </div>
</section>
${ctaBand()}
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail), { '@type': 'AboutPage', name: `About ${company.name}`, url: 'https://spsserviceshyd.in/about/' }] });
  },
};
