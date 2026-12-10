// Company-wide facts. Sources are tagged:
//   [live]   the client's original website (source-original/, archive spsserviceshyd-main.zip)
//   [client] the client's redevelopment brief (docs/redevelopment-blueprint.md §4)
// Nothing here is invented. Open questions live in docs/client-confirmation-register.md.

export const SITE_URL = 'https://spsserviceshyd.in'; // [live] production domain (final confirmation: register Q38)

export const company = {
  name: 'SPS Engineering Solutions',
  shortName: 'SPS',
  city: 'Hyderabad', // [live] "Hyderabad, India."
  region: 'Telangana', // Hyderabad is in Telangana (geography, not a service-area claim)
  country: 'India',
  countryCode: 'IN',
  tagline: 'Keeping your system stable', // [live] hero "Keeping Your System Stable"
  motto: 'We electrify, automate and digitalize the world around us', // [live]
};

// [client] The ONLY primary contacts. Old contacts (+91 9052269804, relay@spsserviceshyd.in)
// are deliberately not published; see register Q1/Q2.
export const contact = {
  phone: { display: '+91 95812 83853', short: '95812 83853', href: 'tel:+919581283853', e164: '+919581283853' },
  email: { display: 'spsserviceshyd@gmail.com', href: 'mailto:spsserviceshyd@gmail.com' },
  // WhatsApp CTA stays off until the client confirms the number supports WhatsApp (register Q3).
  whatsapp: false,
};

// [live] Leadership, footer of the original site.
export const leadership = {
  name: 'Venu Gopal Chitla',
  role: 'Managing Director',
  facts: ['Ex General Electric employee', '10+ years of experience in the protection field'],
};

// [live] Mission / vision / leading the way (meaning preserved; light copy-edit only).
export const purpose = [
  {
    id: 'mission',
    title: 'Mission',
    text: "To ensure unparalleled customer satisfaction through high-quality services, value-added solutions and prompt service delivery — providing innovative solutions tailored to our customers' technical needs, with a steadfast focus on safety.",
  },
  {
    id: 'vision',
    title: 'Vision',
    text: "To excel in understanding our customers' technical requirements and providing straightforward solutions, with constant communication and support — striving to be the industry leader in electrical substation protection and automation systems, with safety underscoring every aspect of our operations.",
  },
  {
    id: 'direction',
    title: 'Leading the way',
    text: 'To set the benchmark in the way we electrify, automate and digitalize the world around us, exceeding industry standards and delivering unmatched value to our customers.',
  },
];

// [live] Verified scope facts used across the site.
export const facts = {
  voltageRange: { from: '400 V', to: '765 kV' }, // [live] "400v to 765kv", "from 400V to 765kV"
  substations: 'AIS & GIS substations up to 765 kV', // [live]
  reports: 'Test reports are submitted in both soft and hard copy, accompanied by our CEIG licence number for reference.', // [live]
  sectorsLine: 'Power generation plants, transmission, distribution and industries across various domains.', // [live]
  studiesTool: 'ETAP', // [live]
};

export const navGroups = [
  { id: 'protection', label: 'Protection & Automation' },
  { id: 'testing', label: 'Testing & Commissioning' },
  { id: 'engineering', label: 'Engineering & Support' },
];

export const nav = [
  { href: '/services/', label: 'Services', key: 'services', mega: true },
  { href: '/testing-equipment/', label: 'Equipment', key: 'equipment' },
  { href: '/industries/', label: 'Industries', key: 'industries' },
  { href: '/customers/', label: 'Customers', key: 'customers' },
  { href: '/about/', label: 'About', key: 'about' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];
