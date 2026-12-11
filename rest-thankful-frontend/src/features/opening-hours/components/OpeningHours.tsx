import { Card } from '../../../shared/components/Card'
import { Section } from '../../../shared/components/Section'
import { cafe } from '../../../shared/config/cafe'
import styles from './OpeningHours.module.css'

export function OpeningHours() {
  return (
    <Section id="opening-hours" title="Opening hours">
      <Card>
        <p className={styles.hours}>{cafe.openingHours}</p>
        <p className={styles.note}>{cafe.seasonalNote}</p>
      </Card>
    </Section>
  )
}
