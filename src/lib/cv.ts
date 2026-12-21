export const CHAPTERS = [
  { id: 'home', title: 'Overview' },
  { id: 'experience', title: 'Banking AI' },
  { id: 'arkona', title: 'Arkona Studio' },
  { id: 'career', title: 'Experience' },
  { id: 'certifications', title: 'Credentials' },
  { id: 'stack', title: 'Education & skills' },
  { id: 'contact', title: 'Contact' },
] as const

export type Chapter = (typeof CHAPTERS)[number]
export type ChapterId = Chapter['id']

export const BANK_PROJECTS = [
  {
    name: 'AI agent platform',
    client: 'Major Belgian bank',
    description:
      'I’m building a platform for configuring, deploying and running AI agents. I provision AWS infrastructure with Terraform and integrate Amazon Bedrock AgentCore.',
  },
  {
    name: 'Employee knowledge chatbot',
    client: 'Major Czech bank',
    description:
      'I helped build a retrieval-augmented generation (RAG) chatbot that uses vector search and reranking to find relevant excerpts from internal documents.',
  },
  {
    name: 'GenAI Trainer',
    client: 'Major Czech bank',
    description:
      'I helped build configurable AI role-play for retail staff, working across React, TypeScript, Python and FastAPI. I proposed the architecture and set up Bedrock Guardrails with Terraform.',
  },
]

export const EARLIER_ROLES = [
  {
    role: 'Full-stack engineer',
    period: 'Dec 2024 – Nov 2025',
    stack: 'C#, ASP.NET, React and SQL',
  },
  {
    role: 'Web application developer',
    period: 'Jul 2023 – Dec 2024',
    stack: 'ASP.NET',
  },
  {
    role: 'Frontend developer',
    period: 'Jun 2022 – Jul 2023',
    stack: 'JavaScript',
  },
]

export const TECHNICAL_CREDENTIALS = [
  {
    title: 'AWS Certified Cloud Practitioner',
    date: 'Feb 2026',
    description:
      'Foundational AWS knowledge covering cloud concepts, core services, security and shared responsibility, and billing, pricing and support.',
    credential: 'https://www.credly.com/badges/c3ff7f1b-69fc-45d9-9032-5d386ba52697/public_url',
    details: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    title: 'Databricks Certified Generative AI Engineer Associate',
    date: 'Mar 2026',
    description:
      'Building, deploying and evaluating LLM applications on Databricks, including RAG pipelines.',
    credential: 'https://credentials.databricks.com/0cadcb6d-d54c-44d2-b651-42f2b702af41',
    details: 'https://www.databricks.com/learn/certification/genai-engineer-associate',
  },
]

export const EDUCATION = [
  {
    school: 'Masaryk University',
    degree: 'Master’s studies in Software Engineering',
    period: 'Aug 2025 – Present',
  },
  {
    school: 'Masaryk University',
    degree: 'Bachelor’s in Informatics',
    period: 'Sep 2022 – Jun 2025',
  },
  {
    school: 'EDU Effective Business School',
    degree: 'Professional MSc in Artificial Intelligence, Machine and Deep Learning',
    period: 'Oct 2024 – Oct 2025',
  },
]

export const SKILLS = [
  { label: 'AI & cloud', tools: 'AWS, Bedrock AgentCore, Terraform, RAG, vector search' },
  {
    label: 'Applications',
    tools: 'React, TypeScript, JavaScript, Python, FastAPI, C#, ASP.NET, SQL',
  },
  { label: 'Performance', tools: 'Perun, profiling, flame graphs, Django, Jinja' },
]
