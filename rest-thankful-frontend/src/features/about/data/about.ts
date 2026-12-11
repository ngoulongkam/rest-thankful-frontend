// Draft wording, written for this site from the facts in FACT.md and PRD.md.
// Easy to change later without touching the layout.
export const aboutParagraphs = [
  'Rest & Be Thankful Cafe is a coffee shop on Marine Drive in Llandudno, high on the Great Orme, at the very top of the walk.',
  "It's a steady climb to get here, so we're a welcome stop for walkers and visitors who are ready to sit down and catch their breath.",
  'Come in, take a seat and be thankful.',
]

export const aboutPhotoAlt =
  'The cafe building from outside: a single-storey building with a slate roof and a green R&BT sign, with benches on the paved area in front.'

// The photo is a placeholder copied from Google and is kept out of git, so it may
// not exist (for example on a fresh clone). If it is missing, the page simply
// shows the text without a photo.
const photos = import.meta.glob<string>('../assets/about.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const aboutPhoto: string | undefined = Object.values(photos)[0]
