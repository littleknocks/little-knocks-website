// The Resources launch list. Summer to confirm from the office's most-asked questions.
export type Guide = {
  slug: string;
  topic: 'After an accident' | 'Insurance' | 'Your appointment' | 'Aftercare' | 'EVs';
  coverTitle: string;
  title: string;
  meta: string;
  ground: 'light' | 'navy';
  shape: 'disc' | 'square' | 'pill' | 'ring';
};

export const topics = ['All', 'After an accident', 'Insurance', 'Your appointment', 'Aftercare', 'EVs'] as const;

export const guides: Guide[] = [
  { slug: 'after-an-accident', topic: 'After an accident', coverTitle: 'What to do in the first hour', title: 'After an accident: what to do, plus a details card for your glovebox', meta: 'Guide with PDF', ground: 'light', shape: 'disc' },
  { slug: 'choosing-your-repairer', topic: 'Insurance', coverTitle: 'Choosing your repairer', title: 'Choosing your repairer and how insurance claims work', meta: 'Guide', ground: 'navy', shape: 'square' },
  { slug: 'not-at-fault-claims', topic: 'Insurance', coverTitle: 'Not your fault?', title: 'Not-at-fault claims and replacement vehicles', meta: 'Guide', ground: 'light', shape: 'square' },
  { slug: 'before-your-appointment', topic: 'Your appointment', coverTitle: 'Before your appointment', title: 'What to bring, drop-off and pick-up', meta: 'Guide', ground: 'navy', shape: 'pill' },
  { slug: 'caring-for-new-paint', topic: 'Aftercare', coverTitle: 'Caring for new paint', title: 'Caring for new paint after a repair', meta: 'Guide with PDF', ground: 'light', shape: 'pill' },
  { slug: 'lifetime-guarantee', topic: 'Aftercare', coverTitle: 'Guaranteed for life', title: 'The lifetime workmanship guarantee explained', meta: 'Guide', ground: 'navy', shape: 'pill' },
  { slug: 'repairing-an-ev', topic: 'EVs', coverTitle: "What's different about an EV", title: "Repairing an EV: what's different", meta: 'Guide', ground: 'navy', shape: 'ring' },
];

// Only the first guide is written so far; the rest link to the Resources page.
export const guideHref = (g: Guide) => (g.slug === 'after-an-accident' ? `/resources/${g.slug}/` : '/resources/');
