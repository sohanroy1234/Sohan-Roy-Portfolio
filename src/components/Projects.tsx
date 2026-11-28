import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Reveal, Section, Tabs, Chip } from './ui'
import Diagram from './Diagrams'
import { ArrowUpRight, CloseIcon, GithubIcon, PlayIcon } from './Icons'
import { categories, projects, type Category, type Project } from '../data'

function LinkPill({ href, children, onDark }: { href: string; children: ReactNode; onDark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand ${onDark ? 'border-line bg-card' : 'border-line bg-paper2/70'}`}
    >
      {children}
    </a>
  )
}

function ProjectCard({
  p,
  wide,
  dimmed,
  onOpen,
  onHover,
}: {
  p: Project
  wide: boolean
  dimmed: boolean
  onOpen: () => void
  onHover: (id: string | null) => void
}) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const move = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', `${e.clientX - r.left}px`)
    el.style.setProperty('--py', `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 48, scale: 0.97 }}
      animate={{ opacity: seen ? (dimmed ? 0.5 : 1) : 0, y: seen ? 0 : 48, scale: seen ? 1 : 0.97 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      whileHover={{ y: -6 }}
      onPointerMove={move}
      onMouseEnter={() => onHover(p.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(p.id)}
      onBlur={() => onHover(null)}
      className={`card group relative overflow-hidden ${wide ? 'md:col-span-2' : ''}`}
      style={{ ['--accent' as string]: p.accent }}
    >
      {/* cursor-following highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(360px circle at var(--px,50%) var(--py,50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)' }}
      />
      <div className={`relative ${wide ? 'md:grid md:grid-cols-[0.9fr_1.1fr]' : ''}`}>
        <div
          className="flex h-44 items-center justify-center px-4 sm:h-52"
          style={{ background: 'color-mix(in srgb, var(--accent) 9%, transparent)' }}
        >
          <Diagram kind={p.kind} accent={p.accent} />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <h3 className="text-3xl font-bold sm:text-4xl">{p.title}</h3>
          <p className="mt-3 max-w-[52ch] text-lg leading-snug text-muted">{p.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.stack.slice(0, 5).map((s) => (
              <li key={s}>
                <Chip accent={p.accent}>{s}</Chip>
              </li>
            ))}
            {p.stack.length > 5 && (
              <li>
                <Chip>+{p.stack.length - 5} more</Chip>
              </li>
            )}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5"
              aria-label={`Read details about ${p.title}`}
            >
              Read details <ArrowUpRight width={16} height={16} />
            </button>
            {p.github && (
              <LinkPill href={p.github}>
                <GithubIcon width={16} height={16} /> GitHub
              </LinkPill>
            )}
            {p.demo && (
              <LinkPill href={p.demo}>
                <PlayIcon width={16} height={16} /> Demo video
              </LinkPill>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-black/65 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="card relative my-auto w-full max-w-3xl overflow-hidden"
      >
        <div className="flex h-48 items-center justify-center px-6 sm:h-60" style={{ background: `color-mix(in srgb, ${p.accent} 11%, transparent)` }}>
          <Diagram kind={p.kind} accent={p.accent} />
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-card transition-transform hover:rotate-90"
        >
          <CloseIcon />
        </button>
        <div className="p-6 sm:p-10">
          <h3 className="text-4xl font-bold sm:text-5xl">{p.title}</h3>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">{p.summary}</p>
          <h4 className="mt-8 text-xl font-semibold">What I built</h4>
          <ul className="mt-3 space-y-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-snug">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full" style={{ background: p.accent }} />
                <span className="max-w-[66ch]">{h}</span>
              </li>
            ))}
          </ul>
          <h4 className="mt-8 text-xl font-semibold">Tech used</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s}>
                <Chip accent={p.accent}>{s}</Chip>
              </li>
            ))}
          </ul>
          {(p.github || p.demo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.github && (
                <LinkPill href={p.github} onDark>
                  <GithubIcon width={16} height={16} /> View code on GitHub
                </LinkPill>
              )}
              {p.demo && (
                <LinkPill href={p.demo} onDark>
                  <PlayIcon width={16} height={16} /> Watch the demo
                </LinkPill>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [cat, setCat] = useState<'All' | Category>('All')
  const [hovered, setHovered] = useState<string | null>(null)
  const [open, setOpen] = useState<Project | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const list = projects.filter((p) => cat === 'All' || p.categories.includes(cat))

  return (
    <Section
      id="projects"
      title="Projects"
      lede="Three featured projects across AI-powered retrieval, offline network analysis and AWS-based CI/CD. Open any card for the full story."
    >
      <Reveal>
        <Tabs items={categories} value={cat} onChange={setCat} id="projects" label="Project categories" />
      </Reveal>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard
              key={p.id}
              p={p}
              wide={list.length % 2 === 1 && i === list.length - 1}
              dimmed={hovered !== null && hovered !== p.id}
              onHover={setHovered}
              onOpen={() => setOpen(p)}
            />
          ))}
        </AnimatePresence>
      </div>
      <AnimatePresence>{open && <Modal key={open.id} p={open} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
