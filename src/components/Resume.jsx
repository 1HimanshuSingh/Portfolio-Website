import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import { profile } from '../data'

export default function Resume() {
  return (
    <section id="resume" className="section bg-white">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="flex max-w-2xl flex-col gap-3"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Resume
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            One page, the essentials
          </h2>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            A concise, professional resume. Add a new PDF to the resume folder and it replaces this
            automatically.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col items-start gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={28} />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                {profile.name} — Resume
              </h3>
              <p className="text-sm text-slate-500">PDF · One page · Updated</p>
            </div>
          </div>
          <a
            href={profile.resume}
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg sm:w-auto"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}