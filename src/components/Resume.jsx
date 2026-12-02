import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Resume"
          title="One page, the essentials"
          description="A concise, professional resume. Replace the placeholder PDF with your own."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="card mt-12 flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <FileText size={28} />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                {profile.name} — Resume
              </h3>
              <p className="text-sm muted">PDF · One page · Updated</p>
            </div>
          </div>
          <a href={profile.resume} download className="btn-primary w-full sm:w-auto">
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>
        <p className="mt-4 text-xs muted">
          Note: place your file at <code className="text-accent">public/Himanshu-Singh-Resume.pdf</code>.
        </p>
      </div>
    </section>
  )
}