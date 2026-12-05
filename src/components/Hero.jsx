import { motion } from 'framer-motion'
import { ArrowRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data'
import ProfilePhoto from './ProfilePhoto'

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
  { icon: FileText, href: profile.resume, label: 'Resume' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl animate-blob" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-blob [animation-delay:4s]" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-14 pb-20 sm:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.p variants={item} className="eyebrow mb-4">
            Hello, I&apos;m {profile.name}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Full Stack <span className="text-accent">Developer</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-lg font-medium text-ink sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl muted leading-relaxed">
            I develop reliable, scalable and user-focused applications using Java, Spring Boot,
            React and modern technologies. I enjoy solving complex problems and building real-world
            software solutions.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Projects
              <ArrowRight size={18} />
            </a>
            <a href={profile.resume} download className="btn-outline">
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-bg-secondary text-ink-muted transition-all hover:border-accent hover:text-accent hover:shadow-glow"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <ProfilePhoto
            src="/Himanshu%20Singh.jpg"
            alt={`${profile.name} profile photo`}
            name={profile.name}
          />
        </motion.div>
      </div>
    </section>
  )
}