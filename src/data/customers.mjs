// The 16 customer logos shown on the original website (#customers), in original order.
// Names are read from the logo artwork (the original HTML only had alt="brand-N").
// Display permission and slot 11's identity are open items (register Q32).
// `svg` logos are copied as-is; `wide` marks long horizontal marks that need more room.
export const customers = [
  { key: 'customers/rgia-hyderabad-gmr', name: 'Rajiv Gandhi International Airport, Hyderabad (GMR)', tall: true },
  { key: 'customers/ganpati-sugar-industries', name: 'Ganpati Sugar Industries Limited' },
  { key: 'customers/blue-star', name: 'Blue Star' },
  { key: 'customers/am-ns-india', name: 'AM/NS India' },
  { key: 'customers/nava', name: 'NAVA' },
  { svg: 'customers/voltech.svg', name: 'Voltech', w: 250, h: 100 },
  { key: 'customers/jindal-steel-power', name: 'Jindal Steel & Power' },
  { key: 'customers/nutan-ispat-power', name: 'Nutan Ispat & Power Pvt. Ltd.' },
  { key: 'customers/sanvira', name: 'Sanvira' },
  { key: 'customers/enmas-india', name: 'Enmas India' },
  // Not published until the client identifies this customer (register Q32).
  { key: 'customers/customer-logo-apt', name: 'Customer logo: oval “apt” monogram (name to be confirmed)', verify: true, tall: true },
  { key: 'customers/jakson', name: 'Jakson' },
  { key: 'customers/amara-raja', name: 'Amara Raja', tall: true },
  { key: 'customers/jindal-india-thermal-power', name: 'Jindal India Thermal Power Ltd.' },
  { key: 'customers/hindustan-unilever', name: 'Hindustan Unilever Limited', tall: true },
  { key: 'customers/toshiba', name: 'Toshiba' },
];
