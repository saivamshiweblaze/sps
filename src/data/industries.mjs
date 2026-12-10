// Sectors named on the original website [live]:
//   "We offer Services to Power Generation Plants, Transmission, Distribution & Industries of Various domains."
//   "...PCC/MCC panels of various industries including Cement Plants, Sugar Plants, Steel Plants, Refineries, and Power Plants."
// Descriptions say what SPS's published services cover in each setting; they make no project claims.
// Renewables (solar) is withheld until confirmed (register Q25).

export const industries = [
  {
    id: 'power-generation',
    name: 'Power generation',
    text: 'Generator equipment and GRP panels, generator transformers, auxiliary systems and plant switchgear.',
    services: ['substation-generator-equipment-testing', 'protection-relay-testing', 'transformer-testing'],
  },
  {
    id: 'transmission',
    name: 'Transmission',
    text: 'AIS and GIS substations up to 765 kV: switchyard equipment, protection, SAS and SCADA to the Load Dispatch Centre.',
    services: ['substation-automation-scada', 'substation-generator-equipment-testing', 'protection-relay-testing'],
  },
  {
    id: 'distribution',
    name: 'Distribution',
    text: 'Distribution substations, HT switchgear, feeder protection, instrument transformers and energy metering.',
    services: ['switchgear-testing-commissioning', 'instrument-transformer-testing', 'electrical-measurement-diagnostics'],
  },
  {
    id: 'steel',
    name: 'Steel plants',
    text: 'HT/LT switchgear, PCC/MCC panels, motor and transformer protection, and harmonic analysis.',
    services: ['switchgear-testing-commissioning', 'protection-relay-testing', 'electrical-measurement-diagnostics'],
  },
  {
    id: 'cement',
    name: 'Cement plants',
    text: 'Plant substations, HT/LT switchgear, PCC/MCC panels and protection relays.',
    services: ['switchgear-testing-commissioning', 'protection-relay-testing', 'circuit-breaker-testing'],
  },
  {
    id: 'sugar',
    name: 'Sugar plants',
    text: 'Generator and plant electrical systems, switchgear and protection.',
    services: ['substation-generator-equipment-testing', 'switchgear-testing-commissioning', 'protection-relay-testing'],
  },
  {
    id: 'refineries',
    name: 'Refineries',
    text: 'Plant substations, switchgear, protection, transformers and thermography.',
    services: ['protection-relay-testing', 'transformer-testing', 'electrical-measurement-diagnostics'],
  },
];
