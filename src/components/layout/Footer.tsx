import { PERSONAL } from '@/lib/constants'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} {PERSONAL.name} — Built with React & Vite
        </p>
        <ul className={styles.links} role="list">
          <li>
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
              GitHub ↗
            </a>
          </li>
          <li>
            <a href={PERSONAL.linkedIn} target="_blank" rel="noopener noreferrer" className={styles.link}>
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href={`mailto:${PERSONAL.email}`} className={styles.link}>
              Email ↗
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}