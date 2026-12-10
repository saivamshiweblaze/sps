# Client confirmation register

These items need SPS Engineering Solutions to confirm them before the site says more. Question numbers match `docs/redevelopment-blueprint.md` §5.

**Current handling** describes what the live build does today. When an answer arrives, update the data file named in that column.

Status key:
- **Open**: not yet answered.
- **Held**: the content exists in the data files but is not published.
- **Safe default**: the site publishes only what is already verified.

## Contacts and company

| Q | Question | Current handling | Status |
|---|---|---|---|
| Q1 | Keep +91 9052269804 as a secondary number? | Not published anywhere. The QA and coverage tests fail if it appears. | Safe default |
| Q2 | Is relay@spsserviceshyd.in active? | Not published. Primary email is spsserviceshyd@gmail.com. | Safe default |
| Q3 | Is 9581283853 on WhatsApp? | No WhatsApp CTA (`contact.whatsapp: false` in `src/data/site.mjs`). Set to `true` after confirmation. The coverage test must then be relaxed too. | Open |
| Q4 | Office address, map pin, hours, Google Business Profile | Only "Hyderabad, Telangana, India" is published (page footer and JSON-LD `addressLocality`/`addressRegion`). | Open |

## Technical terminology

| Q | Question | Current handling | Status |
|---|---|---|---|
| Q5 | What does **CRM** mean? | Written exactly as "CRM tests", never expanded. A test blocks common guessed expansions. | Open |
| Q6 | What does **DFRA** mean, and with which instrument? | Written as "DFRA", never expanded. | Open |
| Q7 | Partial Discharge: instrument, online/offline, assets | Listed as a client-stated service, with no instrument claimed. | Open |
| Q8 | Oil testing / filtration: which tests, own machine? | "Transformer oil testing" and "Oil filtration" are listed. No test list or capacity is given. | Open |
| Q9 | Omicron CT Analyser: model and ownership | Named as the client wrote it. It is not listed as owned equipment. | Open |
| Q10 | **GRP** expansion | Written as "GRP", never expanded. "CRP" is also written as-is. Prose separately uses the old site's phrase "control and relay panels", but never as a definition of CRP. | Open |
| Q11 | Brand styling ABB/Hitachi, GE/Alstom; other makes | Listed separately: ABB, Hitachi, Siemens, GE, Schneider, SEL. | Open |
| Q12 | SEL software row (Survalent, zenon, AcSELerator) | Row withheld. | Held |
| Q13 | "440 kV" vs 400 kV | Only "400 V to 765 kV" and "up to 765 kV" are published. | Safe default |
| Q14 | Meters: testing vs calibration; accreditation | Worded as "Energy meters and all meters". Calibration and accreditation are not claimed. | Open |
| Q15 | Transformer "all routine tests": list to publish | The phrase "All routine tests" is used. No test is listed that SPS has not stated. | Open |
| Q16 | Breaker voltage classes; overhaul service | Testing only. "Breaker service" is held (pending items). | Open |
| Q17 | Generator equipment: which tests | Stated as "Generator equipment" testing, without a detailed test list. | Open |

## Services not in the new brief

These are held in `src/data/services.mjs` with `status: 'pending'` and are not built, linked or listed in the sitemap. To publish one, set its status to `'confirmed'` and rebuild.

| Q | Service | Data slug | Status |
|---|---|---|---|
| Q18, Q19 | Relay supply and retrofitting | `relay-supply-retrofitting` | Held |
| Q20 | Substation engineering and design | `substation-engineering-design` | Held |
| Q21 | O&M, AMC, ATC and rate contracts | `operation-maintenance-contracts` | Held |
| Q22 | Lightning protection and earthing | `lightning-protection-earthing` | Held |
| Q23 | Test equipment rental | `pendingItems` | Held |
| Q24 | Industrial automation | `pendingItems` | Held |
| Q25 | Renewable / solar support | `pendingItems` | Held |
| Q26 | PLCC, FOTE, OLTE, PMU, CSD | `pendingItems` | Held |
| Q27 | Load flow studies, energy auditing | `pendingItems` | Held |
| Q28 | Student training / workshops | `pendingItems` | Held |

## Credibility content

| Q | Question | Current handling | Status |
|---|---|---|---|
| Q29 | Service area (Telangana / South India / pan-India) | No area claim beyond the Hyderabad base. No location pages. | Open |
| Q30 | Year established, team size, certifications | None published. | Open |
| Q31 | CEIG licence number | The live-site sentence about reports carrying the CEIG licence number is kept. The number itself is not published. | Open |
| Q32 | Permission for customer logos; identify slot 11 | 15 logos from the existing site are shown. The unidentified "apt" monogram is held. (`source-original/archive/11-n.svg` turned out to be Amara Raja, so it does not identify slot 11.) | Open |
| Q33 | Project references, testimonials | None published. | Open |
| Q34 | MD years of experience, photograph | "10+ years of experience in the protection field" (live-site wording). No photograph. | Open |
| Q35 | Real SPS site, team or equipment photography | Third-party illustrative photos are used, captioned and credited. | Open |
| Q36 | Old-site images that look like stock | Not used in the new build. Originals are kept only in `source-original/`. | Safe default |
| Q37 | Careers: hiring? | No careers page. | Open |
| Q38 | Production domain and Search Console access | Built for `https://spsserviceshyd.in`. The verification file is at the root. | Open |
| Q39 | Equipment calibration status | The word "calibrated" is not used. A test blocks "30 calibrated instruments" claims. | Open |
| Q40 | "Omicron" vs "OMICRON" | Prose uses "Omicron" (client's form). Equipment model names use "OMICRON CMC 356" and "OMICRON CPC 100". | Open |

## Activation items (not content)

| Item | Needed from | Current state |
|---|---|---|
| Resend account via the Vercel Marketplace, `RESEND_API_KEY` | Site owner (Vercel account) | **Not provisioned.** The endpoint returns `503 not_configured` and the form shows the phone and email fallback. |
| Verified sender domain in Resend (`spsserviceshyd.in` DNS records) and `ENQUIRY_FROM` | Domain owner | Not done |
| Staging delivery test to spsserviceshyd@gmail.com | After the two items above | **Not yet tested.** Only dry-run and unit-tested delivery so far. |
| Vercel Firewall rate-limit rule on `/api/enquiry` | Site owner | Recommended (see `docs/deployment.md`) |
| Third-party photo licences | n/a | CC0 / CC BY / CC BY-SA, credited on `/credits/` (`source-photography/credits.json`) |
