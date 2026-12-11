import { Section } from '../../../shared/components/Section'
import { galleryPhotos } from '../data/photos'
import styles from './Gallery.module.css'

export function Gallery() {
  return (
    <Section id="gallery" title="Gallery">
      {galleryPhotos.length > 0 ? (
        <ul className={styles.grid}>
          {galleryPhotos.map((photo) => (
            <li key={photo.src}>
              {/* Lazy-loaded: these are below the first screen, so they only load
                  when the visitor scrolls near them. width and height stop the
                  page jumping as they load. */}
              <img
                className={styles.photo}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p>Photos coming soon.</p>
      )}
    </Section>
  )
}
