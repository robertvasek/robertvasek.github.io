import { PERSONAL } from '@/lib/constants'
import type { ChapterId } from '@/lib/cv'
import styles from './Navbar.module.css'

const LINKS = [
  { id: 'experience', label: 'Banking AI' },
  { id: 'arkona', label: 'Arkona Studio', short: 'Arkona' },
  { id: 'certifications', label: 'Credentials' },
] as const

export default function Navbar({ active }: { active?: ChapterId }) {
  return (
    <header className={styles.header}>
      <a
        className={styles.skip}
        href="#cv-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('cv-content')?.focus({ preventScroll: true })
        }}
      >
        Skip to content
      </a>
      <nav className={styles.inner} aria-label="Main navigation">
        <a href="#home" className={styles.brand} aria-label={`${PERSONAL.name}, overview`}>
          <span className={styles.monogram} aria-hidden="true">
            RV
          </span>
          <span className={styles.name}>{PERSONAL.name}</span>
        </a>
        <ul className={styles.links}>
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                aria-label={link.label}
              >
                {'short' in link ? (
                  <>
                    <span className={styles.fullLabel}>{link.label}</span>
                    <span className={styles.shortLabel}>{link.short}</span>
                  </>
                ) : (
                  link.label
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          className={styles.contact}
          href="#contact"
          aria-current={active === 'contact' ? 'location' : undefined}
        >
          Contact <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}
