import type { PortfolioData } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills({ data }: { data: PortfolioData }) {
  return (
    <section className="section section--tinted" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="A practical toolkit for AI and data"
          description="My work combines analytical foundations, modern AI techniques, and the ability to build across product layers."
          align="center"
        />
        <div className="skill-grid">
          {data.skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span className="skill-card__number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
