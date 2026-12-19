import { Database, Sparkles, Workflow } from 'lucide-react'
import type { PortfolioData } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function About({ data }: { data: PortfolioData }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="My story"
          title="From electronics to intelligent systems"
          description={data.summary}
        />
        <div className="story-grid">
          <article className="story-card">
            <Database aria-hidden="true" />
            <span>01</span>
            <h3>Data first</h3>
            <p>Working with sensors taught me that useful decisions begin with trustworthy data.</p>
          </article>
          <article className="story-card">
            <Sparkles aria-hidden="true" />
            <span>02</span>
            <h3>AI with context</h3>
            <p>I build RAG and NLP workflows that ground responses in relevant source information.</p>
          </article>
          <article className="story-card">
            <Workflow aria-hidden="true" />
            <span>03</span>
            <h3>End to end</h3>
            <p>I connect analysis, model development, interfaces, and delivery into practical systems.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
