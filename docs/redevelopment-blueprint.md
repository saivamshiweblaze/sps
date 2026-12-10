# SPS Engineering Solutions: Redevelopment Blueprint

**Phase 1: audit, content intelligence and plan.** No website source files were changed in this phase.
**Prepared:** 2026-12-10
**Status:** Awaiting approval before design and implementation.

### How to read this document

Every statement is tagged by where it comes from:

| Tag | Meaning |
|---|---|
| **[V-live]** | Verified on the existing live website, from the client archive `spsserviceshyd-main.zip` |
| **[V-client]** | Supplied directly by the client in the new requirements brief |
| **[V-project]** | Verified by inspecting the current redesign project in this folder |
| **[Inference]** | My reading of the evidence. Likely but not confirmed |
| **[Rec]** | A recommendation. Not a fact about SPS |
| **[Confirm]** | Needs a client answer before it is published |

---

## Contents

1. Existing project audit
2. Existing live website content inventory
3. Consolidated service inventory
4. Mandatory new requirements checklist
5. Content discrepancies and client-confirmation questions
6. Proposed sitemap and navigation
7. Page-by-page content structure
8. SEO keyword clusters and keyword-to-page mapping
9. Brand and design direction
10. Image and asset reuse strategy
11. UX, animation and responsive principles
12. Technical redevelopment recommendations
13. Performance, accessibility and QA requirements
14. Phased implementation roadmap

Appendix A: equipment inventory (verbatim source)
Appendix B: relay and SAS software matrix (verbatim source)

---

## 1. Existing project audit

### 1.1 What this folder contains

The folder holds **three layers**, and they should not be confused.

| Layer | Location | What it is |
|---|---|---|
| A. Browser "Save page" download of the old homepage | Folder root: `1.png` to `16.gif`, `*-n.png`, `logo.png`, `operator.jpg`, `relay.png`, `breaker.png`, `energy.png`, `bootstrap*.css/js`, `boxicons*.css`, `styles.css`; the companion HTML is `../SPS Engineering Solutions.html` | Raw reference material. Untouched. |
| B. Original-site reference copies | `source-original/` (homepage and services HTML, 27 assets fetched from spsserviceshyd.in) | Read-only reference. Its text is identical to the client archive (see §2). |
| C. A previous redesign ("V2") | `src/`, `public/`, `dist/`, `docs/`, `tests/`, `tools/`, `source-photography/`, `package.json`, `vercel.json` | A working static site, committed in git (2 commits) and configured for Vercel. |

### 1.2 Previous redesign (layer C): architecture [V-project]

- **Build:** a zero-dependency Node script (`src/build.mjs`) renders JS template-literal modules to static HTML in `dist/`. Node ≥ 18. `npm start` builds and serves on port 4173.
- **Content:** a single source of truth in `src/data/` (`site.mjs`, `services.mjs`, `equipment.mjs`, `customers.mjs`), transcribed from the original site. Each edit is logged in `docs/content-inventory.md`.
- **Templates:** `layout.mjs` holds the head, SEO, header, footer and responsive `<picture>` helper. `components.mjs` holds shared blocks.
- **Pages (7):** `/`, `/about/`, `/services/`, `/testing-equipment/`, `/customers/`, `/contact/`, `404.html`.
- **Styles:** one CSS file of 782 lines with tokens in `:root`: ivory/graphite/green, Manrope + Inter + IBM Plex Mono, a 4-px spacing scale and fluid type.
- **JS:** `main.js` (210 lines) handles progressive enhancement only: mobile menu with focus trap, reveal-on-scroll and form validation.
- **Images:** `tools/optimize-images.py` (Pillow) writes WebP srcsets and fallbacks plus `images.json`. Templates read it for `width`/`height`/`srcset`, so there is no CLS from images.
- **QA:** `tests/qa.mjs` (Playwright, 5 viewports, link checks, form tests, screenshots) and `tests/content-check.mjs` (asserts that every original text fragment survives).
- **Deploy:** `vercel.json` sets `buildCommand: npm run build` and `outputDirectory: dist`.

### 1.3 What the previous redesign did well (worth keeping)

| Item | Verdict |
|---|---|
| Content discipline: a verbatim source trail, a logged edit for every change and nothing invented | **Retain the principle.** It is exactly what this brief demands. |
| Structured data files (`src/data/*`) | **Retain and extend.** They migrate cleanly to any framework. |
| Equipment inventory with name/spec split and an editorial grouping | **Retain and improve** (link items to the services they support). |
| Responsive image pipeline with explicit dimensions | **Retain the approach.** |
| Accessibility groundwork: skip link, focus styles, `aria-current`, focus-trapped menu, labelled form errors, contrast-checked tokens | **Retain.** |
| Playwright QA harness | **Retain and adapt.** |
| Asset manifest (every image visually verified, logo colours measured) | **Retain.** It saves rework. |

### 1.4 Weaknesses to fix

| # | Issue | Impact |
|---|---|---|
| W1 | **All services live on one URL** (`/services/#relay`, `#sas`, …). Hash fragments are not separately indexable. | Major SEO limitation. There is no landing page for "transformer testing", "SFRA testing", "SCADA commissioning" and similar searches. |
| W2 | The structure mirrors the **old** site (17 cards and 13 sections). It does not reflect the new client service model (§4). | The new priorities are missing: CB testing, transformer diagnostics, switchgear, measurement and diagnostics, PD, oil, DFRA, Omicron CT Analyser. |
| W3 | **Contact data conflicts with the new brief.** Two phones; `relay@spsserviceshyd.in` is the *first* email, the form `action` and the careers address. | Violates the new primary-contact requirement (§5.1). |
| W4 | Enquiry form is `mailto:` only. | Lost leads on devices without a mail client, and no tracking. |
| W5 | JSON-LD is a single `Organization` block. There is no `Service`, `BreadcrumbList`, `LocalBusiness` or `WebSite`. | Missed rich-result and entity signals. |
| W6 | Google Fonts are loaded from `fonts.googleapis.com` (3 families). | Render-blocking third-party request and an extra DNS/TLS round trip. Self-hosting is better for LCP and privacy. |
| W7 | Eight Wikimedia Commons photos carry visible "Illustrative photo · author · CC BY-SA" captions. | Legally careful, but it reads as stock and weakens premium credibility. The CC BY-SA images also require visible attribution. |
| W8 | Several original images look like stock with **unknown licence** (hero-bg, operator, services/1, 6-1/2/3, 9, 12, 13). | Legal risk. Commercial stock found on the old site should not be carried forward without a licence. |
| W9 | `dist/` (build output) is committed. The root holds 30+ loose downloaded files. | Repository hygiene. |
| W10 | `tests/content-check.mjs` enforces that the *old* wording survives. | This will conflict with the intended content rewrite. Replace it with a **fact-coverage** check (§13). |
| W11 | The Google Search Console verification file `google602f8ca5f4bc47ec.html` exists on the live site but **not** in this project. | Deploying this project to the domain would break Search Console ownership verification. **It must be carried over.** |
| W12 | Visual design is competent but generic: dark graphite bands, thin green rules and a card grid. | It does not meet the "distinctive, world-class" goal. Red is unused except for errors. |

### 1.5 Existing design system snapshot [V-project]

- **Colour:** ivory `#f6f5f0`, graphite `#20292b`, text green `#3b6b1f`, bright green `#82cf34` on dark, signal red `#b3241c` (errors only).
- **Logo colours (measured from pixels):** greens `#3d7804` and `#64ba10`, red `#f10e09`, grey `#464646`.
- **Type:** Manrope (headings), Inter (body), IBM Plex Mono (specs).
- **Radius:** 3 px. **Max wrap:** 1280 px. **Motion:** 180/260/640 ms with ease-out curves.
- **Old live site (for contrast):** Bootstrap 5, Lato, **orange `#FF5F00`** as primary (it does not match the logo), Boxicons and full-width images.

### 1.6 SEO state

| Item | Old live site [V-live] | Previous redesign [V-project] |
|---|---|---|
| Titles | "SPS Engineering Solutions", "SPS \| Services" | Descriptive titles, but on 6 pages only |
| Meta descriptions | None | Present |
| Canonical / OG | None | Present (`https://spsserviceshyd.in`) |
| H1 | Two H1s on the homepage ("Keeping Your", "System Stable") | One H1 per page |
| Image alt | `alt="Relay Testing"` on all three top-service images; customers `brand-1…16`; equipment `"Equipment"` | Descriptive |
| Sitemap / robots | None | 6 URLs plus robots.txt |
| Structured data | None | Organization only |
| Search Console | Verified (HTML file method) | File missing (W11) |

---

## 2. Existing live website content inventory

**Archive located:** `D:\DOWNLOAADS\spsserviceshyd-main.zip`, in the parent of the project folder and dated today. It was extracted read-only to a scratch directory, and nothing was copied into the project.

**Archive contents:** `index.html`, `services.html`, `css/` (Bootstrap, Boxicons, styles), `js/bootstrap.bundle.js`, `google602f8ca5f4bc47ec.html` and `assets/` (brands, common, equipment, footer, hero, services, top-services).

**Comparison with the project:** a hash comparison of every file shows that the archive text **matches `source-original/`** except for link formats (`services.html` vs `/services`). Only these items are new:

| Archive-only file | Content | Use |
|---|---|---|
| `google602f8ca5f4bc47ec.html` | Google Search Console verification token | **Must be carried into the new build** |
| `assets/brands/11-n.svg` | Vector version of customer slot 11 (CorelDRAW export, 98.6 × 25.4 mm, so a wide lockup) | May contain the company wordmark and could **resolve the "apt" logo identity (D9)** |
| `assets/services/10.png` | Generic dual V/A digital panel meter (stock-like) | Not recommended |
| `assets/services/14.jpeg` | Small (5 KB) photo of a portable test set in a case | Too small for reuse |

### 2.1 Company facts [V-live]

- **Name:** SPS Engineering Solutions (the logo alt once reads "SPS Engineering **Services**", which is a typo on the old site).
- **Location:** "Hyderabad, India." No street address is published.
- **Leadership:** **Venu Gopal Chitla**, Managing Director, "Ex General Electric Employee", "10+ years of experience in protection field".
- **Tagline:** "Keeping Your System Stable"; "We aim to set the benchmark in the way we 'electrify, automate and digitalize' the world around us".
- **Mission, Vision and Leading the Way:** full text is in `src/data/site.mjs`. Themes: customer satisfaction, safety, communication, and "industry leader in electrical substation protection and automation systems".
- **Sectors:** Power Generation Plants, Transmission, Distribution, and industries including Cement, Sugar, Steel, Refineries and Power Plants.
- **Voltage range:** 400 V to 765 kV; AIS and GIS substations up to 765 kV.
- **Reports:** soft and hard copies, "accompanied by CEIG License No." The number itself is not published.
- **Tools:** ETAP (studies), Electrical CAD (scheme drawings).
- **Careers:** a generic paragraph with "Send Your CV" linking to relay@spsserviceshyd.in.
- **Contacts:** +91 9581283853, +91 9052269804, relay@spsserviceshyd.in, spsserviceshyd@gmail.com.

### 2.2 Services on the live site [V-live]

**Homepage "Services We offer" (17 cards):**
1. Testing & commissioning of microprocessor/numerical protection relays
2. Sales & supply of numerical relays (GE/Alstom Grid, ABB/Hitachi, Siemens, Schneider, SEL, NR Electric, Toshiba) and electromechanical relays
3. Retrofitting of old/electromechanical relays with numerical relays
4. Testing of generators, transformers, motors, breakers, CT, PT, lightning/surge arresters and HT cables
5. All types of breaker service and testing
6. Relay coordination, load flow, short circuit, harmonic analysis, arc flash, energy auditing
7. SAS products: RTUs and Bay Control Units
8. O&M: Annual Testing, Annual Maintenance and Annual Rate contracts with MNCs
9. Electrical substation engineering activities
10. Telecom panels: PLCC, SCADA, RTU, FOTE (SDH/PDH), OLTE, HMI
11. PMU and Controlled Switching Devices (CSD)
12. Industrial automation: PLC, SCADA, HMI, VFD drives (AC & DC)
13. Renewable energy support: solar
14. Calibration of various meters
15. Thermography
16. Supply, installation & testing of advanced lightning protection and maintenance-free earthing
17. Customer training on protection & SAS

**Services page (13 sections)** adds the detail summarised in §3. Full verbatim text is preserved in `src/data/services.mjs`.

**Homepage "Top Services":** Relay Testing; Breakers and CT & PT's Testing; Transformer Testing.

### 2.3 Equipment, customers and media [V-live]

- **30 calibrated primary test instruments** (Appendix A), plus relay test kits: a CMC 356 OMICRON three-phase kit, a Sudhershan-make single-phase kit (electromechanical relays only), and Fluke multimeters. Engineers also have hands-on experience with Omicron, Megger MPRT/SMRT, Pulsar, Freja 300, Ponovo and ISA simulators **at customer premises** (these are customers' kits, not SPS-owned).
- **16 customer logos**, named in `src/data/customers.mjs`. Slot 11 is unconfirmed.
- **Equipment photos:** 6 on the homepage and 10 in the services gallery.
- **CEO image** `footer/ceo.png` is a generic avatar, not a photograph (commented out on the live site).

---

## 3. Consolidated service inventory

### 3.1 New mandatory client requirements [V-client]

See §4 for the checklist. These define the **primary service architecture**.

### 3.2 Existing services that can potentially be retained [V-live, availability: Confirm]

| Existing service | Relationship to new model | Proposed treatment [Rec] |
|---|---|---|
| Numerical relay **sales & supply** (multiple makes) and electromechanical relay supply/repair | Not in the new list | Retain as its own page, "Relay Supply & Retrofitting", if still offered |
| **Retrofitting** old/EM relays with numerical relays (scheme redesign, configuration, SCADA integration, protocols incl. Courier) | Complements Protection Relay Testing and SAS | Combine with the item above on one page |
| Protection relay **configuration** (feeder, distance, transformer, busbar, motor, generator, line differential) | Inside Protection Relay Testing | Section on the Protection Relay Testing page |
| Electrical **substation engineering** (scheme drawings in CAD up to 765 kV, CT/PT/CVT sizing, cable/earthing layouts, cable schedules, scheme checking) | Not in the new list | Retain as its own page, "Substation Engineering & Design" |
| **O&M**: ATC, AMC and Annual Rate contracts (400 V–765 kV; cement, sugar, steel, refineries, power plants) | Not in the new list | Retain as its own page. Strong commercial intent. |
| **Lightning protection & maintenance-free earthing** (supply, installation, testing) | Not in the new list | Retain if offered; possibly a section under Substation Equipment |
| Lightning/surge arrester, HT cable, motor testing; reactors, capacitors, isolators, earth switches, busbar stability, DC system testing | Fit under "Substation and Generator Equipment" | Include as listed equipment types |
| **Meter calibration** (energy meters 1-ph/3-ph, ammeter, voltmeter, power meters, frequency, PF, oil temperature meters) | Overlaps "Energy meters and other meters" | Merge into Measurement & Diagnostics. **[Confirm]** testing vs calibration. |
| **Test equipment rental** | Not in the new list | Retain as a section of the Testing Equipment page with an enquiry CTA |
| **Industrial automation** (PLC, SCADA, HMI, VFD AC/DC panels) | Not in the new list | Hold; publish only if confirmed |
| **Renewable energy support (solar)** | Not in the new list | Hold; publish only if confirmed (could become an Industries entry) |
| **Telecom panels**: PLCC, FOTE (SDH/PDH), OLTE | Adjacent to SAS | Hold, or a sub-section of SAS if confirmed |
| **PMU & CSD** installation, testing and commissioning | Adjacent to SAS | Sub-section of SAS if confirmed |
| Load flow studies and energy auditing | Studies list omits them | Add to Power System Studies if confirmed |
| Training audience: utilities (at SPS or customer premises), EEE/ECE students and workshops | Extends Customer Training | Include if still offered |

### 3.3 Information requiring client confirmation

See §5. The full question list there is numbered **Q1–Q40**.

### 3.4 Outdated, duplicate or conflicting information

| Item | Problem |
|---|---|
| Secondary phone +91 9052269804 | Not in the new primary contacts |
| relay@spsserviceshyd.in | Old primary and careers email. The new primary is spsserviceshyd@gmail.com. |
| Orange `#FF5F00` on the old site | Not a brand colour; conflicts with the logo |
| "SPS Engineering Services" (alt text) | Wrong company name |
| "440kV" in the SAS voltage list | India's EHV level is 400 kV. Likely a typo **[Confirm]**. |
| SEL row: "SURVALENT, ZENON, ACSELERATOR" | **[Inference]** Survalent (a SCADA vendor) and zenon (COPA-DATA) are not SEL software. AcSELerator is SEL's. Possibly a mixed row. **[Confirm]** |
| "Thermo-scanning" text | Poor grammar; needs rewriting |
| Equipment-list typos ("Resistace", "Equipmemt" folder) | Fix |
| Duplicate mentions (relay coordination in three places; breakers in two) | Consolidate into canonical pages with cross-links |
| "10+ years of experience" | Possibly stale **[Confirm]** the current figure |
| Two CB analysers (CBA-3000 ISA, and "with DCRM") | Possibly the same unit **[Confirm]** |
| Old Careers copy | Generic; unknown whether hiring is active |

---

## 4. Mandatory new requirements checklist [V-client]

Each item maps to a page (§6). ✔ = existing evidence supports it. ◐ = partly evidenced. ○ = new, with no prior evidence. The client's statement is sufficient to publish, but the ○ items need details for credible copy.

| Area | Requirement | Page | Prior evidence |
|---|---|---|---|
| **Protection Relay Testing** | Numerical relay testing | `/services/protection-relay-testing/` | ✔ |
| | ABB, Hitachi, Siemens, GE, Schneider, SEL | same | ✔ (old site writes "ABB/Hitachi", "GE/Alstom") |
| | Protection testing | same | ✔ |
| | Relay coordination | same + Power System Studies | ✔ (ETAP) |
| | Setting recommendations | same + Power System Studies | ✔ ("Final Relays Settings") |
| **Substation Automation** | SAS | `/services/substation-automation-scada/` | ✔ |
| | SCADA | same | ✔ |
| | Bay Control Units | same | ✔ |
| | IEC 61850 Edition 1 and Edition 2 | same | ✔ |
| | Modbus, DNP3.0, IEC 101, IEC 103, IEC 104 | same | ✔ |
| **Circuit Breaker Testing** | ACB and VCB testing | `/services/circuit-breaker-testing/` | ◐ ("All types of breaker") |
| | SF6 circuit breakers | same | ◐ (SF6 dew point instrument) |
| | IR testing | same | ◐ (Megger up to 5 kV) |
| | CRM testing | same | ◐ ("CRM kit", "DCRM"); term ambiguous, see Q5 |
| | Timer tests | same | ✔ (1-pole/3-pole timers, CBA-3000) |
| **Transformer Testing** | All routine tests | `/services/transformer-testing/` | ◐ (WRM, TTR, Megger, tan δ) |
| | Tan Delta | same | ✔ (up to 12 kV, Omicron & Eltel) |
| | SFRA | same | ✔ (Sweep Frequency Analyser) |
| | DFRA | same | ○ ambiguous, see Q6 |
| | Partial Discharge (PD) | same | ○ no PD instrument listed, see Q7 |
| | Transformer oil testing | same | ○ no oil test kit listed, see Q8 |
| | Oil filtration | same | ○ no filtration plant listed, see Q8 |
| **Instrument Transformer Testing** | CT | `/services/instrument-transformer-testing/` | ✔ |
| | PT | same | ✔ (PT polarity kit) |
| | Omicron CT Analyser | same | ◐ ("CT analyser-secondary", make unstated), see Q9 |
| **Switchgear Testing** | LT and HT switchgear panels | `/services/switchgear-testing-commissioning/` | ✔ |
| | Testing and commissioning | same | ✔ |
| **Substation & Generator Equipment** | Switchyard equipment | `/services/substation-generator-equipment-testing/` | ✔ |
| | Generator equipment | same | ✔ |
| | CRP and GRP panel testing | same | ◐ CRP evidenced ("Control & Relay Panels"); GRP undefined, see Q10 |
| **Measurement & Diagnostics** | Energy meters and other meters | `/services/electrical-measurement-diagnostics/` | ✔ (calibration) |
| | Thermography | same | ✔ |
| | Harmonic analysis | same | ✔ (3-ph harmonic analyzer) |
| **Customer Training** | Equipment testing | `/services/customer-training/` | ✔ |
| | Protection testing | same | ✔ |
| | SAS | same | ✔ |
| **Power System Studies** | Relay coordination | `/services/power-system-studies/` | ✔ |
| | Setting recommendations | same | ✔ |
| | Short circuit analysis | same | ✔ |
| | Arc flash studies | same | ✔ |
| **Priority keywords** | Electrical Testing and Commissioning; Substation Equipment Testing and Commissioning; SAS; SCADA; Relay Testing; Secondary Systems; Omicron; Energy Meters | Mapped in §8 | ✔ |

**Primary contacts [V-client]:** phone **9581283853** (display `+91 95812 83853`, `tel:+919581283853`), email **spsserviceshyd@gmail.com**. These go in the header, footer, contact page, JSON-LD and the form destination.

**Terminology rule:** the client's exact terms are used as headings and labels. Expansions are added **only** where the client confirms them (Q5, Q6, Q10). "Omicron" is written as the client writes it in prose; the manufacturer styles it "OMICRON", **[Confirm]** the preference.

---

## 5. Content discrepancies and client-confirmation questions

### 5.1 Contact conflicts

| Found | Where | Proposed handling |
|---|---|---|
| +91 9052269804 | Old site footer; previous redesign header, footer, contact and JSON-LD | **Not published as primary.** Q1: keep as secondary, or remove? |
| relay@spsserviceshyd.in | Old site (careers + contact); previous redesign (first email, form `action`, careers) | **Not published as primary.** Q2: is the mailbox active? Keep for careers only, or remove? |
| spsserviceshyd@gmail.com | Listed second on the old site | **Becomes the sole primary email** |

### 5.2 Questions for the client

**Contacts and company**
- Q1. Keep +91 9052269804 as a secondary number, or remove it?
- Q2. Is relay@spsserviceshyd.in still active? Should careers use it or the Gmail address?
- Q3. Is 9581283853 on WhatsApp? (This enables a WhatsApp click-to-chat CTA.)
- Q4. Full registered/office address, Google Maps pin, working hours and Google Business Profile URL (if any).

**Technical terminology**
- Q5. **CRM**: what does SPS mean here? The old site uses "Circuit Breaker Timer – CRM kit" and "analyser with DCRM". We will not expand the term until confirmed.
- Q6. **DFRA**: what does SPS mean by this term, and with which instrument? We will not expand it until confirmed.
- Q7. **Partial Discharge**: which instrument, online or offline, and on which assets (transformers, cables, switchgear)? In-house or with a partner?
- Q8. **Oil testing / oil filtration**: which tests (BDV, moisture, DGA, etc.)? On-site or lab? Is there an own filtration machine, and what is its capacity?
- Q9. **Omicron CT Analyser**: confirm the model (CT Analyzer / CPC 100). Is it SPS-owned? The old list says "CT analyser-secondary".
- Q10. **GRP**: confirm the expansion. Is CRP = Control & Relay Panel, as on the old site?
- Q11. "ABB, Hitachi" and "GE": should these be written as separate brands, or as "ABB/Hitachi" and "GE/Alstom" as on the old site? Should NR Electric, Toshiba, L&T, Easun Reyrolle, Sifang and the others still be listed?
- Q12. The SEL software row (Survalent, zenon, AcSELerator): please correct.
- Q13. "440 kV" in SAS voltage levels: is it 400 kV?
- Q14. Energy meters: testing, calibration, or both? Is calibration accredited (e.g., NABL)? *We will not claim accreditation unless confirmed.*
- Q15. "All routine tests" for transformers: confirm the list to publish (e.g., IR/PI, winding resistance, ratio, vector group, magnetising current, tan δ, SFRA). We will publish only what SPS confirms.
- Q16. ACB/VCB/SF6: which voltage classes? Also: do you do breaker overhaul/service (the old "Breaker Service") as well as testing?
- Q17. Generator equipment: which tests (generator protection, primary tests, excitation)?

**Services availability (old services not in the new brief)**
- Q18. Relay sales & supply: still offered? Which makes?
- Q19. Relay retrofitting: still offered?
- Q20. Substation engineering and design (CAD scheme drawings, sizing, layouts): still offered?
- Q21. O&M, AMC, ATC and rate contracts: still offered?
- Q22. Lightning protection and maintenance-free earthing supply/installation: still offered?
- Q23. Test equipment rental: still offered? Which kits?
- Q24. Industrial automation (PLC/SCADA/HMI/VFD): still offered?
- Q25. Renewable/solar support: still offered? What scope?
- Q26. PLCC/FOTE/OLTE telecom panels, PMU and CSD: still offered?
- Q27. Load flow studies and energy auditing: still offered?
- Q28. Training for engineering students and workshops: still offered?

**Credibility content**
- Q29. Service coverage: Telangana only, South India, pan-India, or overseas? This is critical for local SEO.
- Q30. Year established, team size and engineer certifications (we will not invent any).
- Q31. CEIG licence number and the issuing state, to publish.
- Q32. Permission to display the 16 customer logos. Confirm slot 11 (the archive's `11-n.svg` may show the full name).
- Q33. Any project references, case studies, testimonials or completion certificates we may cite (with client names, or anonymised)?
- Q34. MD profile: current years of experience; a professional photograph?
- Q35. Real SPS site, team and equipment photography: what exists? Can we arrange a shoot?
- Q36. Licence status of images on the old site that look like stock (§10).
- Q37. Careers: actively hiring? Which roles?
- Q38. Domain: confirm `spsserviceshyd.in` stays the production domain. Is the Search Console account accessible?
- Q39. Calibration certificates for test equipment: may we state "calibrated", with dates on request?
- Q40. Omicron styling: "Omicron" or "OMICRON"?

---

## 6. Proposed sitemap and navigation

### 6.1 Sitemap

```
/                                                  Home
/services/                                         Services hub
  /services/protection-relay-testing/              ★ mandatory
  /services/substation-automation-scada/           ★ mandatory (SAS, SCADA, BCU, protocols)
  /services/circuit-breaker-testing/               ★ mandatory
  /services/transformer-testing/                   ★ mandatory (incl. oil testing & filtration section)
  /services/instrument-transformer-testing/        ★ mandatory (CT/PT, Omicron CT Analyser)
  /services/switchgear-testing-commissioning/      ★ mandatory (LT/HT panels)
  /services/substation-generator-equipment-testing/★ mandatory (switchyard, generator, CRP/GRP)
  /services/electrical-measurement-diagnostics/    ★ mandatory (energy meters, thermography, harmonics)
  /services/power-system-studies/                  ★ mandatory
  /services/customer-training/                     ★ mandatory
  /services/relay-supply-retrofitting/             ◆ retained, pending Q18/Q19
  /services/operation-maintenance-contracts/       ◆ retained, pending Q21
  /services/substation-engineering-design/         ◆ retained, pending Q20
  /services/lightning-protection-earthing/         ◆ retained, pending Q22
/testing-equipment/                                Equipment inventory + rental (Q23)
/industries/                                       Sectors served (verified list only)
/clients/                                          Customer logos (pending Q32)
/about/                                            Company, MD, mission/vision, standards & safety
/careers/                                          Only if Q37 = yes; otherwise a section on About
/contact/                                          Form, phone, email, map (Q4)
/privacy/                                          Required once the form collects data
/404
```

**Held until confirmed (not built):** industrial automation, renewable support, telecom/PMU/CSD. If confirmed, they become sections inside an existing page (SAS for PMU/CSD and telecom) or new pages.

**Deliberately not proposed:** separate city or "near me" doorway pages. These are thin and risky. Location pages come only after Q29, and only with genuine local substance.

**Optional, phase 3:** `/insights/` (technical articles such as "What SFRA reveals about transformer winding movement"). This is the strongest long-term SEO lever, but it needs a content commitment from SPS engineers.

### 6.2 Primary navigation

```
[SPS logo]   Services ▾   Equipment   Industries   About   Contact        [☎ 95812 83853]  [Request a quote]
```

**Services mega-menu (3 columns, scannable, no hover-only traps):**

| Testing & Commissioning | Protection & Automation | Engineering & Support |
|---|---|---|
| Circuit Breaker Testing | Protection Relay Testing | Power System Studies |
| Transformer Testing | Substation Automation & SCADA | Substation Engineering & Design ◆ |
| Instrument Transformer Testing | Relay Supply & Retrofitting ◆ | O&M Contracts ◆ |
| Switchgear Testing | | Customer Training |
| Substation & Generator Equipment | | Lightning Protection & Earthing ◆ |
| Measurement & Diagnostics | | |

Footer link to "All services". **Mobile:** a full-screen sheet with the same three groups as accordions, plus sticky bottom "Call" and "Enquire" buttons.

**Footer:** service list (all pages), company links, contact block (primary only), Hyderabad location, CEIG licence (if supplied), privacy.

---

## 7. Page-by-page content structure

Each H1 is listed, then the H2 outline (H3s are in brackets). Copy is drawn **only** from verified facts. Placeholders marked `{confirm}` stay unpublished until answered.

### 7.1 Home `/`
- **H1:** Electrical Testing & Commissioning for Substations, Protection and Automation *(working line; the brand line "Keeping your system stable" sits above as an eyebrow)*
- Hero sub-copy: protection relays, SAS/SCADA and substation equipment, **400 V to 765 kV**, based in Hyderabad. CTAs: *Request a quote* and *Call 95812 83853*.
- **Proof strip:** 400 V–765 kV · AIS & GIS · IEC 61850 Ed 1 & 2 · 30 calibrated test instruments · ex-GE leadership.
- **H2 What we do:** 10 mandatory service entries in three groups, each linking to its page.
- **H2 Protection and automation, in depth:** a featured band for Relay Testing + SAS with the supported makes and protocols.
- **H2 Calibrated test equipment:** highlights (Omicron CPC 100, CMC 356, tan δ, SFRA, CB analyser) linking to Equipment.
- **H2 Industries we serve:** generation, transmission, distribution, cement, sugar, steel, refineries.
- **H2 Trusted by:** logo wall (pending Q32).
- **H2 How we work:** survey → test plan → testing → report with CEIG reference. Wording must be based only on stated facts, e.g., the "soft and hard copies" reporting.
- **H2 Leadership:** MD summary.
- **H2 Contact CTA band.**

### 7.2 Services hub `/services/`
- **H1:** Electrical Testing, Commissioning and Engineering Services
- **H2 per group** (Testing & Commissioning / Protection & Automation / Engineering & Support): service cards with one-line scope and key terms.
- **H2 Not sure which service you need?** Short enquiry prompt.

### 7.3 Service page template (all service pages)

1. Breadcrumb → **H1** (client's term) + 2-sentence summary + CTA
2. **H2 Scope:** client's bullet list verbatim, each with a short explanation (only what SPS confirms)
3. **H2 Equipment & assets covered** (voltage classes, equipment types)
4. **H2 Test equipment we use:** pulled from the inventory data (linked, no duplication)
5. **H2 Makes, software & protocols** (where relevant)
6. **H2 Deliverables:** reports (soft and hard copies, CEIG licence reference) [V-live]
7. **H2 Industries:** filtered list
8. **H2 Related services:** 3 cross-links
9. **H2 FAQs:** 3–5 genuine questions, answered only with confirmed facts. FAQ schema is optional; Google limits FAQ rich results, so FAQs are there for users first.
10. CTA band (service pre-selected in the form)

**Service-specific content:**

| Page | H1 | Key H2/H3 content [source] |
|---|---|---|
| Protection Relay Testing | Protection Relay Testing | Numerical relay testing; protection testing (feeder, distance, transformer, busbar, motor, generator, line differential) [V-live]; makes ABB, Hitachi, Siemens, GE, Schneider, SEL [V-client] + others pending Q11; relay coordination & setting recommendations (link to Studies); test kits: CMC 356 OMICRON, Sudhershan 1-ph (EM relays); simulator experience; relay software matrix (App. B, after Q12) |
| Substation Automation & SCADA | Substation Automation Systems (SAS) & SCADA | SAS testing & commissioning; SCADA; Bay Control Units/BCPU/RTU; IEC 61850 Ed 1 & Ed 2; Modbus, DNP3.0, IEC 101/103/104; GOOSE; ICD/SCD/CID engineering; gateway to Load Dispatch Centre; point-to-point testing; interlocks; fibre ring/OTDR; SAT [V-live]; SCADA/HMI software matrix; voltage levels (Q13); PMU/CSD (Q26) |
| Circuit Breaker Testing | Circuit Breaker Testing | ACB, VCB, SF6 [V-client]; IR testing; CRM testing (term per Q5); timer tests; SF6 dew point [V-live]; instruments: CBA-3000 ISA, DCRM analyser, 1/3-pole timers, micro-ohm meter 100 A |
| Transformer Testing | Transformer Testing | All routine tests (list per Q15); Tan Delta (up to 12 kV, Omicron & Eltel); SFRA; DFRA (Q6); PD (Q7); H2 Transformer oil testing & filtration (Q8); power, ICT/GT, auxiliary transformers [V-live] |
| Instrument Transformer Testing | Instrument Transformer Testing: CT & PT | CT; PT; CVT [V-live]; Omicron CT Analyser (Q9); PT polarity kit; CPC 100 |
| Switchgear Testing | LT & HT Switchgear Testing and Commissioning | LT and HT panels; PCC/MCC [V-live]; testing and commissioning |
| Substation & Generator Equipment | Substation and Generator Equipment Testing | Switchyard equipment (isolators, earth switches, LA/SA, reactors, capacitors, busbar stability, cables, earthing & DC systems) [V-live]; generator equipment; CRP & GRP panel testing (Q10); 400 V–765 kV, AIS & GIS |
| Measurement & Diagnostics | Electrical Measurement and Diagnostics | Energy meters & other meters (testing/calibration per Q14; meter types [V-live]); thermography (rewritten); harmonic analysis (3-ph analyser) |
| Power System Studies | Power System Studies | Relay coordination; setting recommendations; short circuit analysis; arc flash studies [V-client]; load flow/energy audit (Q27); ETAP [V-live] |
| Customer Training | Customer Training | Equipment testing; protection testing; SAS [V-client]; protocols; utilities at SPS or customer premises; students/workshops (Q28) |
| ◆ Relay Supply & Retrofitting | Protection Relay Supply and Retrofitting | Sales & supply; EM relay repair; retrofit process (survey → modified scheme drawings → configuration → testing → SCADA integration) [V-live] |
| ◆ O&M Contracts | Operation & Maintenance Contracts: ATC, AMC and Rate Contracts | Scope 400 V–765 kV; industries; periodic testing; reporting [V-live] |
| ◆ Substation Engineering & Design | Substation Engineering and Design | Scheme drawings (CAD/PDF, up to 765 kV); CT/PT/CVT sizing; cable sizing & schedules; earthing layouts; scheme checking [V-live] |
| ◆ Lightning Protection & Earthing | Lightning Protection and Earthing | Supply, installation & testing; maintenance-free earthing; earth resistance testing [V-live] |

### 7.4 Testing Equipment `/testing-equipment/`
- **H1:** Calibrated Electrical Testing Equipment
- **H2 per category** (Circuit breakers / Transformers & IT / Insulation & HV / Injection sources / Measurement & diagnostics / Relay test kits). Each item shows name, spec and "used for →" service links.
- **H2 Equipment rental** (Q23)
- Data table design with mono specs. Filterable by service (progressive enhancement; the full list renders without JS).

### 7.5 Industries `/industries/`
- **H1:** Industries We Serve
- **H2 per verified sector** (power generation, transmission, distribution, cement, sugar, steel, refineries). Each gets 2–3 lines plus links to relevant services. Renewables appear only after Q25.

### 7.6 Clients `/clients/`
- **H1:** Our Clients. A monochrome-on-hover logo grid with accurate names in alt text. Not linked to case studies unless supplied (Q33).

### 7.7 About `/about/`
- **H1:** About SPS Engineering Solutions
- **H2** Who we are (Hyderabad, scope, voltage range) · **H2** Leadership (MD, Q34) · **H2** Mission & vision (tightened, meaning preserved) · **H2** Safety & quality (only stated commitments; CEIG licence per Q31) · **H2** Careers (if no dedicated page)

### 7.8 Contact `/contact/`
- **H1:** Contact SPS Engineering Solutions
- Primary phone (tap-to-call) and email; location/map (Q4); hours (Q4).
- **Enquiry form:** name, company, phone, email, service (pre-filled from the referring page), site location, voltage level (optional), message, optional attachment (later phase).
- Response expectation copy only if the client commits to one.

---

## 8. SEO keyword clusters and keyword-to-page mapping

**Principles.** Each page targets one primary intent. Terms are used the way engineers search (abbreviations and full forms together). There is no keyword stuffing and no promised rankings: the goal is to compete for relevant, qualified searches. Search volumes have **not** been measured in this phase. Validate the clusters with Google Keyword Planner and Search Console data before writing copy (roadmap Phase 2).

**Location modifier:** "Hyderabad" is the only verified location. Telangana/India modifiers depend on Q29.

| Cluster | Primary keyword | Secondary / long-tail | Page |
|---|---|---|---|
| Brand + core | electrical testing and commissioning Hyderabad | electrical testing and commissioning company, substation testing and commissioning services, secondary systems testing | Home |
| Services hub | electrical testing services | substation equipment testing and commissioning, electrical commissioning services India {Q29} | /services/ |
| Relay | protection relay testing | numerical relay testing, relay testing services Hyderabad, relay testing Omicron, ABB/Siemens/GE/Schneider/SEL relay testing, secondary injection testing, relay commissioning | /services/protection-relay-testing/ |
| SAS | substation automation system testing | SAS commissioning, SCADA commissioning substation, IEC 61850 testing, bay control unit commissioning, IEC 104 gateway, DNP3 Modbus integration | /services/substation-automation-scada/ |
| CB | circuit breaker testing | VCB testing, ACB testing, SF6 breaker testing, breaker timing test, contact resistance measurement {Q5}, IR test breaker | /services/circuit-breaker-testing/ |
| Transformer | transformer testing services | tan delta test, SFRA testing, DFRA {Q6}, partial discharge testing, transformer oil testing, transformer oil filtration Hyderabad, transformer routine tests | /services/transformer-testing/ |
| IT | CT PT testing | current transformer testing, CT analyser testing, Omicron CT analyzer, potential transformer testing | /services/instrument-transformer-testing/ |
| Switchgear | switchgear testing and commissioning | HT panel testing, LT panel testing, HT switchgear commissioning | /services/switchgear-testing-commissioning/ |
| Substation/generator | substation equipment testing | switchyard equipment testing, generator testing, control and relay panel testing, CRP panel testing | /services/substation-generator-equipment-testing/ |
| Diagnostics | energy meter testing | energy meter calibration {Q14}, thermography inspection electrical, thermal imaging substation, harmonic analysis power quality | /services/electrical-measurement-diagnostics/ |
| Studies | power system studies | relay coordination study, protection setting calculation, short circuit study, arc flash study, ETAP study | /services/power-system-studies/ |
| Training | protection relay training | SAS training, substation automation training, electrical testing training | /services/customer-training/ |
| Retrofit ◆ | relay retrofitting | electromechanical to numerical relay retrofit, numerical relay supplier Hyderabad | /services/relay-supply-retrofitting/ |
| O&M ◆ | electrical AMC substation | annual testing contract, substation O&M services | /services/operation-maintenance-contracts/ |
| Engineering ◆ | substation engineering services | control and relay panel scheme drawings, substation design | /services/substation-engineering-design/ |
| Earthing ◆ | maintenance free earthing | lightning protection system installation | /services/lightning-protection-earthing/ |
| Equipment | electrical testing equipment | Omicron CPC 100, CMC 356, test equipment rental Hyderabad {Q23} | /testing-equipment/ |

### 8.1 Titles and meta descriptions (drafts, ≤ 60 / ≤ 155 chars)

| Page | Title | Meta description |
|---|---|---|
| Home | Electrical Testing & Commissioning, Hyderabad \| SPS | Protection relay testing, SAS & SCADA, and substation equipment testing and commissioning from 400 V to 765 kV. SPS Engineering Solutions, Hyderabad. |
| Services | Electrical Testing & Commissioning Services \| SPS | Relay testing, substation automation, circuit breaker, transformer, CT/PT and switchgear testing, power system studies and training. |
| Relay | Protection Relay Testing \| ABB, Siemens, GE, SEL \| SPS | Numerical protection relay testing, relay coordination and setting recommendations for ABB, Hitachi, Siemens, GE, Schneider and SEL relays. |
| SAS | Substation Automation (SAS) & SCADA Commissioning \| SPS | SAS, SCADA and Bay Control Unit testing and commissioning. IEC 61850 Ed 1 & 2, Modbus, DNP3.0, IEC 101, 103 and 104. |
| CB | Circuit Breaker Testing: ACB, VCB, SF6 \| SPS | ACB, VCB and SF6 circuit breaker testing: IR testing, CRM testing and timer tests with calibrated breaker analysers. |
| Transformer | Transformer Testing: Tan Delta, SFRA, PD, Oil \| SPS | Transformer routine tests, tan delta, SFRA, DFRA, partial discharge, transformer oil testing and oil filtration. |
| IT | CT & PT Testing with Omicron CT Analyser \| SPS | Current and potential transformer testing using the Omicron CT Analyser. Instrument transformer testing and commissioning. |
| Switchgear | LT & HT Switchgear Testing & Commissioning \| SPS | Testing and commissioning of LT and HT switchgear panels for utilities and industry. |
| Sub/Gen | Substation & Generator Equipment Testing \| SPS | Switchyard equipment, generator equipment and CRP/GRP panel testing for AIS and GIS substations up to 765 kV. |
| Diagnostics | Energy Meter Testing, Thermography & Harmonics \| SPS | Energy meter and meter testing, thermography inspections and harmonic analysis for electrical installations. |
| Studies | Power System Studies: Relay Coordination, Arc Flash \| SPS | Relay coordination, setting recommendations, short circuit analysis and arc flash studies. |
| Training | Protection, Testing & SAS Training \| SPS | Customer training in equipment testing, protection testing and Substation Automation Systems. |
| Equipment | Calibrated Electrical Testing Equipment \| SPS | Omicron CPC 100 and CMC 356, tan delta, SFRA, breaker analysers and 30+ calibrated test instruments. |
| Contact | Contact SPS Engineering Solutions, Hyderabad | Call 95812 83853 or email spsserviceshyd@gmail.com for testing, commissioning and automation enquiries. |

### 8.2 Internal linking
- Hub-and-spoke: Home → Services hub → service pages, with breadcrumbs on all service pages.
- Each service page links to 3 related services, the equipment it uses (Equipment anchors), relevant industries, and Contact (pre-filled).
- Equipment items link back to their services (bidirectional).
- Relay coordination has **one canonical home** (Power System Studies). The Relay page summarises it and links there, which avoids cannibalisation.
- Descriptive anchor text ("transformer SFRA testing"), never "click here".

### 8.3 Technical SEO
- Static HTML, one H1 per page, logical H2/H3 order, trailing-slash canonical URLs, self-referencing canonicals.
- `sitemap.xml` (generated, with real lastmod), `robots.txt`, and the **Search Console verification file preserved**.
- **Redirects** (301) from the old URLs: `/services.html` → `/services/`; `/index.html` → `/`. Old anchors cannot redirect server-side; a small client script can map `#relay` and similar to the new pages on the hub.
- OG/Twitter images per page (a branded template).
- `lang="en-IN"`, favicon set, web manifest.
- No content hidden behind JS. Mega-menu links are present in the HTML.

### 8.4 Structured data
| Type | Where |
|---|---|
| `Organization` + `ElectricalContractor`/`ProfessionalService` (LocalBusiness subtype) with phone, email, address (Q4), areaServed (Q29), founder/employee | Global |
| `WebSite` | Home |
| `Service` (serviceType, provider, areaServed) | Each service page |
| `BreadcrumbList` | All inner pages |
| `FAQPage` | Only where genuine FAQs exist |
| `ItemList` | Services hub, Equipment |

### 8.5 Image SEO
Descriptive filenames (`omicron-cpc-100-test-set.webp`), alt text describing the content (and never claiming an SPS project unless it is one), WebP/AVIF with explicit dimensions, and lazy loading below the fold.

### 8.6 Local SEO (after Q4/Q29)
- Google Business Profile (category e.g. "Electrical engineer" or "Electrical testing service"). NAP must be identical to the site.
- Consistent citations (IndiaMART, Justdial, etc., if the client uses them).
- Reviews strategy (ask satisfied customers).
- Location-specific pages only if SPS has real service coverage and content for them.

---

## 9. Brand and design direction (proposal, not final)

### 9.1 Logo audit
- **Wordmark:** chunky green "SPS" with a gradient from `#3d7804` to `#64ba10`, a **red lightning bolt** (`#f10e09`) cutting through the "P", and a dark grey "ENGINEERING SOLUTIONS" bar beneath.
- **Format:** only a 248×94 PNG exists. **There is no vector logo.** [Rec] Ask the client for the original artwork (AI/CDR/SVG/PDF). If none exists, commission a faithful vector redraw (no redesign) so the logo renders crisply on retina screens and in the header at any size.
- **Character:** energetic and somewhat industrial. Its greens are **yellow-green**, so a cool emerald would fight it. The deep brand green must sit in a compatible hue family.

### 9.2 Direction: "Precision Grid"

The concept is calm, exact and engineered. The site should feel like a well-made test report or a clean single-line diagram: confident whitespace, precise typographic hierarchy, technical data presented beautifully, and the deep green carrying authority.

**Palette (proposal; to be tested against the logo):**

| Role | Token | Proposed value | Notes |
|---|---|---|---|
| Primary deep green | `--green-900` | ≈ `#14301F` | Dark sections, footer, hero overlay |
| Primary green | `--green-700` | ≈ `#1F4A2E` | Buttons, links, key UI |
| Supporting green | `--green-500` | ≈ `#3D7804` (logo) | Small accents, icons, data highlights |
| Green tint | `--green-50` | ≈ `#EEF3EA` | Subtle surfaces |
| Warm white | `--paper` | ≈ `#FAF9F6` | Main background |
| White | `--white` | `#FFFFFF` | Cards, tables |
| Graphite | `--ink` | ≈ `#16191A` | Text |
| Graphite 2 | `--ink-2` | ≈ `#4A5250` | Secondary text |
| Hairline | `--line` | ink at ~12% | Rules, table lines |
| Signal red | `--red` | ≈ `#C8201A` | **Under 2% of the interface:** the logo, a "live" status dot, one hairline accent in the hero, form errors. Never on buttons or large areas. |

Final hex values are chosen in Phase 2 against the actual logo, with WCAG AA contrast verified. Explicitly excluded: gold, gradients (beyond a subtle photo overlay), glassmorphism, rainbow icon colours, and differently coloured cards per service.

**Typography (two candidate pairings, to be chosen in Phase 2):**
- **A (recommended):** *Geist* or *Inter Tight* for headings (tight, engineered) + *Inter* for body + *JetBrains Mono* or *IBM Plex Mono* for specs, ratings and standards (e.g., `IEC 61850 Ed 2`, `765 kV`).
- **B:** *Instrument Sans* headings + *Source Sans 3* body + *IBM Plex Mono*.
- All fonts self-hosted as subset WOFF2 with 2–3 weights.

**Distinctive signature elements (restrained):**
1. **Single-line-diagram linework:** thin graphite/green line drawings in IEC SLD style (breaker, transformer and CT symbols, busbars) used as section dividers, service icons and a subtle hero motif. This gives the site an identity rooted in SPS's actual discipline instead of generic icons.
2. **Spec-sheet layouts:** service pages present scope, voltage classes, makes, protocols and instruments in clean two-column "data plates" with mono labels. Technical credibility *is* the aesthetic.
3. **Voltage scale motif:** a horizontal 400 V → 765 kV scale used once on Home and About to communicate range.
4. **Photography:** large, full-bleed, desaturated-warm grading for consistency, with a deep-green overlay only where text sits on images.

**Layout:** a 12-column grid, generous section spacing (96–160 px desktop), max text measure ~68ch, square-ish corners (2–4 px), hairline borders instead of shadows, and minimal card use.

### 9.3 Deliverable before implementation
A **2–3 screen visual concept** (Home hero + one service page + mobile nav) for approval, with the palette and type pairing decided there.

---

## 10. Image and asset reuse strategy

| Asset | Source | Decision |
|---|---|---|
| SPS logo PNG | Original | **Use**; obtain or redraw a vector (§9.1) |
| Favicon | Original | Regenerate from the vector (ICO/SVG/PNG set) |
| 16 customer logos | Original | **Use if permitted (Q32).** Normalise to a uniform monochrome display with full colour on hover/focus; never distort. Use `11-n.svg` to identify slot 11. |
| 6 equipment photos + 10 gallery kit images | Original | **Use**, but they are low resolution (150–600 px) and inconsistent. Present them as uniform cut-outs on warm-white tiles. Replace with real photos when available. |
| CPC 100 / CP TD1 photo | Original | **Use.** Model labels are visible, so it is credible. |
| Retrofit before/after | Original | **Use**; labelled and genuinely informative |
| Three line icons (relay, breaker, transformer) | Original | **Replace** with the new SLD-style icon set (consistency) |
| hero-bg, operator, services/1, 6-1/2/3, 9, 12, 13, top-services/relay.jpeg | Old site, look like stock | **Do not reuse until the licence is confirmed (Q36).** If licensed, use them sparingly and never present them as SPS projects. |
| 8 Wikimedia Commons photos | Previous redesign | **Transitional only.** CC0 ones (3) may be used without visible credit; CC BY/BY-SA ones need attribution. [Rec] Use a credits page instead of on-image captions, or replace them. |
| `ceo.png` | Original | Discard (generic avatar) |
| services/10.png, 14.jpeg (archive) | Archive | Discard (stock-like / too small) |

**Highest-impact recommendation:** a **half-day professional photo shoot** of SPS engineers, test equipment and (with permission) real sites. Authentic photography is the single biggest credibility upgrade available. Until then, rely on equipment cut-outs, the SLD illustration system and a small set of licensed or CC0 photos.

---

## 11. UX, animation and responsive principles

**UX**
- Every page answers three questions within the first viewport: *what is this service, what does it cover, how do I contact SPS.*
- **Persistent contact:** header phone + "Request a quote". Sticky bottom bar on mobile (Call · Email · Enquire).
- **Service finder** on Home and the hub: choose a type of equipment (Relay / Breaker / Transformer / CT-PT / Switchgear / SAS / Meter) to go to the right page. It works as plain links without JS.
- Forms: few required fields, inline validation, clear success state, service pre-filled from context.
- Technical tables are responsive: stacked label/value pairs on mobile, with no horizontal scroll for core content.

**Animation (purposeful, restrained)**
- Durations 150–300 ms for UI and ≤ 600 ms for reveals. One easing family.
- Allowed: subtle fade/translate reveal (once, ≤ 16 px), SLD line "draw-on" for the hero motif, mega-menu fade, image hover scale ≤ 1.03, number/scale reveal for the voltage range.
- Not allowed: parallax, scroll-jacking, auto-playing carousels, cursor effects, looping decorative motion.
- `prefers-reduced-motion` disables all non-essential motion.

**Responsive**
- Mobile-first breakpoints at about 480 / 768 / 1024 / 1280 / 1536 px. Fluid type with `clamp()`.
- Test at 360, 390, 768, 1024, 1280, 1440 and 1920 px.
- Touch targets ≥ 44 px. The mega-menu becomes accordions on mobile.

---

## 12. Technical redevelopment recommendations

**Framework [Rec]: Astro (static output) on Vercel.**
- Why: a content-heavy multi-page marketing site with about 20 pages and growing (possible insights). Astro gives component templates, content collections (typed data for services and equipment), a built-in image optimisation pipeline (AVIF/WebP, dimensions), sitemap integration, zero JS by default and partial hydration only where needed (form, menu). The existing `src/data/*.mjs` ports directly into content collections.
- Alternative: extend the current zero-dependency generator. This is viable and dependency-free, but every feature above has to be hand-built, so it suits only a very small site. Next.js is heavier than this site needs.

**Hosting:** Vercel (already configured), static build, custom domain `spsserviceshyd.in` (Q38). Redirects go in `vercel.json` (or `vercel.ts`). Preview deployments for client review.

**Enquiry form:** a server-side endpoint (a Vercel Function) that validates input, sends to spsserviceshyd@gmail.com via a transactional email integration (provider chosen in the implementation phase), stores nothing it does not need, and has spam protection (honeypot + rate limit/bot check). A `mailto:` fallback stays visible. *No form data is collected before a privacy page exists.*

**Analytics:** privacy-friendly (e.g., Vercel Web Analytics) with events for phone clicks, email clicks and form submissions. Google Search Console stays verified.

**Repository hygiene (in the implementation phase, with approval):** move root-level downloaded files into `source-original/download/`; stop committing build output; keep `source-original/` and add the archive's three new files as reference; retire the content-check test in favour of a fact-coverage test.

**Content model:** a `services` collection (slug, group, client terms, scope, equipment refs, protocols, makes, industries, FAQs, status: `mandatory | retained | pending`), plus `equipment`, `clients`, `industries` and `site` (contacts). Pending items do not render until confirmed, so unconfirmed content is controlled by a data flag rather than code.

---

## 13. Performance, accessibility and QA requirements

**Performance budgets (mobile, 4G, mid-range device)**
- LCP ≤ 2.0 s, CLS ≤ 0.05, INP ≤ 200 ms. Lighthouse Performance ≥ 95 on all templates.
- JS ≤ 30 KB gzipped per page (excluding the form page) and CSS ≤ 40 KB gzipped.
- Fonts: ≤ 3 WOFF2 files preloaded, with `font-display: swap` and metric-matched fallbacks.
- Hero image ≤ 150 KB AVIF/WebP with `fetchpriority="high"`. Everything else lazy.
- No third-party scripts other than analytics.

**Accessibility: WCAG 2.2 AA**
- Contrast ≥ 4.5:1 for text (3:1 for large text and UI). Red is never the only signal.
- Keyboard: full menu/mega-menu operation, visible focus, skip link, no focus traps except modal menus (with Esc).
- Semantic landmarks, correct heading order, labelled form fields with error association, `aria-live` status.
- Alt text policy (§8.5). Logos named. Decorative SLD art set to `aria-hidden`.
- Reduced motion respected. 200% zoom and 320 px reflow without loss.

**QA checklist (automated where possible)**
- Playwright: every page at 7 viewports; link checker (internal + anchors); form validation and submission (staging); mobile menu; no console errors.
- Lighthouse CI on each template. axe-core accessibility scan with 0 serious/critical issues.
- **Fact-coverage test:** asserts every mandatory client term (§4) appears on its mapped page, and that **no** old primary contact (9052269804, relay@…) appears unless approved.
- SEO checks: unique titles and descriptions, one H1, canonical, sitemap contains all indexable pages, robots, valid JSON-LD (Rich Results Test), redirects return 301, and the verification file is served.
- Cross-browser: Chrome, Safari (iOS), Firefox and Edge. Real-device check on Android + iPhone.
- Content proof-read by the client's engineer before launch (technical accuracy sign-off).

---

## 14. Phased implementation roadmap

| Phase | Scope | Output | Gate |
|---|---|---|---|
| **0: Client inputs** (parallel) | Answers to Q1–Q40, vector logo, address, permissions, photos | Confirmed fact sheet | Required before content is finalised (not before design starts) |
| **1: Audit & blueprint** | This document | `docs/redevelopment-blueprint.md` | ✅ **Awaiting your approval** |
| **2: Design system & concept** | Palette and type tested against the logo; SLD icon set; Home hero, service page and mobile concepts; keyword volume validation | Design tokens, concept screens | Client approves the visual direction |
| **3: Foundation build** | Astro project, content collections migrated from `src/data`, layout, header/mega-menu, footer, tokens, image pipeline, SEO head, JSON-LD, sitemap, redirects, verification file | Running preview deployment | Internal QA |
| **4: Pages & content** | Home, hub, 10 mandatory service pages, Equipment, About, Contact; then retained pages as each is confirmed; copywriting from verified facts | Full content preview | Client technical review |
| **5: Form, analytics, legal** | Form endpoint + email delivery, spam protection, privacy page, analytics events | Working enquiries | Test submissions received |
| **6: QA & launch** | Full QA suite, Lighthouse, axe, cross-device, content sign-off; DNS/domain cut-over; Search Console sitemap submission | Production launch | Client sign-off |
| **7: Post-launch** | Google Business Profile, citations, Search Console monitoring, technical articles (`/insights/`), real photography swap-in | Ongoing | Monthly review |

**Phase 2 can start immediately after approval.** It does not depend on client answers. Content pages in Phase 4 are built with pending items hidden by data flags, so unanswered questions never block the build and never leak unverified claims.

---

## Appendix A: equipment inventory (verbatim source) [V-live]

"Calibrated Testing Primary Equipments we have":
1. Tandelta test Kit upto 12kv, Omicron & Eltel Make. · 2. Circuit Breaker Analyser (CBA-3000) - ISA make. · 3. High potential Testing kit (HI Pot) - 80kv DC / 70kv AC. · 4. Circuit Breaker Timer – CRM kit. · 5. Sweep Frequency Analyser. · 6. Winding Resistance meter-10A. · 7. Earth Resistace meter. · 8. Loading Transformer for primary injection upto 2000A. · 9. Secondary Injection kit of 50A & 100A. · 10. Battery & Hand Operated Megger upto 5kv. · 11. Single phase variac/Dimmerstat. · 12. Multimeters-Fluke. · 13. Tong tester. · 14. CT Clamp meter-to measure mA & mV. · 15. 1-pole & 3-pole Timers- CB timing test. · 16. Frequency Generator 45Hz to 55Hz. · 17. Three phase Shifter-500VA. · 18. Step-Up Transformer, 1.5KVA, 230v, 5kv. · 19. Phase angle meter (3-ph metering). · 20. SF6 Dew point measuring Instrument. · 21. CT analyser-secondary. · 22. Thermography Equipment for Temp Scanning. · 23. Leakage current Analyzer (3rd Harmonic test). · 24. 3-ph Harmonic Analyzer. · 25. Circuit Breaker analyser with DCRM. · 26. Primary current and Multifunction test kit (CPC 100). · 27. PT Polarity test kit. · 28. Phase Sequence Indicator. · 29. Winding Turns Ratio tester 3-PH. · 30. Micro Ohm Meter DC current (100A).

Relay test kits: Single Phase Secondary Injection kit – Sudhershan insulation make (EM relays only); Three Phase Numerical Secondary Injection Kit – CMC 356 OMICRON energy make; calibrated Fluke multimeters; configuration laptops.

**Gaps relative to the new requirements:** no listed instrument for PD, oil testing, oil filtration or DFRA (Q6–Q8), and the CT analyser make is not stated (Q9).

## Appendix B: relay and SAS software matrix (verbatim source) [V-live]

| Manufacturer | Relay software |
|---|---|
| ABB/Hitachi | PCM 600 |
| GE/Alstom Grid | Enervista UR & 8-Series Setup; Micom S1 Agile |
| SIEMENS | DIGSI4, DIGSI5 |
| Schneider Electric | EASERGY STUDIO, GBD, Esetup Easergy Pro |
| SEL | SURVALENT, ZENON, ACSELERATOR ⚠ Q12 |
| NR Electric | CSPC |
| Toshiba | RSM100, GSC1000 |

| Manufacturer | SCADA / HMI software |
|---|---|
| ABB/Hitachi | MICROSCADA |
| GE/Alstom Grid | A-View, GE Simplicity, DS AGILE |
| SIEMENS | SICAM PAS, SICAM 230 HMI, WINCC HMI, TOOL BOX II |
| Schneider Electric | PACIS, ECOSUI, VJEO CITECT |
