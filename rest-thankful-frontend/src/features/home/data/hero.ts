// Draft homepage wording. Easy to change later without touching the layout.
import placeholderImage from '../placeholder-hero.svg'

export const heroTagline = 'A welcome stop at the top of the Great Orme'

// The real hero photo is a placeholder copied from Google. It is kept out of
// git (see .gitignore), so it may not exist, for example on a fresh clone.
// import.meta.glob finds it if it is there and returns nothing if it is not,
// so the site still builds. In that case a plain colour block is shown.
const photos = import.meta.glob<string>('../assets/hero.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})
const photo = Object.values(photos)[0]

export const heroImage = photo ?? placeholderImage

export const heroImageAlt = photo
  ? 'Inside the cafe: wooden tables and chairs, a leather sofa and a log burner, with windows looking out over green hillside.'
  : 'Placeholder where a photo of the cafe will go.'
