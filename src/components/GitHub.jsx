import { motion } from 'framer-motion'
import { Github, Star, GitFork, ExternalLink } from 'lucide-react'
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
          description="Explore my repositories, contributions and the systems I build in public."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contribution graph placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="card p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-semibold text-ink">
                <Github size={20} className="text-accent" />
                Contribution Graph
              </h3>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-accent hover:text-accent-hover"
              >
                @{profile.githubHandle}
              </a>
            </div>

            <div
              role="img"
              aria-label="GitHub contribution graph placeholder"
              className="rounded-xl border border-dashed border-border bg-bg-primary p-4"
            >
              <div className="grid grid-flow-col grid-rows-7 gap-1">
                {Array.from({ length: 7 * 26 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{
                      backgroundColor:
                        i % 11 === 0
                          ? '#DC2626'
                          : i % 5 === 0
                          ? 'rgba(220,38,38,0.5)'
                          : i % 3 === 0
                          ? 'rgba(220,38,38,0.22)'
                          : '#30343A',
                    }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs muted">
              Placeholder graph — replace with your live GitHub contribution data.
            </p>
          </motion.div>

          {/* Repo highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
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