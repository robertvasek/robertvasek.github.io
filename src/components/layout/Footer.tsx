import { PERSONAL } from '@/lib/constants'
import { CHAPTERS } from '@/lib/cv'
import styles from './Footer.module.css'

const number = (index: number) => String(index + 1).padStart(2, '0')

export default function Footer({ active, motion }: { active: number; motion: boolean }) {
  if (!motion) {
    return (
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <span>{PERSONAL.name}</span>
          <a className={styles.back} href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    )
  }

  const previous = CHAPTERS[active - 1]
  const next = CHAPTERS[active + 1]

  return (
    <footer className={styles.footer}>
      <nav className={styles.inner} aria-label="CV chapters">
        <span className={styles.position}>
          <strong>{number(active)}</strong> / {number(CHAPTERS.length - 1)}
        </span>
        <ol className={styles.steps}>
          {CHAPTERS.map(({ id, title }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-label={title}
                aria-current={index === active ? 'step' : undefined}
                data-passed={index < active}
                title={title}
              />
            </li>
          ))}
        </ol>
        <span className={styles.chapterName}>{CHAPTERS[active].title}</span>
        <div className={styles.arrows}>
          {previous ? (
            <a href={`#${previous.id}`} aria-label={`Previous chapter, ${previous.title}`}>
              ↑
            </a>
          ) : (
            <span aria-hidden="true">↑</span>
          )}
          {next ? (
            <a href={`#${next.id}`} aria-label={`Next chapter, ${next.title}`}>
              ↓
            </a>
          ) : (
            <span aria-hidden="true">↓</span>
          )}
        </div>
      </nav>
    </footer>
  )
}
