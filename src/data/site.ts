// Content that appears on many pages. Edit it here once.

export const status = {
  // The office-edited line above the header on every page.
  main: 'Quotes are currently taking 1–3 days to book',
  short: 'Quotes are currently taking 1–3 days',
  extra: 'Closed 18 Dec – 4 Jan',
};

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Dealerships & fleets', href: '/dealerships-and-fleets/' },
  { label: 'About', href: '/about/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Find us', href: '/find-us/' },
];

export const services = [
  { label: 'Smash repairs', href: '/services/' },
  { label: 'Insurance', href: '/services/insurance/' },
  { label: 'Hail', href: '/services/hail/' },
  { label: 'EV repairs', href: '/services/ev/' },
];

// Google Business Profile. The place ID can be stored (Google's caching rules exempt it).
export const google = {
  placeId: '',
  query: 'Little Knocks Accident Repair Centre Brendale',
};

// Quality Business Awards: The Best Smash Repairer in Moreton Bay, QLD.
export const awards = [
  { year: 2026, href: 'https://qualitybusinessawards.com.au/2026/the-best-Smash-Repairer-in-Moreton-Bay-QLD/Little-Knocks-North-Brisbane-Smash-Repairs' },
  { year: 2025, href: 'https://qualitybusinessawards.com.au/2025/the-best-Smash-Repairer-in-Moreton-Bay/Little-Knocks-North-Brisbane-Smash-Repairs' },
];

export const business = {
  name: 'Little Knocks Accident Repair Centre',
  address: ['10 Unley Street', 'Brendale QLD 4500'],
  // The workshop moves here on 4 January 2027.
  moveDate: '4 January 2027',
  oldAddress: 'Unit 2/232 Leitchs Road, Brendale',
  maps: {
    google: 'https://maps.app.goo.gl/3xfgAEgCv1m7KwHx5',
    apple: 'https://maps.apple.com/?address=10%20Unley%20Street,%20Brendale%20QLD%204500&ll=-27.3178213,152.9773714&q=Little%20Knocks',
    embed: 'https://www.google.com/maps?q=10+Unley+St,+Brendale+QLD+4500&z=16&output=embed',
  },
  hours: ['Mon–Thu 8:00am–4:30pm', 'Fri–Sun closed'],
  facebook: '#',
};

export const bookHref = '/book-a-quote/';
