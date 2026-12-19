import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import type { PortfolioData } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact({ data }: { data: PortfolioData }) {
  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">
        <SectionHeading
          eyebrow="Let's connect"
          title="Have a role or project in mind?"
          description="I'm ready to contribute to AI, data, analytics, and software projects where curiosity meets execution."
          align="center"
        />
        <div className="contact-actions">
          <a className="button button--primary" href={data.socials[0].href} target="_blank" rel="noreferrer">
            <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="button button--secondary" href={data.socials[1].href} target="_blank" rel="noreferrer">
            <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
          {data.contact.confirmed && data.contact.email ? (
            <a className="button button--secondary" href={`mailto:${data.contact.email}`}>
              <Mail aria-hidden="true" /> Email
            </a>
          ) : null}
        </div>
        {!data.contact.confirmed ? (
          <p className="contact__note">Email and phone will appear here once confirmed.</p>
        ) : null}
      </div>
    </section>
  )
}
