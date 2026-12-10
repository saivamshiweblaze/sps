import { industries } from '../data/industries.mjs';
import { bySlug, serviceUrl, isPublished } from '../data/services.mjs';
import { facts } from '../data/site.mjs';
import { page, esc, eyebrow, ctaBand, crumbs, breadcrumbNode, photo } from '../templates/layout.mjs';

export default {
  path: '/industries/',
  active: 'industries',
  title: 'Industries We Serve: Power, Utilities & Heavy Industry | SPS',
  description:
    'Electrical testing and commissioning for power generation, transmission and distribution utilities, and steel, cement, sugar and refinery plants.',
  og: 'industries',
  ogTitle: 'Industries we serve',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Industries', href: '/industries/' }];
    const rows = industries
      .map(
        (d, i) => `<li class="ind-row reveal">
  <span class="n">${String(i + 1).padStart(2, '0')}</span>
  <h2 id="${d.id}">${esc(d.name)}</h2>
  <p>${esc(d.text)}</p>
  <ul aria-label="Relevant services for ${esc(d.name)}">${d.services
    .map((slug) => bySlug[slug])
    .filter((s) => s && isPublished(s))
    .map((s) => `<li><a href="${serviceUrl(s.slug)}">${esc(s.name)}</a></li>`)
    .join('')}</ul>
</li>`,
      )
      .join('');
    const body = `
${crumbs(trail)}
<section class="page-head" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Industries')}
      <h1 id="h1">Industries we serve</h1>
      <p class="lead">${esc(facts.sectorsLine)} Our operation and maintenance work has included cement, sugar and steel plants, refineries and power plants.</p>
    </div>
    <div class="page-head-aside">${photo('photography/transmission-sunset', { alt: 'Transmission line towers at dusk', cls: 'ph-4x3', sizes: '(min-width: 1024px) 33vw, 100vw', eager: true })}</div>
  </div>
</section>
<div class="wrap section" style="padding-top:0"><ol class="ind-rows">${rows}</ol></div>
${ctaBand()}
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail)] });
  },
};
