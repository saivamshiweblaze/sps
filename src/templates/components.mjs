// Shared visual components: the feeder-bay single-line diagram (the site's signature
// illustration) and the switchgear panel elevation. Both are drawn by hand in SVG using
// conventional single-line symbols; they are ILLUSTRATIVE and labelled as such.
import { esc } from './layout.mjs';

/**
 * Element ids used by services (src/data/services.mjs `sld`):
 *   iso (disconnector), la (surge arrester), cb, ct, pt, tr, relay, bcu, meter, lt, gen
 * opts.hl: ids to highlight; opts.tags: { id: '01', … } numbered tags (home hero)
 */
export function sld({ hl = [], tags = {}, title = 'Typical feeder bay — single line' } = {}) {
  const H = new Set(hl);
  const g = (id, inner) => `<g class="el${H.has(id) ? ' hl' : ''}" data-el="${id}">${inner}${tag(id)}</g>`;
  const tagPos = {
    relay: [62, 160], bcu: [140, 246], cb: [242, 134], tr: [254, 300], ct: [238, 170],
    lt: [196, 424], gen: [352, 470], meter: [380, 166], iso: [242, 82], la: [88, 92], pt: [330, 246],
  };
  function tag(id) {
    if (!tags[id]) return '';
    const [x, y] = tagPos[id];
    return `<g class="tag"><rect x="${x}" y="${y}" width="24" height="15" rx="1"/><text x="${x + 12}" y="${y + 10.5}" text-anchor="middle">${esc(tags[id])}</text></g>`;
  }
  const earth = (x, y) => `<path class="w w-thin" d="M${x - 10} ${y}h20M${x - 6} ${y + 5}h12M${x - 2} ${y + 10}h4"/>`;
  return `<svg class="sld${H.size ? ' has-hl' : ''}" viewBox="0 0 440 540" role="img" aria-label="${esc(title)} (illustrative)">
  <title>${esc(title)} (illustrative)</title>
  <!-- HV bus -->
  <path class="w bus draw" style="--len:360" d="M40 50H400"/>
  <text x="40" y="38" class="t-strong">HV BUS</text>
  ${g('iso', `<path class="w draw" style="--len:30;--d:.2s" d="M220 50V78"/><path class="w" d="M220 78L233 103"/><path class="w" d="M213 106H227"/><text x="196" y="96" text-anchor="end">DS</text>`)}
  ${g('la', `<path class="w w-thin draw" style="--len:130;--d:.3s" d="M220 64H120V86"/><rect class="w fillw" x="112" y="86" width="16" height="30"/><path class="w w-thin" d="M120 92V110M116 105l4 5 4-5"/><path class="w w-thin" d="M120 116V128"/>${earth(120, 128)}<text x="104" y="106" text-anchor="end">LA</text>`)}
  <path class="w draw" style="--len:26;--d:.4s" d="M220 106V132"/>
  ${g('cb', `<rect class="w fillw" x="206" y="132" width="28" height="28"/><path class="w w-thin" d="M212 138l16 16M228 138l-16 16"/><text x="196" y="128" text-anchor="end">CB</text>`)}
  <path class="w draw" style="--len:134;--d:.5s" d="M220 160V294"/>
  ${g('ct', `<circle class="w fillw" cx="220" cy="200" r="10"/><path class="w" d="M220 186V214"/><text x="196" y="182" text-anchor="end">CT</text>`)}
  ${g('pt', `<path class="w w-thin" d="M220 232H310V247"/><circle class="w fillw" cx="310" cy="256" r="9"/><circle class="w fillw" cx="310" cy="270" r="9"/><text x="326" y="276">PT</text>`)}
  ${g('relay', `<path class="sec" d="M210 200H134"/><rect class="w fillw" x="74" y="184" width="60" height="32"/><text x="104" y="204" text-anchor="middle" class="t-strong">RELAY</text><path class="trip" d="M104 184V146H206"/>`)}
  ${g('bcu', `<path class="sec" d="M104 216V250"/><rect class="w fillw" x="74" y="250" width="60" height="30"/><text x="104" y="269" text-anchor="middle" class="t-strong">BCU</text><path class="sec" d="M74 265H44M74 200H44M44 186V320"/><text x="36" y="306" transform="rotate(-90 36 306)">IEC 61850</text>`)}
  ${g('meter', `<path class="sec" d="M230 200H346"/><circle class="w fillw" cx="360" cy="200" r="14"/><text x="360" y="204" text-anchor="middle" class="t-strong">Wh</text>`)}
  ${g('tr', `<circle class="w fillw" cx="220" cy="318" r="24"/><circle class="w" cx="220" cy="352" r="24" style="fill:none"/><text x="256" y="340">TR</text>`)}
  <path class="w draw" style="--len:34;--d:.8s" d="M220 376V410"/>
  <!-- LV bus -->
  <path class="w bus draw" style="--len:340;--d:.9s;stroke-width:3" d="M60 410H400"/>
  <text x="400" y="400" text-anchor="end" class="t-strong">LV BUS</text>
  ${g('lt', `<path class="w w-thin" d="M92 410V428M132 410V428M172 410V428"/><rect class="w fillw" x="85" y="428" width="14" height="14"/><rect class="w fillw" x="125" y="428" width="14" height="14"/><rect class="w fillw" x="165" y="428" width="14" height="14"/><path class="w w-thin" d="M92 442V462M132 442V462M172 442V462M88 456l4 6 4-6M128 456l4 6 4-6M168 456l4 6 4-6"/><rect class="sec" x="72" y="418" width="120" height="54"/><text x="72" y="488">LT / HT PANELS</text>`)}
  ${g('gen', `<path class="w" d="M320 410V430"/><rect class="w fillw" x="313" y="430" width="14" height="14"/><path class="w" d="M320 444V472"/><circle class="w fillw" cx="320" cy="496" r="24"/><text x="320" y="494" text-anchor="middle" class="t-strong" style="font-size:13px">G</text><path class="w w-thin" d="M312 505q4-5 8 0t8 0"/>`)}
</svg>`;
}

/** Drawing-sheet frame with an engineering title block. */
export function drawingSheet(inner, { subject = 'Typical feeder bay', note = 'Illustrative · NTS' } = {}) {
  return `<div class="sheet">
  <div class="sheet-grid" aria-hidden="true"></div>
  <div class="sheet-body">${inner}</div>
  <div class="title-block" aria-hidden="true">
    <div>Drawing<b>${esc(subject)}</b></div>
    <div>Client<b>SPS Engineering</b></div>
    <div>Scale<b>${esc(note)}</b></div>
  </div>
</div>`;
}

/** Front elevation of an HT switchgear panel with numbered compartments (switchgear page). */
export function panelDiagram() {
  return `<svg class="panel-dia" viewBox="0 0 520 420" role="img" aria-label="Front elevation of a switchgear panel with numbered compartments (illustrative)">
  <title>Switchgear panel elevation (illustrative)</title>
  <rect class="w fillw" x="60" y="20" width="180" height="370"/>
  <rect class="w fillw" x="240" y="20" width="180" height="370"/>
  <!-- panel A compartments -->
  <rect class="w soft" x="72" y="32" width="156" height="92"/>
  <circle class="w fillw" cx="100" cy="62" r="13"/><circle class="w fillw" cx="140" cy="62" r="13"/><rect class="w fillw" x="168" y="46" width="48" height="34"/>
  <path class="w" d="M86 100h120"/>
  <rect class="w" x="72" y="136" width="156" height="150"/>
  <rect class="w fillw" x="104" y="160" width="92" height="104"/>
  <path class="w" d="M120 180l60 60M180 180l-60 60" style="stroke-width:1"/>
  <rect class="w" x="72" y="298" width="156" height="80"/>
  <path class="w" d="M110 310v56M150 310v56M190 310v56" style="stroke-width:1"/>
  <!-- panel B -->
  <rect class="w soft" x="252" y="32" width="156" height="92"/>
  <circle class="w fillw" cx="280" cy="62" r="13"/><circle class="w fillw" cx="320" cy="62" r="13"/><rect class="w fillw" x="348" y="46" width="48" height="34"/>
  <rect class="w" x="252" y="136" width="156" height="150"/><rect class="w fillw" x="284" y="160" width="92" height="104"/>
  <rect class="w" x="252" y="298" width="156" height="80"/>
  <path class="w" d="M60 6h360" style="stroke-width:3"/>
  <!-- callouts -->
  <g><path class="w" d="M228 62h40" style="stroke-width:.8"/><text x="436" y="66">01</text></g>
  <path class="w" d="M408 62h22" style="stroke-width:.8"/>
  <path class="w" d="M408 210h22" style="stroke-width:.8"/><text x="436" y="214">02</text>
  <path class="w" d="M408 338h22" style="stroke-width:.8"/><text x="436" y="342">03</text>
  <path class="w" d="M420 6h10" style="stroke-width:.8"/><text x="436" y="10">04</text>
  <text x="60" y="408">PANEL A</text><text x="240" y="408">PANEL B</text>
</svg>`;
}
