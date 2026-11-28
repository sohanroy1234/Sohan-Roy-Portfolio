import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'
import { profile } from '../data'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  const [hover, setHover] = useState<string | null>(null)
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    const hero = document.getElementById('top')
    if (hero) obs.observe(hero)
    return () => obs.disconnect()
  }, [])

  const dark = theme === 'dark'

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-full border border-line bg-card/75 py-2 pl-3 pr-2 shadow-[var(--shadow)] backdrop-blur-xl"
      >
        <a
          href="#top"
          aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-base font-bold text-onbrand transition-transform duration-300 hover:rotate-[-8deg] hover:scale-105"
        >
          SM
        </a>

        <ul className="hidden items-center md:flex" onMouseLeave={() => setHover(null)}>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onMouseEnter={() => setHover(l.id)}
                onFocus={() => setHover(l.id)}
                onBlur={() => setHover(null)}
                className="relative block rounded-full px-4 py-2 text-[0.95rem] font-semibold"
                aria-current={active === l.id ? 'true' : undefined}
              >
                {hover === l.id && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-brand/15"
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  />
                )}
                <span className={`relative z-10 transition-colors ${active === l.id ? 'text-brand' : 'text-ink'}`}>{l.label}</span>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-brand"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-brand hover:text-brand"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-[0.95rem] font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5 sm:block"
          >
            Resume
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="card mx-auto mt-2 max-w-4xl p-2 md:hidden"
          >
            {[...links, { id: 'resume', label: 'Resume' }].map((l) => (
              <a
                key={l.id}
                href={l.id === 'resume' ? profile.resume : `#${l.id}`}
                target={l.id === 'resume' ? '_blank' : undefined}
                rel={l.id === 'resume' ? 'noreferrer noopener' : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-lg font-semibold transition-colors hover:bg-brand/15 ${active === l.id ? 'text-brand' : ''}`}
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
