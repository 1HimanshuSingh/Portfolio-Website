import { motion } from 'framer-motion'
import { Code2, Database, Brain, Rocket, GraduationCap, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'

const highlights = [
  {
    icon: GraduationCap,
    title: 'CS Engineering',
    text: 'Computer Science Engineering student with a strong foundation in core fundamentals.',
  },
  {
    icon: Code2,
    title: 'Backend Engineering',
    text: 'Building secure, scalable services with Java, Spring Boot and REST APIs.',
  },
  {
    icon: Database,
    title: 'Full Stack',
    text: 'Connecting robust backends with modern, responsive React frontends.',
  },
  {
    icon: Brain,
    title: 'AI Integration',
    text: 'Integrating LLM APIs and RAG pipelines into real applications.',
  },
  {
    icon: Sparkles,
    title: 'Problem Solving',
    text: 'Enjoying data structures, algorithms and clean system design.',
  },
  {
    icon: Rocket,
    title: 'Continuous Learning',
    text: 'Always exploring microservices, distributed systems and new tooling.',
  },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering reliable software, end to end"
          description="An aspiring Full Stack and Backend Developer focused on building software that is scalable, secure and genuinely useful."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="card p-7 sm:p-8"
          >
            <p className="muted leading-relaxed">
              I&apos;m a Computer Science Engineering student at Chandigarh University with a deep
              interest in <span className="text-ink">backend engineering</span>. I build with{' '}
              <span className="text-ink">Java and Spring Boot</span>, designing clean REST APIs,
              secure authentication and data models backed by PostgreSQL and Redis.
            </p>
            <p className="mt-4 muted leading-relaxed">
              Beyond the backend, I work across the stack with React and Tailwind CSS, and I&apos;m
              increasingly focused on <span className="text-ink">AI application integration</span>{' '}
              using LLM APIs and retrieval pipelines. I care about solving complex problems, writing
              maintainable code and never stop learning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="card card-hover p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <h.icon size={20} />
                </div>
                <h3 className="font-semibold text-ink">{h.title}</h3>
                <p className="mt-1 text-sm muted leading-relaxed">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}