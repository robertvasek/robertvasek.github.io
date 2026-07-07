import {
  PERSONAL,
  TECH_STACK,
  EXPERIENCE,
  CERTIFICATIONS,
  LANGUAGES,
} from '@/lib/constants'
import avatar from '@/assets/images/avatar.jpg'
import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.page}>

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section className={styles.hero} id="home">
        <div className={styles.glow1} aria-hidden="true" />
        <div className={styles.glow2} aria-hidden="true" />

        <div className="container">
          <div className={styles.heroLayout}>

            {/* ── Left: text ── */}
            <div className={styles.heroInner}>
              <span className={styles.badge}>Based in Brno. Deployed worldwide.</span>

              <h1 className={styles.heroName}>
                Hi, I'm <span>{PERSONAL.name}</span>
              </h1>

              <p className={styles.heroRole}>$ fullstack-developer --focus ai,web</p>

              <pre className={styles.codeSnippet}>
                <code>
                  <span className={styles.kw}>const</span>{' '}
                  <span className={styles.fn}>dev</span> = {'{'}
                  {'\n'}{'  '}stack:{' '}
                  <span className={styles.str}>['Python', 'React', 'TypeScript', 'Node.js']</span>
                  {',\n'}{'  '}ai:{' '}
                  <span className={styles.str}>['RAG', 'LLMs', 'GenAI']</span>
                  {',\n'}{'  '}cloud:{' '}
                  <span className={styles.str}>'AWS'</span>
                  {',\n'}{'  '}
                  <span className={styles.cm}>// always learning...</span>
                  {'\n'}{'}'}
                </code>
              </pre>

              <p className={styles.heroSub}>{PERSONAL.subline}</p>

              <div className={styles.heroCta}>
                <a href="#experience" className={styles.btnPrimary}>
                  See my work ↓
                </a>
                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnOutline}
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* ── Right: photo ── */}
            <div className={styles.avatarWrap} aria-hidden="true">
              <div className={styles.avatarRing}>
                <img
                  src={avatar}
                  alt="Robert Vašek"
                  className={styles.avatar}
                  width={340}
                  height={340}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          ABOUT
      ════════════════════════════════════════ */}
      <section className={styles.section} id="about">
        <div className="container">
          <p className={styles.sectionLabel}>About me</p>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <h2 className={styles.sectionTitle}>Fullstack dev with an AI edge.</h2>
              <p>
                I'm <strong>Robert Vašek</strong> — a fullstack developer based in{' '}
                <strong>Brno, Czechia</strong> with 4+ years of experience building
                web applications from the ground up.
              </p>
              <p>
                My current focus is <strong>AI-powered products</strong>: RAG pipelines,
                GenAI chatbots, and LLM integrations — while keeping my frontend skills sharp
                at <strong>Red Hat</strong>.
              </p>
              <p>
                I care about <strong>clean architecture, developer experience</strong>, and
                shipping things that actually work.
              </p>
            </div>

            <div className={styles.statGrid}>
              {[
                { number: '4+',  label: 'Years of experience' },
                { number: '3',   label: 'Companies right now' },
                { number: '2',   label: 'AI products shipped' },
                { number: '∞',   label: 'Coffee consumed' },
              ].map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <span className={styles.statNumber}>{stat.number}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TECH STACK
      ════════════════════════════════════════ */}
      <section className={`${styles.section} ${styles.stackSection}`} id="stack">
        <div className="container">
          <div className={styles.stackHeader}>
            <p className={styles.sectionLabel}>Tech stack</p>
            <h2 className={styles.sectionTitle}>Tools I work with</h2>
          </div>
          <div className={styles.stackGrid}>
            {TECH_STACK.map((tech) => (
              <div key={tech.name} className={styles.techCard}>
                <span className={styles.techIcon}>{tech.icon}</span>
                <span className={styles.techName}>{tech.name}</span>
                <span className={styles.techCategory}>{tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          EXPERIENCE
      ════════════════════════════════════════ */}
      <section className={styles.section} id="experience">
        <div className="container">
          <p className={styles.sectionLabel}>Career</p>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <p className={styles.sectionDesc}>
            Full-time positions across product companies, a global enterprise, and AI consultancy.
          </p>

          <ol className={styles.timeline}>
            {EXPERIENCE.map((job, i) => (
              <li key={`${job.company}-${i}`} className={styles.timelineItem}>
                <div className={`${styles.dot} ${job.current ? styles.dotCurrent : ''}`}>
                  <div className={styles.dotInner} />
                </div>

                <div className={styles.jobCard}>
                  <div className={styles.jobHeader}>
                    <span className={styles.jobCompany}>{job.company}</span>
                    {job.current && (
                      <span className={styles.currentBadge}>● Current</span>
                    )}
                  </div>
                  <p className={styles.jobRole}>{job.role}</p>
                  <p className={styles.jobMeta}>
                    {job.period} · {job.location}
                  </p>
                  {job.highlights.length > 0 && (
                    <ul className={styles.highlights}>
                      {job.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CERTS + LANGUAGES
      ════════════════════════════════════════ */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <p className={styles.sectionLabel}>Credentials</p>
              <h2 className={styles.sectionTitle}>Certifications</h2>
              <ul className={styles.cardList}>
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className={styles.cardItem}>
                    <span className={styles.cardItemIcon}>{cert.icon}</span>
                    {cert.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={styles.sectionLabel}>Communication</p>
              <h2 className={styles.sectionTitle}>Languages</h2>
              <ul className={styles.cardList}>
                {LANGUAGES.map((lang) => (
                  <li key={lang.name} className={styles.cardItem}>
                    <span className={styles.cardItemIcon}>🌐</span>
                    <span>
                      <strong>{lang.name}</strong>
                      <span className={styles.langLevel}> — {lang.level}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CONTACT CTA
      ════════════════════════════════════════ */}
      <section className={styles.ctaBanner} id="contact">
        <div className={styles.ctaGlow} aria-hidden="true" />
        <div className="container">
          <h2>Let's build something great.</h2>
          <p>
            Open to fullstack, AI engineering, and consulting engagements.
          </p>
          <div className={styles.ctaButtons}>
            <a href={`mailto:${PERSONAL.email}`} className={styles.btnPrimary}>
              {PERSONAL.email}
            </a>
            <a
              href={PERSONAL.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnOutline}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
