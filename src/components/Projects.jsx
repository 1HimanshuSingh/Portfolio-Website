import { motion } from 'framer-motion'
import { Github, ExternalLink, Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="section bg-bg-secondary/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real-world systems I've engineered"
          description="A selection of backend and full stack projects. Repository and live demo links are placeholders to be updated."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card card-hover flex flex-col overflow-hidden"
            >
              {/* Thumbnail */}
              <div
                className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${project.accent}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:22px_22px]"
                />
                <span className="text-5xl drop-shadow-lg" role="img" aria-label={project.title}>
                  {project.thumbnail}
                </span>
                <span className="absolute left-4 top-4 rounded-md bg-bg-primary/70 px-2 py-1 text-xs font-medium text-ink-muted backdrop-blur">
                  Project 0{i + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
                <p className="mt-2 text-sm muted leading-relaxed">{project.description}</p>

                <ul className="mt-4 grid grid-cols-1 gap-1.5">
                  {project.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-muted">
                      <Check size={15} className="shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-border bg-bg-primary px-2.5 py-1 text-xs text-ink-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-3 pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline flex-1 !px-4 !py-2.5 text-xs"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary flex-1 !px-4 !py-2.5 text-xs"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}