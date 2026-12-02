import { motion } from 'framer-motion'
import { GraduationCap, Calendar } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { education } from '../data'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="My formal education grounding the engineering work above."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="card mt-12 max-w-3xl p-7 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
              <GraduationCap size={24} />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-ink">{education.degree}</h3>
              <p className="text-accent font-medium">{education.field}</p>
              <p className="mt-1 text-ink">{education.school}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm muted">
                <Calendar size={15} />
                {education.period}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-2 border-t border-border pt-5">
            {education.details.map((d) => (
              <li key={d} className="flex gap-2 text-sm muted leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {d}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}