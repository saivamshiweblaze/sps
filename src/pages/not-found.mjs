import { published, serviceUrl } from '../data/services.mjs';
import { page, esc, icon, eyebrow } from '../templates/layout.mjs';

export default {
  file: '404.html',
  path: '/404.html',
  noindex: true,
  title: 'Page not found | SPS Engineering Solutions',
  description: 'The page you were looking for could not be found on the SPS Engineering Solutions website.',
  render() {
    const body = `
<section class="page-head simple" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Error 404')}
      <h1 id="h1">This page could not be found.</h1>
      <p class="lead">The address may have changed when our website was rebuilt. Choose a service below, or go to the <a href="/">home page</a>.</p>
      <div class="btn-row"><a class="btn btn-primary" href="/services/">All services ${icon.arrow}</a><a class="btn btn-line" href="/contact/">Contact us</a></div>
    </div>
  </div>
</section>
<div class="wrap section" style="padding-top:0"><ul class="related">${published.slice(0, 8).map((s) => `<li><a href="${serviceUrl(s.slug)}"><span class="t">${esc(s.name)}</span><span class="d">${esc(s.short)}</span></a></li>`).join('')}</ul></div>
`;
    return page({ ...this, body });
  },
};
