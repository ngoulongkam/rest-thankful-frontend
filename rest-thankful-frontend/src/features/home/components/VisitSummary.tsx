import { cafe } from '../../../shared/config/cafe'
import { ExternalLink } from '../../../shared/components/ExternalLink'
import styles from './VisitSummary.module.css'

// A quick glance at the practical details: when, where and how to get in touch.
export function VisitSummary() {
  return (
    <section
      id="visit"
      className={`container ${styles.visit}`}
      aria-labelledby="visit-heading"
    >
      <h2 id="visit-heading" className={styles.heading}>
        Visit us
      </h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3 className={styles.cardHeading}>Opening hours</h3>
          <p>{cafe.openingHours}</p>
          <p className={styles.note}>{cafe.seasonalNote}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardHeading}>Find us</h3>
          <address className={styles.address}>
            {cafe.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ExternalLink href={cafe.mapsUrl}>View on Google Maps</ExternalLink>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardHeading}>Call us</h3>
          <p>
            <a href={cafe.phoneHref}>{cafe.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
