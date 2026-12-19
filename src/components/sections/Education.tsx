import { Award, GraduationCap, Trophy } from 'lucide-react'
import type { PortfolioData } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Education({ data }: { data: PortfolioData }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading eyebrow="Education & achievements" title="A foundation built on curiosity" />
        <div className="education-grid">
          <article className="education-card">
            <GraduationCap aria-hidden="true" />
            <span>Education</span>
            <h3>{data.education.degree}</h3>
            <p>{data.education.institution}</p>
            <strong>{data.education.result}</strong>
          </article>
          <article className="education-card education-card--accent">
            <Award aria-hidden="true" />
            <span>Specialization</span>
            <h3>Six-month Generative AI program</h3>
            <p>Hands-on work across Python, SQL, ML, NLP, transformers, LLMs, and agentic AI.</p>
          </article>
          <article className="education-card">
            <Trophy aria-hidden="true" />
            <span>Beyond academics</span>
            <ul>
              {data.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
