import { useState } from 'react'
import { User } from 'lucide-react'

export default function ProfilePhoto({ src, alt, name }) {
  const [errored, setErrored] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Red glow behind the photo */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/30 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-[2rem] border-2 border-accent/70 bg-bg-secondary shadow-glow">
        <div className="aspect-[4/5] w-full">
          {!errored ? (
            <img
              src={src}
              alt={alt}
              onLoad={() => setLoaded(true)}
              onError={() => setErrored(true)}
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-bg-secondary text-ink-muted">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-border">
                <User size={36} strokeWidth={1.5} />
              </div>
              <p className="px-6 text-center text-sm">
                Add your photo at <code className="text-accent">public/profile.jpg</code>
              </p>
              <p className="px-6 text-center text-xs opacity-70">
                Placeholder — replace with your portrait
              </p>
            </div>
          )}
          {!loaded && !errored && (
            <div className="absolute inset-0 animate-pulse bg-bg-secondary" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Corner accent */}
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -right-4 -z-10 h-24 w-24 rounded-2xl border-2 border-accent/40"
      />
      <span className="sr-only">{name}</span>
    </div>
  )
}