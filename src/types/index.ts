// ============================================================
// Global shared types
// ============================================================

/** Navigation link definition */
export interface NavLink {
  label: string
  href: string
  external?: boolean
}

/** Generic project card */
export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  repoUrl?: string
  liveUrl?: string
  imageUrl?: string
}

/** Social media / contact link */
export interface SocialLink {
  platform: string
  url: string
  icon: string
}
