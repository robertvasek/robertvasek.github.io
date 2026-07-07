import { NAV_LINKS, PERSONAL } from '@/lib/constants'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          rv<span>.</span>dev
        </a>

        <ul className={styles.links} role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={`mailto:${PERSONAL.email}`} className={styles.cta}>
          Hire me
        </a>
      </div>
    </nav>
  )
}
