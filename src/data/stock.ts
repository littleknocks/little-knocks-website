// Stand-in images (AI generated) for the preview only. Every one is to be replaced
// with Little Knocks' own photography before launch (see DESIGN.md: no stock).
// Files live in public/images/stand-in. Most come as a pair: a 16:9 "wide" version
// for desktop and a 4:5 "tall" version for phones and the service cards.
// "detail" images are a single 3:2 version, used beside text.

export interface Stock { file: string; alt: string; tall: boolean; position?: string; tallPosition?: string }

export const stock = {
  insurance: { file: 'insurance', tall: true, alt: 'A technician checking a car in the workshop' },
  hail: { file: 'hail', tall: true, alt: 'A technician repairing a hail dent under a light board' },
  ev: { file: 'ev', tall: true, alt: 'An electric car in the workshop' },
  fleet: { file: 'fleet', tall: true, alt: 'A row of fleet vehicles in the workshop' },
  workshop: { file: 'workshop', tall: true, alt: 'A busy repair workshop' },
  booth: { file: 'booth', tall: true, alt: 'A car masked up in the spray booth' },
  team: { file: 'team', tall: true, alt: 'Two technicians inspecting a car together' },
  lifts: { file: 'lifts', tall: true, alt: 'Cars raised on lifts in the workshop' },
  dent: { file: 'dent', tall: false, alt: 'A dented rear bumper' },
  evDetail: { file: 'ev-detail', tall: false, alt: 'A charging cable plugged into an electric car' },
} satisfies Record<string, Stock>;

export type StockKey = keyof typeof stock;

const DIR = '/images/stand-in/';
const wideWidths = (s: Stock) => (s.tall ? [800, 1344] : [800, 1248]);
const tallWidths = [600, 895];

export const wideSrc = (s: Stock) => `${DIR}${s.file}-wide-${wideWidths(s)[1]}.jpg`;
export const wideSrcset = (s: Stock) => wideWidths(s).map((w) => `${DIR}${s.file}-wide-${w}.jpg ${w}w`).join(', ');
export const tallSrc = (s: Stock) => `${DIR}${s.file}-tall-${tallWidths[1]}.jpg`;
export const tallSrcset = (s: Stock) => tallWidths.map((w) => `${DIR}${s.file}-tall-${w}.jpg ${w}w`).join(', ');
