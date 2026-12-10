# Architecture, deployment and Search Console

## Architecture

The site uses a **static-first, zero-framework generator plus one Vercel Function.**

- `src/build.mjs` renders every page from data files (`src/data/*.mjs`) and template literals into `dist/`. It also copies `public/`, writes `sitemap.xml`, `robots.txt` and `site.webmanifest`, and fails the build on duplicate titles or descriptions.
- The pages need no runtime and no client framework. One small deferred script (`main.js`, 9 KB unminified) adds the menus, reveal and form enhancement. Every page works without it.
- `api/enquiry.js` is the only server code: a Node.js Vercel Function on Fluid Compute. Its logic lives in `lib/enquiry.mjs` so it can be unit-tested and reused by the local preview server.

**Why not a framework (Next.js, Astro)?**
- The site is about 20 content pages with no per-request data.
- A plain generator keeps the build to about 1 second and the dependency surface tiny. The only runtime dependencies are `resend` and `@vercel/functions`, used by the function.
- Content stays editable in plain data files: services, equipment, industries and customers.
- Measured result: Lighthouse desktop 100 for performance, accessibility, best practices and SEO (`docs/qa/qa-report.md`).

**How to add or publish a service.** Edit `src/data/services.mjs`:
- `status: 'mandatory' | 'confirmed'` publishes a service.
- `'pending'` keeps it out of pages, navigation and the sitemap.

Then run `npm run build && npm run og`.

## Local development

```bash
npm install
npm run build                      # dist/
ENQUIRY_DRY_RUN=1 npm run serve    # http://localhost:4173, form validated and logged, no email sent
npm test                           # unit tests (enquiry logic)
npm run check                      # content coverage: client terms, forbidden contacts/claims
npm run qa -- --shots              # browser QA at 7 widths, axe, links, form; screenshots to docs/screenshots
npm run images                     # re-optimise source images (Python + Pillow)
npm run og                         # regenerate Open Graph images and apple-touch-icon (Playwright)
```

## Deploying to Vercel

`vercel.json` already sets the following:
- `buildCommand: npm run build`, `outputDirectory: dist`, `trailingSlash: true`.
- 301 redirects from old URLs (`/index.html`, `/services.html`, and common guesses such as `/about-us/`, `/clients/`). Old `/services/#anchor` links are mapped to the new service pages by `main.js`.
- Security headers, including a strict CSP: `script-src 'self'`, no inline scripts, `frame-ancestors 'none'`.
- Long-lived caching for fonts, CSS and JS. CSS and JS URLs carry a content hash (`?v=`).
- `no-store` and `noindex` on `/api/`.

**Steps:**

1. **Link the project.** Run `vercel link` and choose the team and project that serve spsserviceshyd.in, or import the Git repository in the Vercel dashboard. Node.js 22 or later is required; `package.json` sets `engines.node`.
2. **Provision email.** Run `vercel integration add resend/resend-email` (Vercel Marketplace). This creates the Resend account and adds `RESEND_API_KEY` to the project automatically, so never paste the key into code.
3. **Verify the sending domain.** In the Resend dashboard, add `spsserviceshyd.in` and create the DNS records it lists (SPF/DKIM) at the domain's DNS host. Wait until it shows *Verified*.
4. **Set the remaining variables** in Vercel → Project → Settings → Environment Variables. Apply them to Production and Preview:

   | Variable | Value | Notes |
   |---|---|---|
   | `ENQUIRY_FROM` | `SPS Website <enquiries@spsserviceshyd.in>` | Must use the verified domain |
   | `ENQUIRY_TO` | *(optional)* | Defaults to `spsserviceshyd@gmail.com` |
   | `ENQUIRY_DRY_RUN` | — | **Leave unset** in Vercel |

5. **Deploy a preview.** Run `vercel deploy`, then submit the form on the preview URL and confirm the email arrives at spsserviceshyd@gmail.com. Reply-To should be the visitor's address. This is the staging delivery test; it has **not** been run yet because no Resend credentials exist.
6. **Add a rate-limit rule.** In Vercel → Firewall, add a rule: path equals `/api/enquiry`, rate limit 10 requests per 10 minutes per IP, action *Deny*. The function also has a per-instance limit of 5 per 10 minutes, but instances are not shared, so the Firewall rule is the durable layer.
7. **Go to production.** Run `vercel deploy --prod`. Point `spsserviceshyd.in` and `www` at Vercel (Project → Settings → Domains), with `www` redirecting to the apex.

### How the form behaves

| Condition | Response | What the visitor sees |
|---|---|---|
| Valid | 200 | Thank-you message (JS), or `/contact/thank-you/` (no JS) |
| Invalid fields | 422 | Per-field errors with `aria-invalid` (JS), or `/contact/error/` (no JS) |
| Honeypot filled, or submitted under 3 s after page load | 200 | Silently dropped |
| Rate limited | 429 | Error message with phone and email fallback |
| Not configured (no key or sender) | 503 | Error message with phone and email fallback |
| Resend failure | 502 | Error message with phone and email fallback |
| Cross-site `Origin` | 403 | — |

**Data minimisation.** Only the submitted fields go into the email. Nothing is stored. Function logs record only failures and the provider's error message, never the enquiry content. The privacy notice at `/privacy/` describes this.

**Metrics.** The function emits Vercel Custom Metrics. They require the Pro plan with Observability Plus; elsewhere `metric()` does nothing.
- `enquiry.submissions` (tag `outcome`: `sent`, `invalid`, `spam`, `rate_limited`, `not_configured`, `delivery_failed`, `forbidden_origin`).
- `enquiry.delivery_ms`.

Query them with `vc metrics enquiry.submissions --aggregation sum --group-by outcome --since 7d`.

## Google Search Console

1. **Verify the property.** `dist/google602f8ca5f4bc47ec.html` (copied from the original site) is served at `https://spsserviceshyd.in/google602f8ca5f4bc47ec.html`, so the existing URL-prefix property stays verified after launch. For a Domain property, add the TXT record Google gives you at the DNS host instead.
2. **Submit the sitemap.** Go to Sitemaps and submit `https://spsserviceshyd.in/sitemap.xml`. It lists 19 URLs; the thank-you, error and 404 pages are excluded and marked `noindex`.
3. **Request indexing.** Use URL Inspection to request indexing for the home page, `/services/` and the ten service pages.
4. **Check redirects.** After a few days, check Pages → *Page with redirect* for the old `/services.html` and `/index.html`. These are expected and correct.
5. **Check structured data.** Use Enhancements → *Breadcrumbs* and *FAQ*. Every page carries JSON-LD:
   - All pages: ProfessionalService.
   - Every page except home: BreadcrumbList.
   - Service pages: Service with OfferCatalog, and FAQPage.

   Validate any page at <https://search.google.com/test/rich-results>.

Rankings depend on Google and competition, so this setup makes no ranking promises. It makes the site fast, crawlable and explicit about the services SPS offers. Q29 (service area) and Q4 (address, Google Business Profile) in `docs/client-confirmation-register.md` are the most valuable next steps for local search.
