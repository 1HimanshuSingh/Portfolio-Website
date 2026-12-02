import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

const socials = [
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email', value: profile.email },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn', value: 'himanshu-singh' },
  { icon: Github, href: profile.github, label: 'GitHub', value: `@${profile.githubHandle}` },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.subject.trim()) errors.subject = 'Please enter a subject.'
  if (!form.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status !== 'idle') setStatus('idle')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus('error')
      return
    }
    // No backend configured: open the visitor's email client with a prefilled draft.
    // We do NOT claim the message was sent.
    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('success')
    setForm(initialForm)
  }

  const fieldClasses = (name) =>
    `w-full rounded-lg border bg-bg-primary px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:outline-none ${
      errors[name]
        ? 'border-accent focus:border-accent'
        : 'border-border focus:border-accent'
    }`

  return (
    <section id="contact" className="section bg-bg-secondary/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="Have an opportunity or a project in mind? Reach out and I'll get back to you."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            {socials.map(({ icon: Icon, href, label, value }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="card card-hover flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wide text-ink-muted">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-medium text-ink">{value}</span>
                </span>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={fieldClasses('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-accent">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={fieldClasses('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-accent">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-ink">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className={fieldClasses('subject')}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1 text-xs text-accent">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className={`${fieldClasses('message')} resize-y`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-accent">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary mt-6 w-full">
              <Send size={18} />
              Send Message
            </button>

            {/* Honest status messages */}
            <div aria-live="polite" className="mt-4">
              {status === 'success' && (
                <p className="flex items-start gap-2 rounded-lg border border-green-600/40 bg-green-600/10 p-3 text-sm text-green-400">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  Your email draft is ready. It opened in your default mail app — please send it
                  there. No message is sent automatically.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-start gap-2 rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm text-accent">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  Please fix the highlighted fields and try again.
                </p>
              )}
            </div>
            <p className="mt-3 text-xs muted">
              This form opens your email client with a prefilled draft. Connect a backend or
              service (e.g. Formspree) to send messages directly.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}