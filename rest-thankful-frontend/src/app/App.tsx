import { About } from '../features/about'
import { Contact } from '../features/contact'
import { Gallery } from '../features/gallery'
import { Home } from '../features/home'
import { Location } from '../features/location'
import { OpeningHours } from '../features/opening-hours'
import { Wordmark } from '../shared/components/Wordmark'
import { cafe } from '../shared/config/cafe'
import styles from './App.module.css'

// The menu. Each link jumps to the section with the matching id.
const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#opening-hours', label: 'Hours' },
  { href: '#contact', label: 'Contact' },
  { href: '#location', label: 'Location' },
]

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
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className={styles.navLink} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* tabIndex -1 lets the skip link move keyboard focus here */}
      <main id="main" tabIndex={-1}>
        <Home />
        <About />
        <Gallery />
        {/* Opening hours and Contact sit side by side (stacked on phones) */}
        <div className={`container ${styles.infoRow}`}>
          <OpeningHours />
          <Contact />
        </div>
        {/* Find us is on its own, with room beside it for a map later */}
        <Location />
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
