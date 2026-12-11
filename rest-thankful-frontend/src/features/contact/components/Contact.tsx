import { Card } from '../../../shared/components/Card'
import { Section } from '../../../shared/components/Section'
import { cafe } from '../../../shared/config/cafe'
import styles from './Contact.module.css'

// Contact details are shown as text only. There is no contact form on purpose
// (see PRD.md): it keeps the site simple and reduces security risks.
export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Card>
        <p className={styles.phone}>
          <a className={styles.link} href={cafe.phoneHref}>
            {cafe.phoneDisplay}
          </a>
        </p>
      </Card>
    </Section>
  )
}
