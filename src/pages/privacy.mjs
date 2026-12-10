import { company, contact } from '../data/site.mjs';
import { page, esc, eyebrow, crumbs, breadcrumbNode } from '../templates/layout.mjs';

export default {
  path: '/privacy/',
  title: 'Privacy Notice | SPS Engineering Solutions',
  description: 'How SPS Engineering Solutions handles the personal information you send through the enquiry form or by email and phone.',
  og: 'default',
  render() {
    const trail = [{ name: 'Home', href: '/' }, { name: 'Privacy', href: '/privacy/' }];
    const body = `
${crumbs(trail)}
<section class="page-head simple"><div class="wrap page-head-grid"><div class="page-head-copy">
  ${eyebrow('Privacy')}<h1>Privacy notice</h1>
  <p class="lead">This notice explains what information ${esc(company.name)} collects through this website and how it is used.</p>
</div></div></section>
<div class="wrap section legal" style="padding-top:0">
  <h2>What we collect</h2>
  <p>When you send an enquiry we receive the details you enter: your name, email address, and optionally your company, phone number, site location, the service you are interested in and your message. We do not ask for any other personal information.</p>
  <h2>How we use it</h2>
  <ul>
    <li>Only to reply to your enquiry and to discuss the work you have asked about.</li>
    <li>We do not sell your information or use it for marketing lists.</li>
    <li>The form is delivered to us by email through a transactional email service acting on our behalf. The website does not store enquiries in a database.</li>
  </ul>
  <h2>Spam protection</h2>
  <p>To protect the form from automated abuse, the server briefly processes your IP address to limit repeated submissions. It is not stored with your enquiry.</p>
  <h2>Cookies and analytics</h2>
  <p>This website does not set advertising or tracking cookies. If privacy-friendly, cookie-free visitor statistics are enabled, they record page views in aggregate and do not identify you.</p>
  <h2>Your choices</h2>
  <p>You can ask us to correct or delete the information you sent by emailing <a href="${contact.email.href}">${esc(contact.email.display)}</a> or calling <a href="${contact.phone.href}">${esc(contact.phone.display)}</a>.</p>
</div>
`;
    return page({ ...this, body, schema: [breadcrumbNode(trail)] });
  },
};
