// The gallery photos. They are placeholders copied from Google and are kept out
// of git (see .gitignore), so some or all files may be missing, for example on a
// fresh clone. Photos whose file is missing are skipped, so the site still builds.

type PhotoDetails = {
  file: string
  alt: string
  width: number
  height: number
}

// The order here is the order shown on the page. There are 9 photos so they
// fill a neat 3 by 3 grid. The photo used in the homepage hero is not repeated here.
const photoDetails: PhotoDetails[] = [
  {
    file: 'gallery-04.webp',
    alt: 'The cafe from outside: a single-storey building with a slate roof and a green R&BT sign, with benches on the paved area in front.',
    width: 680,
    height: 382,
  },
  {
    file: 'gallery-03.webp',
    alt: 'Two cups of coffee and a slice of orange cake with red berries on a wooden table.',
    width: 680,
    height: 510,
  },
  {
    file: 'gallery-06.webp',
    alt: 'A bright, spacious room inside the cafe, with black chairs and tables, leather armchairs and a log burner.',
    width: 680,
    height: 382,
  },
  {
    file: 'gallery-07.webp',
    alt: 'Large wooden letters spelling R&BT on a green painted table, below a mirror made from driftwood.',
    width: 680,
    height: 510,
  },
  {
    file: 'gallery-02.webp',
    alt: 'Wooden picnic benches beside a stone wall on the cliff top, with the sea in the distance and the cafe sign on the right.',
    width: 680,
    height: 510,
  },
  {
    file: 'gallery-05.webp',
    alt: 'The blue Rest & Be Thankful Coffee Shop sign beside a stone wall, with the sea behind.',
    width: 680,
    height: 384,
  },
  {
    file: 'gallery-08.webp',
    alt: 'Picnic tables on the grass beside a dry stone wall, with the sea and cliffs beyond.',
    width: 677,
    height: 510,
  },
  {
    file: 'gallery-10.webp',
    alt: 'The cafe seen from higher up the hillside, with a road below it and the sea stretching out behind.',
    width: 680,
    height: 510,
  },
  {
    file: 'gallery-09.webp',
    alt: 'A blue and white open-top road train on the road beside the cliff top, with the sea behind.',
    width: 680,
    height: 510,
  },
]

const files = import.meta.glob<string>('../assets/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

export type GalleryPhoto = {
  src: string
  alt: string
  width: number
  height: number
}

export const galleryPhotos: GalleryPhoto[] = photoDetails.flatMap(
  ({ file, alt, width, height }) => {
    const src = files[`../assets/${file}`]
    return src ? [{ src, alt, width, height }] : []
  },
)
