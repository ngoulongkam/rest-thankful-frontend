import { Home } from '../features/home'
import { Wordmark } from '../shared/components/Wordmark'
import { cafe } from '../shared/config/cafe'
import styles from './App.module.css'

// The page frame. It owns the landmarks (header, nav, main, footer) and puts
// the features inside them. No feature logic belongs here.
export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className={`container ${styles.header}`}>
        <a className={styles.wordmark} href="/#">
          <Wordmark />
        </a>
        <nav aria-label="Main">
          <a className={styles.navLink} href="#visit">
            Visit us
          </a>
        </nav>
      </header>

      {/* tabIndex -1 lets the skip link move keyboard focus here */}
      <main id="main" tabIndex={-1}>
        <Home />
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <p>
            {cafe.name}, {cafe.addressLines.join(', ')}
          </p>
          <p className={styles.footerNote}>
            This website is a learning project. The photos are placeholders.
          </p>
        </div>
      </footer>
    </>
  )
}
