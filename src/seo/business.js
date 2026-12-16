// Verified business identity. Single source of truth for schema, contact
// details and metadata. Plain JS so server.js can import it too.
// Only add facts here that the business owner has confirmed.

export const SITE_URL = 'https://moderninnovix.com';

export const BUSINESS = {
  legalName: 'Modern Innovix',
  name: 'Modern Innovix',
  founder: 'Joy Dutta',
  founderTitle: 'Founder',
  email: 'moderninnovix@gmail.com',
  phoneDisplay: '+880 1753-503305',
  phoneE164: '+8801753503305',
  whatsapp: '8801753503305',
  address: {
    streetAddress: 'Rail Road',
    addressLocality: 'Jashore',
    postalCode: '7400',
    addressRegion: 'Khulna Division',
    addressCountry: 'BD',
  },
  addressDisplay: 'Rail Road, Jashore 7400, Bangladesh',
  // Saturday to Thursday, 9:00 AM to 6:00 PM (Bangladesh Standard Time). Friday closed.
  hours: {
    days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    opens: '09:00',
    closes: '18:00',
  },
  hoursDisplay: 'Saturday – Thursday, 9:00 AM – 6:00 PM (BST). Friday closed.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rail+Road%2C+Jashore+7400%2C+Bangladesh',
  logo: `${SITE_URL}/assets/aistudio/cropped-MI-Logo-_c3a49480.png`,
  ogImage: `${SITE_URL}/brand/modern-innovix-og.jpg`,
  // Official profiles confirmed by the owner (16 December 2026). Add others
  // only after the owner confirms them.
  sameAs: [
    'https://www.facebook.com/moderninnovix',
    'https://www.instagram.com/moderninnovix',
  ],
};

export const IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/about#joy-dutta`,
};
