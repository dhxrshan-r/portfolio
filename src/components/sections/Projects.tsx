import { ArrowUpRight, Github } from 'lucide-react'
import type { PortfolioData, Project } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-card--${project.accent}`}>
      <div className="project-card__top">
        <span>{project.shortTitle}</span>
        <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}>
          <Github aria-hidden="true" />
        </a>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-card__detail">
        <strong>Problem</strong>
        <span>{project.problem}</span>
      </div>
      <div className="project-card__detail">
        <strong>Approach</strong>
        <span>{project.approach}</span>
      </div>
      {project.evidence ? <p className="project-card__evidence">{project.evidence}</p> : null}
      <div className="tag-list">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <a className="project-link" href={project.repository} target="_blank" rel="noreferrer">
        Explore repository <ArrowUpRight aria-hidden="true" />
      </a>
    </article>
  )
}

export function Projects({ data }: { data: PortfolioData }) {
  const featured = data.projects.filter((project) => project.featured)
  const additional = data.projects.filter((project) => !project.featured)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects built around real problems"
          description="A collection of AI, NLP, analytics, and machine-learning work with repository evidence."
        />
        <div className="project-grid">
          {featured.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
        <div className="additional-projects">
          <h3>More experiments</h3>
          <div className="additional-projects__grid">
            {additional.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
