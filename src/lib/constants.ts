// ============================================================
// Site-wide constants
// ============================================================

export const SITE_TITLE = 'Robert Vašek — Fullstack Developer'
export const SITE_DESCRIPTION =
  'Fullstack Developer & AI Engineer based in Brno, Czechia. Building scalable web apps, AI-powered products, and clean interfaces.'

// ── Personal ────────────────────────────────────────────────
export const PERSONAL = {
  name: 'Robert Vašek',
  headline: 'Fullstack Developer & AI Engineer',
  subline: 'I build fast, scalable web applications and AI-powered products.',
  location: 'Brno, South Moravia, Czechia',
  email: 'robert.vashek@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/robert-vašek-24661629a',
  github: 'https://github.com/robertvasek',
}

// ── Navigation ───────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Stack',      href: '#stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

// ── Tech Stack ───────────────────────────────────────────────
export const TECH_STACK = [
  { name: 'React',       icon: '⚛️',  category: 'Frontend' },
  { name: 'TypeScript',  icon: '🔷',  category: 'Frontend' },
  { name: 'JavaScript',  icon: '🟨',  category: 'Frontend' },
  { name: 'HTML / CSS',  icon: '🎨',  category: 'Frontend' },
  { name: 'Node.js',     icon: '🟢',  category: 'Backend' },
  { name: 'Python',      icon: '🐍',  category: 'Backend' },
  { name: 'REST APIs',   icon: '🔗',  category: 'Backend' },
  { name: 'PostgreSQL',  icon: '🐘',  category: 'Backend' },
  { name: 'Gen AI / LLMs', icon: '🤖', category: 'AI' },
  { name: 'RAG',         icon: '📚',  category: 'AI' },
  { name: 'LangChain',   icon: '⛓️',  category: 'AI' },
  { name: 'AWS',         icon: '☁️',  category: 'Cloud' },
  { name: 'Docker',      icon: '🐳',  category: 'DevOps' },
  { name: 'Git',         icon: '🌿',  category: 'DevOps' },
]

// ── Experience ───────────────────────────────────────────────
export const EXPERIENCE = [
  {
    company: 'DataSentics, a Bull company',
    role: 'Fullstack AI Engineer',
    period: 'Dec 2025 – Present',
    location: 'Brno',
    current: true,
    highlights: [
      'RAG Chatbot for Employees — deployed at a major Czech bank',
      'GenAI Trainer Chatbot for retail staff — major Czech bank',
      'Full-stack implementation & architecture proposals',
      'Client consulting & stakeholder coordination',
    ],
  },
  {
    company: 'Red Hat',
    role: 'Frontend Developer',
    period: 'Oct 2024 – Present',
    location: 'Brno',
    current: true,
    highlights: [],
  },
  {
    company: '4fin Better together',
    role: 'Portfolio Manager & Consultant',
    period: 'Oct 2024 – Present',
    location: 'Brno, South Moravia, Czechia',
    current: true,
    highlights: [],
  },
  {
    company: 'EURO NÁŘADÍ',
    role: 'Full Stack Engineer',
    period: 'Dec 2024 – Nov 2025',
    location: 'Brno',
    current: false,
    highlights: [],
  },
  {
    company: 'EURO NÁŘADÍ',
    role: 'Web Application Developer',
    period: 'Jul 2023 – Dec 2024',
    location: 'Brno',
    current: false,
    highlights: [],
  },
  {
    company: 'EURO NÁŘADÍ',
    role: 'Frontend Developer',
    period: 'Jun 2022 – Jul 2023',
    location: 'Brno',
    current: false,
    highlights: [],
  },
]

// ── Certifications ───────────────────────────────────────────
export const CERTIFICATIONS = [
  { name: 'AWS Certified Cloud Practitioner',      icon: '☁️' },
  { name: 'Cambridge Assessment Advanced English C1', icon: '🇬🇧' },
  { name: 'Certified Pension Consultant (CPC)',    icon: '📊' },
  { name: 'Certified Investment Advisor',          icon: '💹' },
]

// ── Languages ────────────────────────────────────────────────
export const LANGUAGES = [
  { name: 'Czech',   level: 'Native' },
  { name: 'English', level: 'Full Professional' },
  { name: 'German',  level: 'Elementary' },
]
