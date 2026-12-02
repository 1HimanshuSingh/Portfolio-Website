import { motion } from 'framer-motion'
import {
  Coffee,
  Layout,
  Database,
  Wrench,
  Cloud,
  BrainCircuit,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data'

const icons = {
  Backend: Coffee,
  Frontend: Layout,
  Database: Database,
  Tools: Wrench,
  DevOps: Cloud,
  AI: BrainCircuit,
}

export default function Skills() {
  return (
    <section id="skills" className="section bg-bg-primary">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technical Skills"
          title="The technologies I build with"
          description="A focused toolkit spanning backend engineering, modern frontends, data, DevOps and AI."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category] || Wrench
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="card card-hover p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      group.accent
                        ? 'bg-accent text-white'
                        : 'bg-accent/10 text-accent'
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {group.category}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-bg-primary px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-accent/60 hover:text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}