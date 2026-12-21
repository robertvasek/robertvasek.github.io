import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SceneArt from '@/components/common/SceneArt'
import { useScrollChapters } from '@/hooks/useScrollChapters'
import { LANGUAGES, PERSONAL } from '@/lib/constants'
import {
  BANK_PROJECTS,
  CHAPTERS,
  EARLIER_ROLES,
  EDUCATION,
  SKILLS,
  TECHNICAL_CREDENTIALS,
} from '@/lib/cv'
import styles from './Home.module.css'

function Intro() {
  return (
    <>
      <p className={styles.location}>
        <span />
        Brno, Czechia
      </p>
      <h1 id="title-home" className={styles.name}>
        Robert <span>Vašek</span>
      </h1>
      <p className={styles.role}>Full-stack AI engineer</p>
      <p className={styles.introLead}>
        I build AI applications for banks and work on tools that help engineers investigate software
        performance.
      </p>
      <div className={styles.actions}>
        <a href="#experience" className={styles.primary}>
          Explore my work <span aria-hidden="true">↓</span>
        </a>
        <a href={PERSONAL.github} className={styles.secondary}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  )
}

function Banking() {
  return (
    <>
      <h2 id="title-experience">Banking AI</h2>
      <p className={styles.meta}>
        Full-stack AI engineer at DataSentics <span>Dec 2025 – Present</span>
      </p>
      <ul className={styles.entries}>
        {BANK_PROJECTS.map((project) => (
          <li key={project.name}>
            <div className={styles.entryHeading}>
              <h3>{project.name}</h3>
              <span>{project.client}</span>
            </div>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

function Arkona() {
  return (
    <>
      <h2 id="title-arkona">Arkona Studio</h2>
      <p className={styles.meta}>Open-source project with Red Hat Research</p>
      <p className={styles.lead}>
        A TypeScript library for comparing performance profiles and investigating regressions.
      </p>
      <p className={styles.bodyText}>
        I’m designing a shared call-tree model and a folded-stack importer. That gives linked flame
        graphs the same profiling data so engineers can trace what changed between runs.
      </p>
    </>
  )
}

function Career() {
  return (
    <>
      <h2 id="title-career">Experience</h2>
      <ul className={styles.entries}>
        <li>
          <div className={styles.entryHeading}>
            <h3>Red Hat</h3>
            <span>Oct 2024 – Present</span>
          </div>
          <p className={styles.position}>Frontend developer, part-time</p>
          <p>
            I redesigned{' '}
            <a className={styles.textLink} href="https://is.muni.cz/th/ozbbj/">
              Perun’s profiling reports
            </a>{' '}
            with the kernel performance team, implementing a Python and Jinja template with linked
            flame graphs.
          </p>
        </li>
        <li>
          <div className={styles.entryHeading}>
            <h3>EURO NÁŘADÍ</h3>
            <span>Jun 2022 – Nov 2025</span>
          </div>
          <ul className={styles.roles}>
            {EARLIER_ROLES.map(({ role, period, stack }) => (
              <li key={role}>
                <p>
                  <strong>{role}</strong> <span>{period}</span>
                </p>
                <p>{stack}</p>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <div className={styles.entryHeading}>
            <h3>4fin Better together</h3>
            <span>Oct 2024 – Present</span>
          </div>
          <p>Portfolio manager and consultant, self-employed</p>
        </li>
      </ul>
    </>
  )
}

function Credentials() {
  return (
    <>
      <h2 id="title-certifications">Certifications</h2>
      <ul className={styles.entries}>
        {TECHNICAL_CREDENTIALS.map(({ title, date, description, credential, details }) => (
          <li key={title}>
            <div className={styles.entryHeading}>
              <h3>{title}</h3>
              <span>{date}</span>
            </div>
            <p>{description}</p>
            <div className={styles.credentialLinks}>
              <a
                className={styles.textLink}
                href={credential}
                aria-label={`View ${title} credential`}
              >
                View credential <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.textLink} href={details} aria-label={`See what ${title} covers`}>
                What it covers <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function Education() {
  return (
    <>
      <h2 id="title-stack">Education &amp; skills</h2>
      <ul className={styles.entries}>
        {EDUCATION.map(({ school, degree, period }) => (
          <li key={degree}>
            <div className={styles.entryHeading}>
              <h3>{school}</h3>
              <span>{period}</span>
            </div>
            <p>{degree}</p>
          </li>
        ))}
      </ul>
      <dl className={styles.skillList}>
        {SKILLS.map(({ label, tools }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

function Contact() {
  return (
    <>
      <h2 id="title-contact">Get in touch</h2>
      <p className={styles.lead}>Email me or find me on LinkedIn and GitHub.</p>
      <div className={styles.contactLinks}>
        <a href={`mailto:${PERSONAL.email}`} className={styles.contactEmail}>
          {PERSONAL.email} <span aria-hidden="true">↗</span>
        </a>
        <a href={PERSONAL.linkedIn} className={styles.textLink}>
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <a href={PERSONAL.github} className={styles.textLink}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
      <dl className={styles.skillList}>
        {LANGUAGES.map(({ name, level }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{level}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

const CONTENT = {
  home: Intro,
  experience: Banking,
  arkona: Arkona,
  career: Career,
  certifications: Credentials,
  stack: Education,
  contact: Contact,
}

export default function Home() {
  const { storyRef, motion, active } = useScrollChapters()

  return (
    <div ref={storyRef} className={styles.story} data-motion={motion}>
      <div className={styles.stage}>
        <Navbar active={motion ? CHAPTERS[active].id : undefined} />
        <main className={styles.scenes} id="cv-content" tabIndex={-1}>
          {CHAPTERS.map(({ id }, index) => {
            const Content = CONTENT[id]

            return (
              <section
                key={id}
                id={motion ? undefined : id}
                className={styles.scene}
                data-scene={id}
                aria-labelledby={`title-${id}`}
                inert={motion && index !== active}
              >
                {id === 'home' && !motion && <span id="about" className={styles.legacyAnchor} />}
                <div className={styles.copy}>
                  <Content />
                </div>
                <div className={styles.art}>
                  <SceneArt chapter={id} />
                </div>
              </section>
            )
          })}
        </main>
        <Footer active={active} motion={motion} />
      </div>
      {motion && (
        <div className={styles.track} aria-hidden="true">
          {CHAPTERS.map(({ id }) => (
            <div key={id} id={id} data-scroll-stop>
              {id === 'home' && <span id="about" />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
