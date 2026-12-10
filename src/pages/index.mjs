// Every page of the site, in sitemap order.
import home from './home.mjs';
import hub from './services-hub.mjs';
import { servicePages } from './service.mjs';
import equipment from './equipment.mjs';
import industries from './industries.mjs';
import customers from './customers.mjs';
import about from './about.mjs';
import contactPage, { thankYou, sendError } from './contact.mjs';
import privacy from './privacy.mjs';
import credits from './credits.mjs';
import notFound from './not-found.mjs';

export const pages = [home, hub, ...servicePages, equipment, industries, customers, about, contactPage, thankYou, sendError, privacy, credits, notFound];
