import { page, esc, eyebrow, crumbs, breadcrumbNode, allCredits } from '../templates/layout.mjs';

export default {
  path: '/credits/',
  title: 'Image & Font Credits | SPS Engineering Solutions',
  description: 'Attribution and licences for the illustrative photographs and typefaces used on the SPS Engineering Solutions website.',
  og: 'default',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Credits', href: '/credits/' }];
    const rows = Object.entries(allCredits())
      .map(([k, c]) => `<tr><th scope="row">${esc(c.subject || k)}</th><td data-label="Author"><a href="${esc(c.sourcePage)}" rel="noopener">${esc(c.author)}</a></td><td data-label="Licence">${c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" rel="license noopener">${esc(c.license)}</a>` : esc(c.license)}</td></tr>`)
      .join('');
    const body = `
${crumbs(trail)}
<section class="page-head simple"><div class="wrap page-head-grid"><div class="page-head-copy">
  ${eyebrow('Credits')}<h1>Image and font credits</h1>
  <p class="lead">Photographs of substations and equipment marked “Illustrative photo” are third-party images from Wikimedia Commons, used under the licences below. They illustrate the type of equipment we work on and do not show SPS projects or staff.</p>
</div></div></section>
<div class="wrap section legal" style="padding-top:0;max-width:var(--wrap)">
  <div class="table-wrap"><table class="data-table stack"><thead><tr><th scope="col">Photograph</th><th scope="col">Author</th><th scope="col">Licence</th></tr></thead><tbody>${rows}</tbody></table></div>
  <h2>Typefaces</h2>
  <p>Archivo (Omnibus-Type) and IBM Plex Mono (IBM), both under the SIL Open Font License 1.1, self-hosted.</p>
  <h2>Diagrams</h2>
  <p>Single-line and panel diagrams on this site are illustrative drawings made for this website. They are not to scale and do not represent a specific installation.</p>
</div>
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail)] });
  },
};
