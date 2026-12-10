import { customers } from '../data/customers.mjs';
import { page, eyebrow, ctaBand, crumbs, breadcrumbNode, icon } from '../templates/layout.mjs';
import { logoGrid } from './home.mjs';

export default {
  path: '/customers/',
  active: 'customers',
  title: 'Customers | SPS Engineering Solutions, Hyderabad',
  description:
    'Organisations SPS Engineering Solutions has worked with, across airports, steel, power, sugar, batteries, consumer goods and electrical engineering.',
  og: 'customers',
  ogTitle: 'Our customers',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Customers', href: '/customers/' }];
    const body = `
${crumbs(trail)}
<section class="page-head simple" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Customers')}
      <h1 id="h1">Our customers</h1>
      <p class="lead">Organisations we have worked with, from power and steel to airports and manufacturing.</p>
    </div>
  </div>
</section>
<div class="wrap section" style="padding-top:0">
  <h2 class="sr-only">Customer logos</h2>
  ${logoGrid(customers.filter((c) => !c.verify))}
  <p style="margin-top:40px"><a class="link-arrow" href="/industries/">Industries we serve ${icon.arrow}</a></p>
</div>
${ctaBand()}
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail)] });
  },
};
