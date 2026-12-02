import { useEffect, useState } from 'react'
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data'

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="border-t border-border bg-bg-primary">
      <div className="container-x flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-ink">{profile.name}</p>
          <p className="text-sm text-accent">{profile.role}</p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink-muted transition-all hover:border-accent hover:text-accent"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-xs muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>

      {show && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-glow transition-transform hover:scale-110 hover:bg-accent-hover"
        >
          <ArrowUp size={22} />
        </button>
      )}
    </footer>
  )
}