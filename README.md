# SPS Engineering Solutions: website

Website for **spsserviceshyd.in**: electrical testing and commissioning, protection relay testing, substation automation (SAS) and SCADA, Hyderabad.

It is a static site produced by a small Node generator, plus one Vercel Function for the enquiry form.

```bash
npm install
npm run build                      # → dist/
ENQUIRY_DRY_RUN=1 npm run serve    # → http://localhost:4173
npm test && npm run check          # unit tests + content coverage
npm run qa -- --shots              # browser QA (needs the preview running)
```

## Layout

| Path | What |
|---|---|
| `src/data/` | Content. `services.mjs` (status: mandatory / confirmed / pending), `site.mjs` (contacts, nav), `equipment.mjs`, `industries.mjs`, `customers.mjs` |
| `src/pages/`, `src/templates/` | Page renderers; layout, SLD and panel-diagram components |
| `src/styles/main.css`, `src/scripts/main.js` | Precision Grid styles; progressive-enhancement script |
| `api/enquiry.js`, `lib/enquiry.mjs` | Enquiry endpoint (Resend) and its testable logic |
| `public/` | Fonts, optimised images, OG images, icons |
| `tools/` | Image optimisation, SVG rasterising, OG image generation |
| `tests/` | Unit tests, content coverage, Playwright and axe QA |
| `source-original/`, `source-photography/` | Original downloaded site and third-party photo sources with credits |

## Documentation

- `docs/redevelopment-blueprint.md`: Phase 1 audit and plan
- `docs/design-system.md`: tokens, type, components, homepage directions
- `docs/deployment.md`: architecture, Vercel and Resend setup, Search Console
- `docs/client-confirmation-register.md`: **open questions for SPS**, and what the site does meanwhile
- `docs/qa/qa-report.md`: measured QA results
- `docs/content-inventory.md`, `docs/photography-manifest.md`: source content and image licences
