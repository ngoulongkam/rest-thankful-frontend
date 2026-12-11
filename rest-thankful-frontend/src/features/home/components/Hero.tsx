import { cafe } from '../../../shared/config/cafe'
import { heroImage, heroImageAlt, heroTagline } from '../data/hero'
import styles from './Hero.module.css'

// The big welcoming photo at the top of the homepage.
export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      {/* Not lazy-loaded: it is the first thing visitors see, so it loads straight away.
          width and height stop the page jumping while the image loads. */}
      <img
        className={styles.image}
        src={heroImage}
        alt={heroImageAlt}
        width={1000}
        height={562}
        fetchPriority="high"
      />
      {/* Text sits on a solid panel, not directly on the photo, so it is always readable */}
      <div className={styles.panel}>
        <h1 id="hero-heading" className={styles.heading}>
          {cafe.name}
        </h1>
        <p className={styles.tagline}>{heroTagline}</p>
        <a className={styles.button} href="#location">
          Find us
        </a>
      </div>
    </section>
  )
}
