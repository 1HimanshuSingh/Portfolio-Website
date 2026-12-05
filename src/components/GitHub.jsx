import { motion } from 'framer-motion'
import { Star, GitFork, ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

const highlights = [
  'E-Commerce Backend System — Java, Spring Boot, Redis, Docker',
  'Payment & Ledger Simulator — Kafka, PostgreSQL, idempotency',
  'AI-Powered Application — LLM APIs, React, intelligent search',
]

export default function GitHub() {
  return (
    <section id="github" className="section bg-bg-secondary/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="GitHub"
          title="Open source & code activity"
          description="Explore my repositories and the systems I build in public."
        />

        <div className="mt-12">
          {/* Repo highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="card p-6"
          >
            <h3 className="mb-4 flex items-center gap-2 font-semibold text-ink">
              <Star size={20} className="text-accent" />
              Repository Highlights
            </h3>
            <ul className="space-y-3">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 rounded-lg border border-border bg-bg-primary p-3 text-sm text-ink-muted"
                >
                  <GitFork size={16} className="mt-0.5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline mt-5 w-full"
            >
              View GitHub Profile
              <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}