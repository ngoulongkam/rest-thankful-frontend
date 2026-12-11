import { Section } from '../../../shared/components/Section'
import { aboutParagraphs, aboutPhoto, aboutPhotoAlt } from '../data/about'
import styles from './About.module.css'

export function About() {
  return (
    <Section id="about" title="About us">
      <div className={styles.layout}>
        <div className={styles.text}>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {aboutPhoto && (
          <img
            className={styles.photo}
            src={aboutPhoto}
            alt={aboutPhotoAlt}
            width={680}
            height={382}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </Section>
  )
}
