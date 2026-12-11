import type { ReactNode } from 'react'
import styles from './Card.module.css'

// A soft, rounded box used to group a few details together.
export function Card({ children }: { children: ReactNode }) {
  return <div className={styles.card}>{children}</div>
}
