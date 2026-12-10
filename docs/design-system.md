# Design system: Precision Grid

The site should read like a well-kept engineering drawing set: exact, calm, and confident. Its visual language comes from the work itself. Single-line diagrams, drawing-sheet title blocks, schedules and spec tables replace generic marketing cards.

All tokens live in `:root` in `src/styles/main.css`.

## Colour

| Token | Value | Use |
|---|---|---|
| `--green-700` | `#1f4a2d` | Primary: buttons, links, accents |
| `--green-900` / `--green-950` | `#11291a` / `#0c1f13` | Dark bands, CTA band, footer |
| `--green-600` | `#2b6238` | Hover, active states |
| `--green-logo` | `#3d7804` | Sampled from the logo's yellow-green; used sparingly so the logo stays the brightest green |
| `--green-lime` | `#8ccf45` | Accent on dark only (eyebrows, voltage scale) |
| `--green-50` / `--green-100` | `#eef2ea` / `#dfe7d8` | Tints, highlighted SLD elements |
| `--paper` / `--paper-2` / white | `#f7f5ef` / `#efece3` / `#fff` | Surfaces |
| `--ink` / `--ink-2` / `--ink-3` | `#141815` / `#454d47` / `#5f6761` | Text: primary, body, supporting |
| `--red` | `#c8201a` | Logo red. **Only** for the protection trip path in diagrams, the header "live" dot and form errors |

There are no gradients, no gold and no glass effects.

**Measured contrast (WCAG 2.1):**

| Pair | Ratio |
|---|---|
| ink on paper | 16.4:1 |
| ink-2 on paper | 8.0:1 |
| ink-3 on paper | 5.4:1 |
| ink-3 on paper-2 | 4.9:1 |
| green-700 on paper | 9.3:1 |
| paper on green-900 | 14.2:1 |
| lime on green-900 | 8.2:1 |
| red on paper | 5.2:1 |

Every text pair passes AA, and axe reports 0 colour-contrast violations across 19 pages.

## Type

**Fonts.** Both are self-hosted WOFF2 with their OFL licences in `public/assets/fonts/`:
- **Archivo** (variable: weight 100–900, width 62–125%) for display and body. Headlines use a slightly expanded width (`font-stretch: 103–112%`), which gives the engineered, instrument-panel tone without a second display face.
- **IBM Plex Mono** (400/500) for labels, eyebrows, reference numbers, table headers and drawing annotations.

**Scale.** The scale is fluid, using `clamp()`:

| Role | Size |
|---|---|
| Display | 2.375 → 4.375rem |
| H2 | 1.5 → 2.25rem |
| Body | 1.0625rem, line height 1.6 |

Reading text is never below 15px.

**Preload.** Only `archivo-var.woff2` is preloaded.

## Layout

- 12-column grid in a 1360px wrap; gutters 24px.
- Corner radius 2px, so components look ruled rather than rounded.
- Hairline rules (`--line`) and a heavier ink rule open each list or table. This replaces card shadows.
- Equal-column grids use `minmax(0, 1fr)` so intrinsic image or text widths can never push the page wider than the screen. Two mobile overflow bugs were fixed this way during QA.

## Signature components

| Component | Where | Notes |
|---|---|---|
| **Single-line diagram (SLD)** | Home hero, every service page head | One hand-drawn feeder bay in SVG: isolator, LA, CB, CT, PT, transformer, relay, BCU, meter, LT/HT panels, generator. A service page highlights its own elements (`hl`). On the home page, hovering the legend highlights each element via CSS `:has()`, with no script. The trip path is the only red. Labelled "Illustrative · NTS". |
| **Drawing sheet + title block** | Around the SLD | A frame with Drawing / Client / Scale cells, like a real drawing sheet. |
| **Spec rail** | Home hero | Four verified facts in a ruled strip: 400 V–765 kV, AIS & GIS, IEC 61850 Ed 1 & 2, Ex General Electric. |
| **Schedule** | Home services | Numbered 01–10, in the same order as the hero legend and mega menu. |
| **Scope list** | Service pages | Numbered term + description rows, using the client's exact terms. |
| **Data tables** | Equipment, CB matrix | Ruled tables that stack on mobile. |
| **Panel elevation** | Switchgear page | Compartment callouts 01–04. |
| **Voltage scale band** | Home | A full-bleed photo with a 400 V → 765 kV rule. |

## Motion

All motion is optional and has a purpose:
- **Reveal on scroll.** Opacity plus 12px, applied only under `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`, so content never stays hidden without JS.
- **SLD.** A one-time stroke draw.
- **Menus.** 180ms fades.

With `prefers-reduced-motion: reduce`, nothing animates. QA verifies this.

## Homepage directions explored

Three directions were explored before building:

| | Direction | Strength | Weakness |
|---|---|---|---|
| A | **Bay as navigator.** The hero is an SLD whose numbered elements map to the ten services. | Unmistakably this company; it explains the scope instantly to an engineer. | Abstract for non-technical buyers on its own. |
| B | **Spec-sheet editorial.** Large typographic headline, ruled spec rail, numbered schedules. | Calm, credible, fast, and scales to every page. | Can feel austere without imagery. |
| C | **Full-bleed photography.** A big switchyard photo with an overlaid headline. | Immediate impact. | No real SPS photography exists yet (register Q35). Third-party photos would carry the hero and imply they show SPS work. It reads like every competitor's site. |

**Chosen: A + B.** The editorial headline and spec rail (B) sit beside the drawing-sheet SLD and its numbered legend (A). Photography (C) is used below the fold in a supporting role, always captioned "Illustrative photo" with credit. When SPS supplies its own site photography, the voltage-scale band is the natural place to feature it.

## Imagery rules

- Third-party photos are Wikimedia Commons only (CC0 / CC BY / CC BY-SA). Each is captioned "Illustrative photo · author · licence" and listed on `/credits/`.
- No image implies it shows SPS staff, sites or projects.
- Equipment photos and customer logos come from the client's existing site.
- All images are WebP with a PNG/JPEG fallback, `srcset`, explicit `width`/`height`, and `loading="lazy"` below the fold.
