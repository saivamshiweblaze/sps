# QA report

**Date:** 2026-12-10
**Build:** branch `redevelopment`
**Target:** local preview (`ENQUIRY_DRY_RUN=1 npm run serve`). Production and Vercel preview have not been tested yet; see "Not tested" below.

Raw results:
- `docs/qa/qa-results.json` (browser QA and axe)
- `docs/qa/lighthouse/*.json`
- `docs/screenshots/` (6 pages at 390 and 1440 px)

## Summary

| Check | Tool | Result |
|---|---|---|
| Unit tests: validation, spam, rate limit, delivery, escaping | `npm test` (node:test) | **9 / 9 pass** |
| Client terms on mapped pages; forbidden content absent | `npm run check` | **Pass**. 12 pages, 68 required terms, 23 HTML files scanned |
| 19 pages × 7 widths (360, 390, 768, 1024, 1280, 1440, 1920) | `npm run qa` (Playwright 1.60) | **Pass**. 0 overflow, 0 console errors, 0 broken images |
| Accessibility, WCAG 2.1 A/AA and best practice | axe-core 4.14 on all 19 pages | **0 violations** |
| SEO head | QA script | 19 unique titles and descriptions; one H1 each; canonical correct; og:image resolves |
| Structured data | QA script (JSON parse plus type checks) | ProfessionalService on every page; BreadcrumbList on all but home; Service and FAQPage on service pages |
| Internal links | QA script | 35 unique internal links, all resolve |
| Contacts | QA script | Only `tel:+919581283853` and `spsserviceshyd@gmail.com` appear |
| Static files | QA script | robots.txt (with sitemap), sitemap.xml (19 URLs), verification file, favicon, apple-touch-icon and manifest all return 200; unknown URL returns 404 |
| Redirect targets | QA script | All 8 `vercel.json` redirect destinations exist |
| Mobile nav | QA script | Opens; Escape closes; sticky Call / Email / Quote bar visible |
| Mega menu | QA script | Opens with `aria-expanded="true"`; Escape closes |
| Legacy anchors | QA script | `/services/#relay` goes to `/services/protection-relay-testing/` |
| Form, JS | QA script | `?service=` prefill; empty submit shows 3 field errors with `aria-invalid`; valid submit gets 200 and the thank-you message |
| Form, no JS | QA script | Plain POST gets a 303 to `/contact/thank-you/` |
| Endpoint edge cases | curl | Invalid 422; honeypot and too-fast submissions dropped; foreign Origin 403; GET 405; 6th request in 10 min 429 |
| Reduced motion | QA script | No transitions or animations on reveal or SLD elements |

## Lighthouse 12.8

Local server, Lighthouse defaults (the mobile run uses 4× CPU throttling).

| Page | Form factor | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| `/` | Mobile | 92 | 100 | 100 | 100 | 2.6 s | 0 |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 |
| `/services/protection-relay-testing/` | Mobile | 97 | 100 | 100 | 100 | 2.4 s | 0 |
| `/services/protection-relay-testing/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 |
| `/testing-equipment/` | Mobile | 75 → 97 | 100 | 100 | 100 | 2.4 s | 0 |
| `/testing-equipment/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 |
| `/contact/` | Mobile | 77 → 89–95 | 100 | 100 | 100 | 2.4 s | 0.03 |
| `/contact/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.001 |

The first mobile runs for the equipment and contact pages recorded 870–1,000 ms of total blocking time. Reruns gave 0–350 ms. Script boot-up time is about 0 s on every run, so the spread comes from load on the test machine, not from the page. Field data after launch (Search Console → Core Web Vitals) is the reliable measure.

## Defects found and fixed during QA

1. **Mobile layout viewport 583 px instead of 390 px.** The hidden desktop mega menu still took part in layout below 1024 px. Fixed with `display: none` under 1024 px.
2. **Logo grid forced a 409 px page at 360 and 390 px.** `1fr` tracks used the logos' intrinsic width as their minimum. Fixed with `minmax(0, 1fr)` across all equal-column grids.
3. **Switchgear page 21–41 px overflow at 1024 px.** The three-column scope list was too tight beside the panel diagram. Fixed by stacking it in that position and adding `min-width: 0` on the service column.
4. **Form "Send" click lost after correcting a field.** Blur cleared the error message, so the button jumped before mouse-up. Fixed: errors now clear while typing.
5. **Mega menu closed on the click that followed a hover-open.** Fixed by ignoring that click for 600 ms after a hover-open.
6. **Unidentified customer logo shown with "name to be confirmed" alt text.** Now held (register Q32).
7. **Exact client term "Transformer oil testing"** was worded as "oil tests". Fixed.

## Not tested, and why

- **Real email delivery.** No Resend account or API key exists, and none was invented. Delivery is unit-tested with an injected sender and dry-run tested end to end. Activation steps are in `docs/deployment.md` §Deploying, steps 2–5.
- **Vercel-specific behaviour.** Redirects, headers and CSP, and the function running on Vercel, need a preview deployment. The redirect *targets* are verified locally; the 301 responses themselves are not.
- **Custom Metrics ingestion.** `metric()` does nothing outside Vercel.
- **Real devices.** Testing used Playwright Chromium with mobile emulation only; no physical iOS or Android devices and no Safari or Firefox.
