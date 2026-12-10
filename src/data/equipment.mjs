// Testing equipment listed by SPS on its original website ("…Equipments we have").
// `source` keeps the exact original wording; `name` + `spec` carry every value and make
// in it and add nothing. The categories are an editorial grouping for scanning.
//
// NOTE: the original heading said "Calibrated". Calibration status is awaiting client
// confirmation (register Q39), so the site does NOT advertise the list as calibrated
// and does not use the item count as a credibility claim.

export const items = {
  1: { name: 'Tan delta test kit', spec: 'Up to 12 kV · Omicron & Eltel make', source: 'Tandelta test Kit upto 12kv, Omicron & Eltel Make.' },
  2: { name: 'Circuit breaker analyser', spec: 'CBA-3000 · ISA make', source: 'Circuit Breaker Analyser (CBA-3000) - ISA make.' },
  3: { name: 'High potential test kit (Hi-Pot)', spec: '80 kV DC / 70 kV AC', source: 'High potential Testing kit (HI Pot) - 80kv DC / 70kv AC.' },
  4: { name: 'Circuit breaker timer', spec: 'CRM kit', source: 'Circuit Breaker Timer – CRM kit.' },
  5: { name: 'Sweep frequency analyser', spec: '', source: 'Sweep Frequency Analyser.' },
  6: { name: 'Winding resistance meter', spec: '10 A', source: 'Winding Resistance meter-10A.' },
  7: { name: 'Earth resistance meter', spec: '', source: 'Earth Resistace meter.' },
  8: { name: 'Loading transformer for primary injection', spec: 'Up to 2000 A', source: 'Loading Transformer for primary injection upto 2000A.' },
  9: { name: 'Secondary injection kit', spec: '50 A & 100 A', source: 'Secondary Injection kit of 50A & 100A.' },
  10: { name: 'Battery & hand-operated Megger', spec: 'Up to 5 kV', source: 'Battery & Hand Operated Megger upto 5kv.' },
  11: { name: 'Single-phase variac / dimmerstat', spec: '', source: 'Single phase variac/Dimmerstat.' },
  12: { name: 'Multimeters', spec: 'Fluke', source: 'Multimeters-Fluke.' },
  13: { name: 'Tong tester', spec: '', source: 'Tong tester.' },
  14: { name: 'CT clamp meter', spec: 'Measures mA & mV', source: 'CT Clamp meter-to measure mA & mV.' },
  15: { name: '1-pole & 3-pole timers', spec: 'CB timing test', source: '1-pole & 3-pole Timers- CB timing test.' },
  16: { name: 'Frequency generator', spec: '45 Hz to 55 Hz', source: 'Frequency Generator 45Hz to 55Hz.' },
  17: { name: 'Three-phase shifter', spec: '500 VA', source: 'Three phase Shifter-500VA.' },
  18: { name: 'Step-up transformer', spec: '1.5 kVA · 230 V / 5 kV', source: 'Step-Up Transformer, 1.5KVA, 230v, 5kv.' },
  19: { name: 'Phase angle meter', spec: '3-ph metering', source: 'Phase angle meter (3-ph metering).' },
  20: { name: 'SF6 dew point measuring instrument', spec: '', source: 'SF6 Dew point measuring Instrument.' },
  21: { name: 'CT analyser', spec: 'Secondary', source: 'CT analyser-secondary.' },
  22: { name: 'Thermography equipment', spec: 'Temperature scanning', source: 'Thermography Equipment for Temp Scanning.' },
  23: { name: 'Leakage current analyser', spec: '3rd harmonic test', source: 'Leakage current Analyzer (3rd Harmonic test).' },
  24: { name: '3-phase harmonic analyser', spec: '', source: '3-ph Harmonic Analyzer.' },
  25: { name: 'Circuit breaker analyser', spec: 'With DCRM', source: 'Circuit Breaker analyser with DCRM.' },
  26: { name: 'Primary current & multifunction test kit', spec: 'CPC 100', source: 'Primary current and Multifunction test kit (CPC 100).' },
  27: { name: 'PT polarity test kit', spec: '', source: 'PT Polarity test kit.' },
  28: { name: 'Phase sequence indicator', spec: '', source: 'Phase Sequence Indicator.' },
  29: { name: 'Winding turns ratio tester', spec: '3-phase', source: 'Winding Turns Ratio tester 3-PH.' },
  30: { name: 'Micro-ohm meter', spec: '100 A DC', source: 'Micro Ohm Meter DC current (100A).' },
  // Relay test kits (original Services page, "Calibrated Test Kits used for Testing Protection Relays").
  k2: { name: 'Three-phase numerical secondary injection kit', spec: 'CMC 356 · OMICRON', source: 'Three Phase Numerical Secondary Injection Kit – CMC 356 OMICRON energy make.' },
  k1: { name: 'Single-phase secondary injection kit', spec: 'Sudhershan Insulation · electromechanical relays only', source: 'Single Phase Secondary Injection kit - Sudhershan insulation make - Used only for Testing Electromechanical relays.' },
};

export const categories = [
  { id: 'relay-test-sets', title: 'Relay test sets & injection', items: ['k2', 'k1', 9, 8, 26] },
  { id: 'circuit-breakers', title: 'Circuit breakers', items: [2, 25, 4, 15, 30, 20] },
  { id: 'transformers', title: 'Transformers & instrument transformers', items: [6, 29, 5, 21, 27, 1] },
  { id: 'insulation', title: 'Insulation & high voltage', items: [3, 10, 18, 23, 7] },
  { id: 'sources', title: 'Test sources', items: [11, 16, 17] },
  { id: 'measurement', title: 'Measurement & diagnostics', items: [24, 22, 19, 14, 13, 12, 28] },
].map((c) => ({ ...c, items: c.items.map((n) => ({ n, ...items[n] })) }));

export const allIds = Object.keys(items);

// Product photographs from the original website (manufacturer product imagery).
// Alt text describes only what is visible; model names only where printed on the unit.
export const photos = {
  cmc356: { key: 'equipment/omicron-cmc-356-relay-test-set', alt: 'OMICRON CMC 356 three-phase relay test set, front panel' },
  cpc100: { key: 'equipment/omicron-cpc-100-cp-td1', alt: 'OMICRON CPC 100 and CP TD1 test units' },
  testPanel: { key: 'equipment/test-panel-meters-selector-switches', alt: 'Test panel with meters, selector switches and a wiring diagram inside the door' },
  caseKit1: { key: 'equipment/portable-test-instrument-case', alt: 'Portable test instrument in a rugged carrying case' },
  caseKit2: { key: 'equipment/portable-test-instrument-case-front', alt: 'Portable test instrument in a rugged carrying case, front view' },
  multimeters: { key: 'equipment/fluke-multimeters', alt: 'Three Fluke digital multimeters' },
};
