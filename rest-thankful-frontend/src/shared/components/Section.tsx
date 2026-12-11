import type { ReactNode } from 'react'
import styles from './Section.module.css'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

// The frame every page section uses: a labelled <section> with an <h2>.
// The id lets the navigation link jump straight to it (for example #about).
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} className={`container ${styles.section}`} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      {children}
    </section>
  )
}
