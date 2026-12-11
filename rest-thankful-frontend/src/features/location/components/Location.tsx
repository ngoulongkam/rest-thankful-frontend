import { Card } from '../../../shared/components/Card'
import { ExternalLink } from '../../../shared/components/ExternalLink'
import { Section } from '../../../shared/components/Section'
import { cafe } from '../../../shared/config/cafe'
import styles from './Location.module.css'

export function Location() {
  return (
    <Section id="location" title="Find us">
      <Card>
        <p>Halfway round the Great Orme's Marine Drive, at the highest point.</p>
        <address className={styles.address}>
          {cafe.addressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <ExternalLink href={cafe.mapsUrl}>View on Google Maps</ExternalLink>
      </Card>
    </Section>
  )
}
