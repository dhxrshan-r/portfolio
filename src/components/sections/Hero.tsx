import { ArrowDown, ArrowUpRight, Github } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { PortfolioData } from '../../types/portfolio'

export function Hero({ data }: { data: PortfolioData }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero" id="top">
      <motion.div
        className="hero__content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <span className="status-pill"><span /> Open to AI & data opportunities</span>
        <p className="hero__kicker">Hello, I'm</p>
        <h1>{data.name}</h1>
        <p className="hero__role">{data.role}</p>
        <p className="hero__tagline">{data.tagline}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projects">
            View projects <ArrowDown aria-hidden="true" />
          </a>
          <a className="button button--secondary" href={data.socials[0].href} target="_blank" rel="noreferrer">
            <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </motion.div>
      <motion.div
        className="hero__visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        aria-hidden="true"
      >
        <div className="orbit orbit--one" />
        <div className="orbit orbit--two" />
        <div className="hero-card">
          <span>AI / DATA</span>
          <strong>From sensor<br />to insight.</strong>
          <small>Python · SQL · LLMs · RAG</small>
        </div>
      </motion.div>
      <div className="hero__scroll">Scroll to explore <ArrowDown aria-hidden="true" /></div>
    </section>
  )
}
