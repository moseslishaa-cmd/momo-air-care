// Central site configuration, edit business facts in ONE place.
export const SITE = {
  name: 'MOMO Air Care',
  url: 'https://momoaircare.com',
  phoneDisplay: '(838) 888-2626',
  phoneHref: 'tel:+18388882626',
  phoneIntl: '+1-838-888-2626',
  email: 'info@momoaircare.com',
  googleReviewsUrl: 'https://www.google.com/search?q=MOMO+Air+Care+New+Jersey',
  hours: 'Mon–Sun · 7:00 AM – 8:00 PM',
  region: 'North & Central New Jersey',

  // Announcement bar messages (rotating). Keep honest and low-key.
  banners: [
    'Same-week appointments available',
    '$69 dryer vent cleaning special',
    'Free estimates on every service',
  ],

  // Real service area: North & Central New Jersey (owner-confirmed 2026-11-30).
  cities: [
    'Newark', 'Jersey City', 'Hoboken', 'Paterson', 'Clifton', 'Hackensack',
    'Wayne', 'Montclair', 'Elizabeth', 'Union', 'Edison', 'Woodbridge',
    'New Brunswick', 'Morristown', 'Princeton', 'Westfield', 'Bloomfield',
    'Nutley', 'Livingston', 'Summit', 'Cranford', 'Piscataway', 'Parsippany', 'Rahway',
  ],
} as const;

export const YELLOW = '#FFD400';
