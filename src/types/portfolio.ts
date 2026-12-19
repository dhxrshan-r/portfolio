export type SocialLink = {
  label: string
  href: string
}

export type ContactDetails = {
  email?: string
  phone?: string
  confirmed: boolean
}

export type Project = {
  title: string
  shortTitle: string
  description: string
  problem: string
  approach: string
  technologies: string[]
  evidence?: string
  repository: string
  featured: boolean
  accent: 'violet' | 'cyan' | 'green' | 'amber'
}

export type Experience = {
  role: string
  organization: string
  summary: string
  skills: string[]
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export type PortfolioData = {
  name: string
  role: string
  tagline: string
  summary: string
  socials: SocialLink[]
  contact: ContactDetails
  skillGroups: SkillGroup[]
  projects: Project[]
  experiences: Experience[]
  education: {
    degree: string
    institution: string
    result: string
  }
  achievements: string[]
}
