// Facts about the cafe. The source of truth is FACT.md in the repo root.
// If a fact changes, update FACT.md and this file together.

const mapsQuery = 'Rest & Be Thankful Cafe, Marine Drive, Llandudno, LL30 2XD'

export const cafe = {
  name: 'Rest & Be Thankful Cafe',
  shortName: 'R & BT',
  openingHours: 'Every day, 10am to 5pm',
  seasonalNote: 'Closed in January. Usually reopens from February.',
  addressLines: ['Marine Drive', 'Llandudno', 'LL30 2XD'],
  phoneDisplay: '01492 870 004',
  phoneHref: 'tel:+441492870004',
  // A normal Google Maps search link (no embedded map, so no third-party scripts).
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
} as const
