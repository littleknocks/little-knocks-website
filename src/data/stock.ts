// Stand-in photos from Unsplash, for the preview only. Every one is to be replaced
// with Little Knocks' own photography before launch (see DESIGN.md: no stock).
// Images load from Unsplash's servers, as Unsplash's API guidelines ask, and each
// shows a credit to the photographer and Unsplash.

export interface Stock { id: string; base: string; name: string; user: string; alt: string; position?: string }

const U = 'https://images.unsplash.com/';
export const stock = {
  crew: { id: 'mgj4yrgICMI', base: U + 'photo-1690051840072-0c8a4a498854', name: 'Ivan Ivanov', user: 'ivanov_gsfl', alt: 'Technicians working together on a red car' },
  workshopBusy: { id: 'K5624F8cipE', base: U + 'photo-1702146713858-8e7d1cc29fe8', name: 'Tahamie Farooqui', user: 'tami171091', alt: 'A busy repair workshop' },
  workshopLifts: { id: 'kEOhAXRX4zg', base: U + 'photo-1792793176006-a7b35e29c7e1', name: 'Mustafa Sheikhmouss', user: 'xalo_mustafa', alt: 'A workshop with rows of car lifts' },
  serviceBay: { id: 'VdXnpwrp1qc', base: U + 'photo-1767681092416-bccf9410bda4', name: 'Winston Chen', user: 'winstonchen', alt: 'Cars being repaired in a workshop' },
  scratched: { id: '4gxI7gj0l2s', base: U + 'photo-1684413770726-4ce2b66c3ab0', name: 'Volodymyr Dobrovolskyy', user: 'vladimir_d', alt: 'Damaged paintwork on a white car' },
  evPlug: { id: '2jRNVr0ac7s', base: U + 'photo-1704475336842-0ab3798abf0e', name: 'Zaptec', user: 'zaptec', alt: 'A charging cable being plugged into an electric car' },
  evCable: { id: 'xJLsHl0hIik', base: U + 'photo-1593941707874-ef25b8b4a92b', name: 'CHUTTERSNAP', user: 'chuttersnap', alt: 'A charging cable plugged into an electric car' },
  dent: { id: '15gEIt-TsmY', base: U + 'photo-1654027197679-84c14708d5de', name: 'Nick Pyl', user: 'nickphyl', alt: 'A dented front bumper', position: '50% 60%' },
  masked: { id: 'tBaM1JuJCKA', base: U + 'photo-1512080482556-ea648017576c', name: 'whereslugo', user: 'whereslugo', alt: 'A car masked up for painting' },
  lot: { id: '1h491Giz9CU', base: U + 'photo-1770319942638-a5989632f2ad', name: 'Rob Dean', user: 'robhdean', alt: 'Rows of new cars in a dealership yard' },
  dealer: { id: 'aWAGgpm3UGI', base: U + 'photo-1791093283904-83c9045547fd', name: 'Vaughan Willis', user: 'vagawi', alt: 'A row of cars at a dealership' },
} satisfies Record<string, Stock>;

export type StockKey = keyof typeof stock;

const UTM = 'utm_source=little_knocks_website&utm_medium=referral';
export const stockSrc = (s: Stock, w: number) => `${s.base}?ixlib=rb-4.1.0&auto=format&fit=crop&w=${w}&q=70`;
export const stockSrcset = (s: Stock) => [640, 1080, 1600, 2200].map((w) => `${stockSrc(s, w)} ${w}w`).join(', ');
export const stockUserLink = (s: Stock) => `https://unsplash.com/@${s.user}?${UTM}`;
export const unsplashLink = `https://unsplash.com/?${UTM}`;
