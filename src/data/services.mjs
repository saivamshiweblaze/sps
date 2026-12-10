// Service catalogue: single source of truth for service pages, the mega-menu,
// the services hub, the sitemap, structured data and the content-coverage test.
//
// status:
//   'mandatory' — supplied by the client in the redevelopment brief; published.
//   'confirmed' — historical service the client has confirmed is still offered; published.
//   'pending'   — historical service awaiting confirmation; NOT rendered anywhere public.
// To publish a retained service after confirmation, change its status to 'confirmed'.
//
// Wording rules (docs/redevelopment-blueprint.md §4):
//   - `scope[].term` is the client's exact term and is rendered verbatim.
//   - CRM, DFRA and GRP are never expanded (register Q5, Q6, Q10).
//   - Facts about SPS come from the client brief [client] or the original site [live].
//     Short explanations of what a test is are general engineering descriptions, not claims.
//   - `equipment` lists item numbers from src/data/equipment.mjs (things SPS listed as its own).

export const services = [
  // ───────────────────────────── Protection & Automation ─────────────────────────────
  {
    slug: 'protection-relay-testing',
    status: 'mandatory',
    group: 'protection',
    name: 'Protection Relay Testing',
    short: 'Numerical relay testing, protection testing, coordination and settings.',
    h1: 'Protection Relay Testing',
    eyebrow: 'Relay testing · Secondary systems',
    title: 'Protection Relay Testing | ABB, Siemens, GE, SEL | SPS',
    description:
      'Numerical protection relay testing, relay coordination and setting recommendations for ABB, Hitachi, Siemens, GE, Schneider and SEL relays. Hyderabad.',
    lead:
      'Testing and commissioning of numerical protection relays from ABB, Hitachi, Siemens, GE, Schneider and SEL — with relay coordination and setting recommendations — for power generation, transmission, distribution and industrial networks.',
    keywords: { primary: 'protection relay testing', secondary: ['relay testing', 'numerical relay testing', 'secondary injection testing', 'relay testing Omicron', 'relay coordination'] },
    sld: ['relay', 'ct', 'cb'],
    image: { key: 'photography/relay-panels', alt: 'Row of control and relay panels with protection relays, meters and annunciators' },
    scope: [
      { term: 'Numerical relay testing', text: 'Secondary-injection testing of microprocessor-based and numerical relays against their applied settings, using a three-phase numerical test set.' },
      { term: 'ABB, Hitachi, Siemens, GE, Schneider and SEL', text: 'Relays from the major manufacturers, tested and configured with each manufacturer’s own software.' },
      { term: 'Protection testing', text: 'Functional testing of protection schemes: feeder management, distance, transformer, busbar, motor, generator and line differential protection.' },
      { term: 'Relay coordination', text: 'Grading of protective devices so that the relay closest to a fault operates first and upstream relays act as time-graded back-up.' },
      { term: 'Setting recommendations', text: 'Relay settings derived from the coordination study, then applied and verified by test on site.' },
    ],
    makes: ['ABB', 'Hitachi', 'Siemens', 'GE', 'Schneider', 'SEL'],
    sections: [
      {
        type: 'list',
        id: 'functions',
        h2: 'Protection functions we configure and test',
        intro: 'Configuration and testing of all major protection relays, across makes.',
        items: [
          'Feeder management protection',
          'Distance protection',
          'Transformer protection',
          'Busbar protection',
          'Motor protection',
          'Generator protection',
          'Line differential protection',
          'Electromechanical and auxiliary relays',
        ],
      },
      {
        type: 'table',
        id: 'software',
        h2: 'Relay configuration software',
        intro: 'Each manufacturer’s relays are set and interrogated with that manufacturer’s own tool.',
        head: ['Manufacturer', 'Software tool'],
        rows: [
          ['ABB/Hitachi', 'PCM 600'],
          ['GE/Alstom Grid', 'EnerVista UR & 8-Series Setup (GE relays), MiCOM S1 Agile (Alstom relays)'],
          ['Siemens', 'DIGSI 4, DIGSI 5'],
          ['Schneider Electric', 'Easergy Studio, GBD, eSetup Easergy Pro'],
        ],
        // SEL row withheld until corrected by the client (register Q12).
      },
      {
        type: 'prose',
        id: 'test-sets',
        h2: 'Test sets, including Omicron',
        paragraphs: [
          'Three-phase numerical secondary injection testing is carried out with an OMICRON CMC 356. A single-phase secondary injection kit (Sudhershan Insulation make) is used only for electromechanical relays.',
          'Our engineers also work hands-on with customer-owned relay test systems at site, including Omicron, Megger MPRT and SMRT, Pulsar, Freja 300, Ponovo and ISA.',
        ],
      },
      {
        type: 'prose',
        id: 'panels',
        h2: 'Control and relay panels, 400 V to 765 kV',
        paragraphs: [
          'Erection, testing and commissioning of high-, medium- and low-voltage control and relay panels from 400 V to 765 kV, for power generation plants, transmission, distribution and industries.',
        ],
      },
    ],
    equipment: ['k2', 'k1', 9, 8, 26],
    faqs: [
      { q: 'Which protection relay makes do you test?', a: 'Numerical relays from ABB, Hitachi, Siemens, GE, Schneider and SEL, as well as electromechanical and auxiliary relays.' },
      { q: 'Do you use Omicron test equipment?', a: 'Yes. Three-phase numerical secondary injection testing is done with an OMICRON CMC 356, and our engineers also work with customer-owned Omicron, Megger, Pulsar, Freja, Ponovo and ISA test sets at site.' },
      { q: 'Can you recommend relay settings as well as test them?', a: 'Yes. Relay coordination and setting recommendations are part of this service, and are also available as a standalone power system study.' },
    ],
    related: ['power-system-studies', 'substation-automation-scada', 'instrument-transformer-testing', 'customer-training'],
  },
  {
    slug: 'substation-automation-scada',
    status: 'mandatory',
    group: 'protection',
    name: 'Substation Automation (SAS) & SCADA',
    short: 'SAS, SCADA and Bay Control Units over IEC 61850 and telecontrol protocols.',
    h1: 'Substation Automation Systems (SAS) & SCADA',
    eyebrow: 'SAS · SCADA · Secondary systems',
    title: 'Substation Automation (SAS) & SCADA Commissioning | SPS',
    description:
      'SAS, SCADA and Bay Control Unit testing and commissioning. IEC 61850 Edition 1 & 2, Modbus, DNP3.0, IEC 101, 103 and 104. Secondary systems integration.',
    lead:
      'Testing and commissioning of Substation Automation Systems, SCADA and Bay Control Units — engineered and integrated over IEC 61850 Edition 1 and Edition 2, Modbus, DNP3.0, IEC 101, IEC 103 and IEC 104.',
    keywords: { primary: 'substation automation system testing', secondary: ['SAS commissioning', 'SCADA commissioning', 'IEC 61850', 'bay control unit', 'secondary systems'] },
    sld: ['bcu', 'relay', 'meter'],
    image: { key: 'photography/scada-control-room', alt: 'Substation control room with SCADA operator consoles and monitors' },
    scope: [
      { term: 'Substation Automation Systems', text: 'Architecture, database, network and HMI engineering, then testing and commissioning through to site acceptance.' },
      { term: 'SCADA', text: 'HMI clients and gateways configured, and communication established with the Load Dispatch Centre.' },
      { term: 'Bay Control Units', text: 'Bay Control Units, Bay Control & Protection Units and RTUs configured to the scheme, with interlocks and remote operation checked.' },
      { term: 'IEC 61850 Edition 1 and Edition 2', text: 'IED communication, GOOSE configuration between IEDs, and ICD, SCD and CID file engineering.' },
      { term: 'Modbus, DNP3.0, IEC 101, IEC 103 and IEC 104', text: 'Device, protection and telecontrol communication alongside IEC 61850.' },
      { term: 'Secondary systems', text: 'Protection, control, metering and interlocking circuits tested together with the automation layer above them.' },
    ],
    protocols: [
      ['IEC 61850 Edition 1', 'Substation communication, IED data models, GOOSE'],
      ['IEC 61850 Edition 2', 'Substation communication, IED data models, GOOSE'],
      ['Modbus', 'Device communication'],
      ['DNP3.0', 'SCADA telemetry and control'],
      ['IEC 101', 'Telecontrol, serial'],
      ['IEC 103', 'Protection equipment communication'],
      ['IEC 104', 'Telecontrol over TCP/IP, gateway to control centre'],
    ],
    sections: [
      {
        type: 'steps',
        id: 'commissioning',
        h2: 'How an SAS is engineered and commissioned',
        intro: 'The activities below are the ones SPS carries out on SAS projects, in the order they normally occur on site.',
        items: [
          ['Architecture', 'System architecture engineered by number of bays, for voltage levels from 11 kV to 765 kV.'],
          ['Database', 'Database developed to the engineered architecture; SAS software and hardware installations verified at site with the customer present.'],
          ['Network', 'Rings formed with configured Ethernet fibre switches and LIUs; fibre-optic splicing and OTDR testing; all IEDs brought onto a single network.'],
          ['IED engineering', 'ICD, SCD and CID files created; ICD files imported into the system configurator and addressed.'],
          ['Bay level', 'Bay Control Units, BCPUs and RTUs configured to the scheme; digital inputs and outputs addressed in the database and checked at scheme and HMI level.'],
          ['Protection & GOOSE', 'Protection relays set for communication, and GOOSE configured between IEDs.'],
          ['HMI & gateway', 'HMI clients and Gateway-101/104 configured; HMI graphics adapted to the customer’s application logic; communication established with the Load Dispatch Centre.'],
          ['Interlocks & logic', 'Interlocks configured in BCUs; remote operation of isolators and breakers checked; auto-reclose, synchro-check, CVT/PT selection and normal/transfer-mode logic tested for each bus arrangement.'],
          ['Signals', 'Point-to-point testing of all protection, metering and control gateway signals in coordination with the Load Dispatch Centre; SLD and metering checks at BCU and HMI level.'],
          ['Records & time', 'Auto disturbance recorder configured and tested; GPS time synchronisation integrated.'],
          ['Integration', 'Third-party bays and IEDs integrated into existing substation SCADA.'],
          ['SAT', 'Site acceptance testing.'],
        ],
      },
      {
        type: 'table',
        id: 'platforms',
        h2: 'SAS platforms and SCADA/HMI software',
        intro: 'SAS products we have worked on, by manufacturer.',
        head: ['Manufacturer', 'SCADA / HMI software'],
        rows: [
          ['ABB/Hitachi', 'MicroSCADA'],
          ['GE/Alstom Grid', 'A-View, GE Simplicity, DS Agile'],
          ['Siemens', 'SICAM PAS, SICAM 230 HMI, WinCC HMI, Toolbox II'],
          ['Schneider Electric', 'PACiS, EcoSUI, Vijeo Citect'],
        ],
      },
    ],
    equipment: [],
    faqs: [
      { q: 'Which communication protocols do you work with?', a: 'IEC 61850 Edition 1 and Edition 2, Modbus, DNP3.0, IEC 101, IEC 103 and IEC 104.' },
      { q: 'Can you integrate third-party IEDs into an existing SCADA?', a: 'Yes. Integrating third-party bays and IEDs into an existing substation SCADA is part of our SAS work.' },
      { q: 'Do you test the gateway to the Load Dispatch Centre?', a: 'Yes. We configure Gateway-101/104 and carry out point-to-point testing of protection, metering and control signals in coordination with the Load Dispatch Centre.' },
    ],
    related: ['protection-relay-testing', 'customer-training', 'substation-generator-equipment-testing', 'switchgear-testing-commissioning'],
  },

  // ───────────────────────────── Testing & Commissioning ─────────────────────────────
  {
    slug: 'circuit-breaker-testing',
    status: 'mandatory',
    group: 'testing',
    name: 'Circuit Breaker Testing',
    short: 'ACB, VCB and SF6 breakers: IR, CRM and timer tests.',
    h1: 'Circuit Breaker Testing',
    eyebrow: 'ACB · VCB · SF6',
    title: 'Circuit Breaker Testing: ACB, VCB, SF6 | SPS Engineering',
    description:
      'ACB, VCB and SF6 circuit breaker testing: IR tests, CRM tests and timer tests, with circuit breaker analysers and timers. SPS Engineering Solutions, Hyderabad.',
    lead:
      'Testing of ACB, VCB and SF6 circuit breakers — IR tests, CRM tests and timer tests — with circuit breaker analysers and timers from our own test equipment.',
    keywords: { primary: 'circuit breaker testing', secondary: ['VCB testing', 'ACB testing', 'SF6 circuit breaker testing', 'breaker timing test', 'IR test'] },
    sld: ['cb'],
    image: { key: 'photography/hv-circuit-breakers', alt: 'Outdoor high-voltage circuit breakers in a substation switchyard' },
    scope: [
      { term: 'ACB', text: 'Air circuit breakers in LT switchgear.' },
      { term: 'VCB', text: 'Vacuum circuit breakers in HT switchgear.' },
      { term: 'SF6 circuit breakers', text: 'Gas-insulated breakers in switchyards, including SF6 gas dew point measurement.' },
      { term: 'IR tests', text: 'Insulation resistance measurement with battery and hand-operated insulation testers up to 5 kV.' },
      { term: 'CRM tests', text: 'Carried out with our circuit breaker timer – CRM kit.' },
      { term: 'Timer tests', text: 'Opening and closing times and pole discrepancy, measured with 1-pole and 3-pole timers and a circuit breaker analyser.' },
    ],
    matrix: {
      h2: 'Breaker types and tests',
      cols: ['IR tests', 'CRM tests', 'Timer tests'],
      rows: ['ACB', 'VCB', 'SF6 circuit breakers'],
    },
    sections: [
      {
        type: 'prose',
        id: 'why',
        h2: 'Why breaker tests matter',
        paragraphs: [
          'A protection relay is only as good as the breaker it trips. Timing, contact condition and insulation all change with operating duty and age, so they are measured at commissioning and checked again during periodic maintenance.',
        ],
      },
    ],
    equipment: [2, 25, 4, 15, 30, 20, 10],
    faqs: [
      { q: 'Which circuit breakers do you test?', a: 'ACB, VCB and SF6 circuit breakers.' },
      { q: 'Which tests are included?', a: 'IR tests, CRM tests and timer tests, plus SF6 gas dew point measurement on SF6 breakers.' },
    ],
    related: ['switchgear-testing-commissioning', 'protection-relay-testing', 'substation-generator-equipment-testing', 'instrument-transformer-testing'],
  },
  {
    slug: 'transformer-testing',
    status: 'mandatory',
    group: 'testing',
    name: 'Transformer Testing',
    short: 'Routine tests, Tan Delta, SFRA, DFRA, PD, oil tests and filtration.',
    h1: 'Transformer Testing',
    eyebrow: 'Routine tests · Diagnostics · Oil',
    title: 'Transformer Testing: Tan Delta, SFRA, PD & Oil | SPS',
    description:
      'Transformer routine tests, Tan Delta, SFRA, DFRA, Partial Discharge (PD), transformer oil testing and oil filtration. SPS Engineering Solutions, Hyderabad.',
    lead:
      'All routine tests, Tan Delta, SFRA, DFRA and Partial Discharge (PD) testing, plus transformer oil testing and oil filtration — for power transformers, ICTs, generator transformers and auxiliary transformers.',
    keywords: { primary: 'transformer testing', secondary: ['tan delta test', 'SFRA testing', 'partial discharge testing', 'transformer oil testing', 'oil filtration'] },
    sld: ['tr'],
    image: { key: 'photography/power-transformer-yard', alt: 'Oil-filled power transformer with bushings and radiators in a substation yard' },
    scope: [
      { term: 'All routine tests', text: 'The routine test programme for the transformer, at commissioning or during maintenance.' },
      { term: 'Tan Delta', text: 'Dissipation factor of winding and bushing insulation, with tan delta test kits up to 12 kV (Omicron and Eltel make).' },
      { term: 'SFRA', text: 'Sweep frequency response analysis: the winding response is compared with a reference to reveal mechanical movement or deformation.' },
      { term: 'DFRA', text: 'DFRA testing, scoped to the transformer and your requirement.' },
      { term: 'Partial Discharge (PD)', text: 'Partial discharge measurement to identify localised insulation defects.' },
      { term: 'Transformer oil testing', text: 'Testing of transformer insulating oil.' },
      { term: 'Oil filtration', text: 'Filtration of transformer oil.' },
    ],
    sections: [
      {
        type: 'list',
        id: 'types',
        h2: 'Transformers we test',
        items: ['Power transformers', 'ICT / generator transformers', 'Auxiliary transformers'],
      },
      {
        type: 'prose',
        id: 'diagnostics',
        h2: 'From routine tests to diagnostics',
        paragraphs: [
          'Routine tests confirm that a transformer is fit to energise. Diagnostic tests — Tan Delta, SFRA, DFRA and PD — look further, at the condition of insulation and the mechanical integrity of windings, and are most useful when repeated against a baseline over the life of the unit.',
        ],
      },
    ],
    equipment: [1, 5, 6, 29, 26, 10, 3],
    faqs: [
      { q: 'Which transformer tests do you carry out?', a: 'All routine tests, Tan Delta, SFRA, DFRA and Partial Discharge (PD) testing, transformer oil testing and oil filtration.' },
      { q: 'Which transformers do you test?', a: 'Power transformers, ICT/generator transformers and auxiliary transformers.' },
    ],
    related: ['instrument-transformer-testing', 'substation-generator-equipment-testing', 'circuit-breaker-testing', 'electrical-measurement-diagnostics'],
  },
  {
    slug: 'instrument-transformer-testing',
    status: 'mandatory',
    group: 'testing',
    name: 'Instrument Transformer Testing',
    short: 'CT and PT testing, including the Omicron CT Analyser.',
    h1: 'Instrument Transformer Testing (CT & PT)',
    eyebrow: 'CT · PT · Omicron CT Analyser',
    title: 'CT & PT Testing with Omicron CT Analyser | SPS Engineering',
    description:
      'Current Transformer (CT) and Potential Transformer (PT) testing, including CT testing with the Omicron CT Analyser. Instrument transformer testing, Hyderabad.',
    lead:
      'Testing of Current Transformers (CT) and Potential Transformers (PT) for protection and metering circuits, including CT testing with the Omicron CT Analyser.',
    keywords: { primary: 'CT PT testing', secondary: ['current transformer testing', 'potential transformer testing', 'Omicron CT Analyser', 'instrument transformer testing'] },
    sld: ['ct', 'pt'],
    image: null,
    scope: [
      { term: 'Current Transformers (CT)', text: 'Protection and metering CTs, tested before they are relied on by relays and meters.' },
      { term: 'Potential Transformers (PT)', text: 'PTs (and CVTs) for protection, synchronising and metering, including polarity checks.' },
      { term: 'Omicron CT Analyser', text: 'CT testing with the Omicron CT Analyser.' },
    ],
    sections: [
      {
        type: 'prose',
        id: 'why',
        h2: 'Why instrument transformers are tested first',
        paragraphs: [
          'Every protection relay and energy meter sees the power system only through its CTs and PTs. A wrong ratio, reversed polarity or saturating core produces correct-looking numbers from the wrong primary values — so instrument transformers are verified before protection and metering are commissioned.',
        ],
      },
      {
        type: 'list',
        id: 'types',
        h2: 'Instrument transformers covered',
        items: ['Current transformers (CT)', 'Potential transformers (PT)', 'Capacitor voltage transformers (CVT)'],
      },
    ],
    equipment: [26, 21, 27, 8, 10, 19],
    faqs: [
      { q: 'Do you test CTs with the Omicron CT Analyser?', a: 'Yes. CT testing with the Omicron CT Analyser is part of our instrument transformer testing service.' },
      { q: 'Do you also test PTs?', a: 'Yes — potential transformers, as well as CVTs, including polarity checks.' },
    ],
    related: ['protection-relay-testing', 'electrical-measurement-diagnostics', 'transformer-testing', 'substation-generator-equipment-testing'],
  },
  {
    slug: 'switchgear-testing-commissioning',
    status: 'mandatory',
    group: 'testing',
    name: 'LT & HT Switchgear Testing',
    short: 'Testing and commissioning of LT and HT switchgear panels.',
    h1: 'LT & HT Switchgear Testing and Commissioning',
    eyebrow: 'LT panels · HT panels',
    title: 'LT & HT Switchgear Testing & Commissioning | SPS',
    description:
      'Testing and commissioning of LT and HT switchgear panels, including PCC and MCC panels, for utilities and industry. SPS Engineering Solutions, Hyderabad.',
    lead:
      'Testing and commissioning of LT and HT switchgear panels — breakers, protection, instrument transformers, metering and control — for utilities and industrial plants.',
    keywords: { primary: 'switchgear testing and commissioning', secondary: ['HT panel testing', 'LT panel testing', 'HT switchgear commissioning', 'PCC MCC panel testing'] },
    sld: ['lt', 'cb'],
    image: null,
    scope: [
      { term: 'LT switchgear panels', text: 'Low-voltage switchgear, including PCC and MCC panels.' },
      { term: 'HT switchgear panels', text: 'Medium- and high-voltage switchgear panels.' },
      { term: 'Testing and commissioning', text: 'Every panel function proven before energisation: breakers, protection, CT/PT circuits, metering, control and interlocks.' },
    ],
    panel: true, // renders the panel-elevation diagram
    sections: [],
    equipment: [10, 3, 9, 30, 12, 28],
    faqs: [
      { q: 'Do you commission both LT and HT switchgear?', a: 'Yes. We test and commission both LT and HT switchgear panels, including PCC and MCC panels.' },
    ],
    related: ['circuit-breaker-testing', 'protection-relay-testing', 'instrument-transformer-testing', 'electrical-measurement-diagnostics'],
  },
  {
    slug: 'substation-generator-equipment-testing',
    status: 'mandatory',
    group: 'testing',
    name: 'Substation & Generator Equipment',
    short: 'Switchyard equipment, generator equipment, CRP and GRP panels.',
    h1: 'Substation & Generator Equipment Testing',
    eyebrow: 'Switchyard · Generator · CRP · GRP',
    title: 'Substation Equipment Testing and Commissioning | SPS',
    description:
      'Substation equipment testing and commissioning: switchyard equipment, generator equipment, CRP and GRP panels, in AIS and GIS substations up to 765 kV.',
    lead:
      'Substation equipment testing and commissioning — switchyard equipment, generator equipment, and CRP and GRP panels — in AIS and GIS substations up to 765 kV.',
    keywords: { primary: 'substation equipment testing and commissioning', secondary: ['switchyard equipment testing', 'generator testing', 'CRP panel testing', 'GRP panel testing'] },
    sld: ['iso', 'la', 'cb', 'ct', 'pt', 'tr', 'gen'],
    image: { key: 'photography/switchyard-gantries', alt: 'High-voltage switchyard with lattice gantries, conductors and outdoor equipment' },
    scope: [
      { term: 'Switchyard equipment', text: 'Primary equipment in AIS and GIS substations up to 765 kV.' },
      { term: 'Generator equipment', text: 'Generator primary tests and generator protection.' },
      { term: 'CRP panels', text: 'CRP panel testing.' },
      { term: 'GRP panels', text: 'GRP panel testing.' },
    ],
    sections: [
      {
        type: 'list',
        id: 'switchyard',
        h2: 'Switchyard equipment we test and commission',
        items: [
          'Power transformers, ICT/generator transformers, auxiliary transformers',
          'Instrument transformers — CT, PT, CVT',
          'Bus and line reactors, capacitors',
          'Circuit breakers, isolators and disconnectors',
          'Lightning and surge arresters',
          'Earth switches and power cables',
          'Busbar stability checks',
          'Earthing and DC system testing',
        ],
      },
      {
        type: 'prose',
        id: 'panels',
        h2: 'Control and relay panels, 400 V to 765 kV',
        paragraphs: [
          'Erection, testing and commissioning of control and relay panels from 400 V to 765 kV, and testing and commissioning of primary and secondary equipment in AIS and GIS substations up to 765 kV.',
        ],
      },
    ],
    equipment: [26, 6, 29, 7, 23, 3, 10, 8],
    faqs: [
      { q: 'Up to which voltage do you test substation equipment?', a: 'Primary and secondary equipment in AIS and GIS substations up to 765 kV, and control and relay panels from 400 V to 765 kV.' },
    ],
    related: ['transformer-testing', 'circuit-breaker-testing', 'instrument-transformer-testing', 'protection-relay-testing'],
  },
  {
    slug: 'electrical-measurement-diagnostics',
    status: 'mandatory',
    group: 'testing',
    name: 'Measurement & Diagnostics',
    short: 'Energy meters and all meters, thermography, harmonic analysis.',
    h1: 'Electrical Measurement & Diagnostics',
    eyebrow: 'Energy meters · Thermography · Harmonics',
    title: 'Energy Meter Testing, Thermography & Harmonics | SPS',
    description:
      'Testing of energy meters and all other meters, thermography of panels and switchyard equipment, and harmonic analysis. SPS Engineering Solutions, Hyderabad.',
    lead:
      'Testing of energy meters and all other meters, thermography of panels and equipment, and harmonic analysis of electrical networks.',
    keywords: { primary: 'energy meter testing', secondary: ['energy meters', 'thermography', 'thermal imaging electrical', 'harmonic analysis', 'meter testing'] },
    sld: ['meter'],
    image: null,
    scope: [
      { term: 'All meters', text: 'Panel and switchboard meters of every type used in substations and plants.' },
      { term: 'Energy meters', text: 'Single-phase and three-phase energy meters.' },
      { term: 'Thermography', text: 'Thermal imaging of panels, joints, terminations and switchyard equipment without contact with live parts.' },
      { term: 'Harmonic analysis', text: 'Three-phase harmonic measurement of electrical networks.' },
    ],
    sections: [
      {
        type: 'list',
        id: 'meters',
        h2: 'Meters',
        items: [
          'Single- and three-phase energy meters',
          'Ammeters',
          'Voltmeters',
          'Active, reactive and apparent power meters',
          'Frequency meters',
          'Power factor meters',
          'Transformer oil temperature meters',
        ],
      },
      {
        type: 'prose',
        id: 'thermography',
        h2: 'Thermography',
        paragraphs: [
          'A thermal scan shows how much heat is being generated inside a panel or at a joint, so the cause can be analysed without anyone touching the live system. Developing faults are located before they fail, and repairs can be planned instead of forced by an outage.',
        ],
      },
      {
        type: 'prose',
        id: 'harmonics',
        h2: 'Harmonic analysis',
        paragraphs: [
          'Non-linear loads such as drives and rectifiers inject harmonic currents that heat transformers, cables and capacitors and can disturb protection and metering. Measuring them is the first step to deciding whether mitigation is needed.',
        ],
      },
    ],
    equipment: [24, 23, 22, 19, 14, 13, 12],
    faqs: [
      { q: 'Which meters do you test?', a: 'Single- and three-phase energy meters, ammeters, voltmeters, active, reactive and apparent power meters, frequency meters, power factor meters and transformer oil temperature meters.' },
    ],
    related: ['instrument-transformer-testing', 'power-system-studies', 'switchgear-testing-commissioning', 'transformer-testing'],
  },

  // ───────────────────────────── Engineering & Support ─────────────────────────────
  {
    slug: 'power-system-studies',
    status: 'mandatory',
    group: 'engineering',
    name: 'Power System Studies',
    short: 'Relay coordination, setting recommendations, short circuit and arc flash.',
    h1: 'Power System Studies',
    eyebrow: 'Coordination · Short circuit · Arc flash',
    title: 'Power System Studies: Relay Coordination & Arc Flash | SPS',
    description:
      'Relay coordination, setting recommendations, short circuit analysis and arc flash studies, carried out in ETAP and delivered as reports. SPS, Hyderabad.',
    lead:
      'Relay coordination, setting recommendations, short circuit analysis and arc flash studies — carried out in ETAP and delivered to the customer as reports.',
    keywords: { primary: 'power system studies', secondary: ['relay coordination study', 'setting recommendations', 'short circuit analysis', 'arc flash study', 'ETAP'] },
    sld: ['relay', 'cb'],
    image: null,
    scope: [
      { term: 'Relay coordination', text: 'Time–current grading of relays and protective devices across the network.' },
      { term: 'Setting recommendations', text: 'Final relay settings, issued from the coordination study.' },
      { term: 'Short circuit analysis', text: 'Fault levels at each bus, for equipment ratings and protection settings.' },
      { term: 'Arc flash study', text: 'Incident energy at equipment, to inform working practice and protective equipment.' },
    ],
    flow: [
      ['Short circuit analysis', 'Fault levels at every bus'],
      ['Relay coordination', 'Devices graded against those fault levels'],
      ['Setting recommendations', 'Final settings issued as a report'],
      ['Arc flash study', 'Incident energy with the chosen settings'],
      ['Relay testing', 'Settings applied and verified on site'],
    ],
    sections: [
      {
        type: 'prose',
        id: 'connected',
        h2: 'One model, four answers',
        paragraphs: [
          'The studies build on each other. Short circuit results set the currents that relays must discriminate between; the coordination study turns those into settings; and the arc flash study evaluates the incident energy that results from those settings. Because SPS also tests protection relays, recommended settings can be applied and verified in the field by the same team.',
        ],
      },
    ],
    equipment: [],
    faqs: [
      { q: 'Which software do you use for power system studies?', a: 'Studies are carried out in ETAP, and reports are submitted to the customer.' },
      { q: 'Can you apply the recommended settings on site?', a: 'Yes. Our protection relay testing team can apply and verify the settings in the relays.' },
    ],
    related: ['protection-relay-testing', 'electrical-measurement-diagnostics', 'customer-training', 'substation-automation-scada'],
  },
  {
    slug: 'customer-training',
    status: 'mandatory',
    group: 'engineering',
    name: 'Customer Training',
    short: 'Training in equipment testing, protection testing and SAS.',
    h1: 'Customer Training',
    eyebrow: 'Equipment testing · Protection testing · SAS',
    title: 'Protection, Testing & SAS Training | SPS Engineering',
    description:
      'Customer training in equipment testing, protection testing and Substation Automation Systems (SAS), at our premises or yours. SPS Engineering, Hyderabad.',
    lead:
      'Practical training in equipment testing, protection testing and Substation Automation Systems — for utility customers, at our premises or yours.',
    keywords: { primary: 'protection relay training', secondary: ['SAS training', 'substation automation training', 'equipment testing training'] },
    sld: ['relay', 'bcu', 'cb'],
    image: null,
    scope: [
      { term: 'Equipment testing', text: 'Testing, operation and maintenance of primary equipment such as circuit breakers, CTs, PTs/CVTs, power transformers and isolators.' },
      { term: 'Protection testing', text: 'Numerical relays: parameter settings and configuration of feeder, motor, generator, distance, line/current differential, transformer and busbar protection relays. Electromechanical relay training is also available.' },
      { term: 'Substation Automation Systems', text: 'Bay Control Units, Bay Control & Protection Units, Remote Terminal Units and SCADA, and the communication protocols used in SAS.' },
    ],
    sections: [
      {
        type: 'prose',
        id: 'where',
        h2: 'Who and where',
        paragraphs: ['Training is provided to utility customers, either at our premises or at the customer’s premises.'],
      },
    ],
    equipment: [],
    faqs: [
      { q: 'Where is training delivered?', a: 'At our premises or at the customer’s premises.' },
    ],
    related: ['protection-relay-testing', 'substation-automation-scada', 'circuit-breaker-testing', 'transformer-testing'],
  },

  // ─────────────── Retained historical services: unpublished until confirmed ───────────────
  {
    slug: 'relay-supply-retrofitting',
    status: 'pending', // register Q18, Q19
    group: 'protection',
    name: 'Relay Supply & Retrofitting',
    short: 'Numerical relay supply and retrofitting of old relays.',
    h1: 'Protection Relay Supply and Retrofitting',
    eyebrow: 'Supply · Retrofit',
    title: 'Relay Retrofitting & Numerical Relay Supply | SPS',
    description: 'Retrofitting of old and electromechanical relays with numerical relays, and supply of numerical relays. SPS Engineering Solutions, Hyderabad.',
    lead: 'Retrofitting of old and electromechanical relays with numerical relays, and sales and supply of numerical and electromechanical relays.',
    keywords: { primary: 'relay retrofitting', secondary: ['numerical relay supply', 'electromechanical relay replacement'] },
    sld: ['relay'],
    image: { key: 'services/relay-retrofit-before-after', alt: 'Relay panel before retrofitting with electromechanical relays, and after retrofitting with numerical relays', natural: true },
    scope: [
      { term: 'Retrofitting', text: 'Old and electromechanical relays replaced with numerical relays supporting IEC 61850 Ed1 & Ed2, DNP3.0, Modbus, IEC 101, 103, 104 and Courier.' },
      { term: 'Scheme drawings', text: 'Existing scheme drawings modified after site survey and submitted for the new relays.' },
      { term: 'Configuration and testing', text: 'Relays configured and tested to the modified scheme, then integrated into the existing SCADA.' },
      { term: 'Sales and supply', text: 'Numerical relays of popular makes, and electromechanical relay supply and repair.' },
    ],
    sections: [],
    equipment: ['k2'],
    faqs: [],
    related: ['protection-relay-testing', 'substation-automation-scada'],
  },
  {
    slug: 'operation-maintenance-contracts',
    status: 'pending', // register Q21
    group: 'engineering',
    name: 'O&M Contracts',
    short: 'Annual testing, maintenance and rate contracts.',
    h1: 'Operation & Maintenance Contracts',
    eyebrow: 'ATC · AMC · Rate contracts',
    title: 'Electrical O&M, AMC & Annual Testing Contracts | SPS',
    description: 'Operation and maintenance, annual testing contracts and annual maintenance contracts for relay panels, switchgear and substation equipment up to 765 kV.',
    lead: 'Operation and maintenance services, Annual Testing Contracts (ATC), Annual Maintenance Contracts (AMC) and annual rate contracts.',
    keywords: { primary: 'electrical AMC', secondary: ['annual testing contract', 'substation O&M'] },
    sld: ['relay', 'cb', 'tr'],
    image: null,
    scope: [
      { term: 'O&M', text: 'Control & relay panels, HT/LT switchgear, substation equipment and SAS products from 400 V to 765 kV, and PCC/MCC panels.' },
      { term: 'Annual maintenance testing', text: 'Periodic testing of control & relay panels and substation equipment such as CTs, PTs and CBs.' },
      { term: 'Annual testing contracts', text: 'HT/LT switchgear, control & relay panels and substation equipment up to 765 kV.' },
    ],
    sections: [],
    equipment: [],
    faqs: [],
    related: ['protection-relay-testing', 'switchgear-testing-commissioning'],
  },
  {
    slug: 'substation-engineering-design',
    status: 'pending', // register Q20
    group: 'engineering',
    name: 'Substation Engineering & Design',
    short: 'Scheme drawings, sizing and layouts.',
    h1: 'Substation Engineering and Design',
    eyebrow: 'Schemes · Sizing · Layouts',
    title: 'Substation Engineering & Scheme Design | SPS Engineering',
    description: 'Substation scheme drawings for primary equipment and C&R panels up to 765 kV, CT/PT sizing, cable sizing and earthing layouts.',
    lead: 'Engineering scheme drawings for substation primary equipment and control & relay panels, with sizing and layouts.',
    keywords: { primary: 'substation engineering services', secondary: ['scheme drawings', 'substation design'] },
    sld: ['tr', 'ct', 'pt'],
    image: null,
    scope: [
      { term: 'Scheme drawings', text: 'Primary equipment and C&R panel schemes in electrical CAD, submitted in CAD/PDF, up to 765 kV.' },
      { term: 'Sizing and layouts', text: 'CT and PT/CVT sizing, cable sizing, cable trays, earthing layouts and wiring schedules.' },
      { term: 'Scheme checking', text: 'Cable schedules from primary equipment to C&R panels; primary and secondary circuits checked against the scheme.' },
    ],
    sections: [],
    equipment: [],
    faqs: [],
    related: ['power-system-studies', 'substation-generator-equipment-testing'],
  },
  {
    slug: 'lightning-protection-earthing',
    status: 'pending', // register Q22
    group: 'engineering',
    name: 'Lightning Protection & Earthing',
    short: 'Supply, installation and testing.',
    h1: 'Lightning Protection and Earthing',
    eyebrow: 'Lightning protection · Earthing',
    title: 'Lightning Protection & Maintenance-Free Earthing | SPS',
    description: 'Supply, installation and testing of advanced lightning protection systems and maintenance-free earthing.',
    lead: 'Supply, installation and testing of advanced lightning protection systems and maintenance-free earthing.',
    keywords: { primary: 'maintenance free earthing', secondary: ['lightning protection system'] },
    sld: ['la'],
    image: null,
    scope: [{ term: 'Lightning protection and earthing', text: 'Supply, installation and testing.' }],
    sections: [],
    equipment: [7],
    faqs: [],
    related: ['substation-generator-equipment-testing'],
  },
];

// Other historical items with no page of their own; recorded for the client register only.
export const pendingItems = [
  { id: 'industrial-automation', text: 'Installation, commissioning & support of PLC, SCADA, HMI, VFD drives (AC & DC) panels for industrial automation', q: 'Q24' },
  { id: 'renewable', text: 'Renewable energy support — solar energy', q: 'Q25' },
  { id: 'telecom', text: 'Installation & commissioning of telecommunication panels: PLCC, SCADA, RTU, FOTE (SDH/PDH), OLTE, HMI', q: 'Q26' },
  { id: 'pmu-csd', text: 'Phasor Measurement Units (PMU) and Controlled Switching Devices (CSD) for transmission substations', q: 'Q26' },
  { id: 'load-flow', text: 'Load flow studies and energy auditing', q: 'Q27' },
  { id: 'meter-calibration', text: 'Calibration of various meters (vs testing)', q: 'Q14' },
  { id: 'rental', text: 'Test kits on a rental basis', q: 'Q23' },
  { id: 'students', text: 'Training for EEE/ECE engineering students and workshops', q: 'Q28' },
  { id: 'breaker-service', text: 'All types of breaker service (overhaul)', q: 'Q16' },
];

export const isPublished = (s) => s.status === 'mandatory' || s.status === 'confirmed';
export const published = services.filter(isPublished);
export const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
export const serviceUrl = (slug) => `/services/${slug}/`;
/** Related services, dropping any that are not published. */
export const relatedOf = (s) => s.related.map((r) => bySlug[r]).filter((r) => r && isPublished(r));
