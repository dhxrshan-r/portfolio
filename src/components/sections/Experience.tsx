import { BriefcaseBusiness } from 'lucide-react'
import type { PortfolioData } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience({ data }: { data: PortfolioData }) {
  return (
    <section className="section section--tinted" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Learning by working across layers"
          description="Two internships shaped my understanding of physical data, web products, and end-to-end delivery."
        />
        <div className="experience-list">
          {data.experiences.map((experience) => (
            <article className="experience-card" key={experience.organization}>
              <div className="experience-card__icon"><BriefcaseBusiness aria-hidden="true" /></div>
              <div>
                <span>{experience.organization}</span>
                <h3>{experience.role}</h3>
                <p>{experience.summary}</p>
                <div className="tag-list">
                  {experience.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
