import { company, contact } from '../data/site.mjs';
import { published } from '../data/services.mjs';
import { page, esc, icon, eyebrow, crumbs, breadcrumbNode } from '../templates/layout.mjs';

const field = (id, label, input, { req = false, hint = '' } = {}) => `<div class="field">
  <label for="f-${id}">${esc(label)}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>
  ${input}
  ${hint ? `<span class="hint" id="f-${id}-hint">${esc(hint)}</span>` : ''}
  <p class="field-error" id="f-${id}-err" hidden></p>
</div>`;

export default {
  path: '/contact/',
  active: 'contact',
  title: 'Contact SPS Engineering Solutions, Hyderabad | Request a Quote',
  description: `Call ${contact.phone.display} or email ${contact.email.display} for electrical testing, commissioning, relay testing and SAS enquiries.`,
  og: 'contact',
  ogTitle: 'Contact SPS Engineering Solutions',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact/' }];
    const options = published.map((s) => `<option value="${s.slug}">${esc(s.name)}</option>`).join('');
    const body = `
${crumbs(trail)}
<section class="page-head simple" aria-labelledby="h1">
  <div class="wrap page-head-grid">
    <div class="page-head-copy">
      ${eyebrow('Contact')}
      <h1 id="h1">Contact ${esc(company.name)}</h1>
      <p class="lead">Call or email us directly, or send an enquiry with your equipment, voltage level and site — we will reply with scope and next steps.</p>
    </div>
  </div>
</section>
<section class="wrap section contact-grid" style="padding-top:0">
  <div class="contact-side">
    <dl class="plate">
      <div><dt class="label">Phone</dt><dd><a href="${contact.phone.href}" style="font-size:1.375rem;font-weight:600;text-decoration:none">${esc(contact.phone.display)}</a></dd></div>
      <div><dt class="label">Email</dt><dd><a href="${contact.email.href}" style="font-weight:600;overflow-wrap:anywhere">${esc(contact.email.display)}</a></dd></div>
      <div><dt class="label">Location</dt><dd>${esc(company.city)}, ${esc(company.region)}, ${esc(company.country)}</dd></div>
    </dl>
  </div>
  <div class="contact-form" id="enquiry">
    <h2 style="font-size:clamp(1.5rem,1.2rem + 1vw,2.125rem);margin-bottom:8px">Request a quote</h2>
    <p class="fine" style="margin-bottom:28px">Fields marked <span class="req" style="color:var(--red)">*</span> are required. We use your details only to reply to this enquiry — see our <a href="/privacy/">privacy notice</a>.</p>
    <form class="form" action="/api/enquiry" method="post" data-enquiry novalidate>
      <div class="field-row">
        ${field('name', 'Name', '<input id="f-name" name="name" type="text" autocomplete="name" required maxlength="120" aria-describedby="f-name-err">', { req: true })}
        ${field('company', 'Company', '<input id="f-company" name="company" type="text" autocomplete="organization" maxlength="160">')}
      </div>
      <div class="field-row">
        ${field('email', 'Email', '<input id="f-email" name="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="f-email-err">', { req: true })}
        ${field('phone', 'Phone', '<input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" aria-describedby="f-phone-err">')}
      </div>
      <div class="field-row">
        ${field('service', 'Service', `<select id="f-service" name="service"><option value="">Select a service (optional)</option>${options}<option value="other">Other / not sure</option></select>`)}
        ${field('site', 'Site location', '<input id="f-site" name="site" type="text" maxlength="160" aria-describedby="f-site-hint">', { hint: 'City or plant, and voltage level if known.' })}
      </div>
      ${field('message', 'Your requirement', '<textarea id="f-message" name="message" rows="6" required minlength="10" maxlength="4000" aria-describedby="f-message-err"></textarea>', { req: true })}
      <div class="hp" aria-hidden="true"><label for="f-website">Leave this field empty</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="t" value="">
      <div><button class="btn btn-primary" type="submit">Send enquiry ${icon.arrow}</button></div>
      <div class="form-status" role="status" aria-live="polite" tabindex="-1" data-form-status hidden></div>
    </form>
  </div>
</section>
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail), { '@type': 'ContactPage', name: 'Contact', url: 'https://spsserviceshyd.in/contact/' }] });
  },
};

export const thankYou = {
  path: '/contact/thank-you/',
  noindex: true,
  title: 'Enquiry sent | SPS Engineering Solutions',
  description: 'Your enquiry has been sent to SPS Engineering Solutions.',
  render() {
    const body = `<section class="page-head simple"><div class="wrap page-head-grid"><div class="page-head-copy">
${eyebrow('Enquiry sent')}
<h1>Thank you — your enquiry has been sent.</h1>
<p class="lead">We will reply by email or phone. For anything urgent, call <a href="${contact.phone.href}">${esc(contact.phone.display)}</a>.</p>
<div class="btn-row"><a class="btn btn-line" href="/services/">Back to services</a></div>
</div></div></section>`;
    return page({ ...this, body, active: 'contact' });
  },
};

export const sendError = {
  path: '/contact/error/',
  noindex: true,
  title: 'Enquiry not sent | SPS Engineering Solutions',
  description: 'Your enquiry could not be sent. Please email or call SPS Engineering Solutions.',
  render() {
    const body = `<section class="page-head simple"><div class="wrap page-head-grid"><div class="page-head-copy">
${eyebrow('Enquiry not sent')}
<h1>Sorry — your enquiry could not be sent.</h1>
<p class="lead">Please check that your name, a valid email address and your requirement were filled in, then <a href="/contact/#enquiry">try again</a> — or contact us directly at <a href="${contact.email.href}">${esc(contact.email.display)}</a> or <a href="${contact.phone.href}">${esc(contact.phone.display)}</a>.</p>
</div></div></section>`;
    return page({ ...this, body, active: 'contact' });
  },
};
