import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from './Icons'

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  id,
  label,
}: {
  items: readonly T[]
  value: T
  onChange: (v: T) => void
  id: string
  label: string
}) {
  const [hover, setHover] = useState<T | null>(null)
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap gap-1 rounded-3xl border border-line bg-card/80 p-1.5 backdrop-blur"
      onMouseLeave={() => setHover(null)}
    >
      {items.map((it) => {
        const active = value === it
        return (
          <button
            key={it}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(it)}
            onMouseEnter={() => setHover(it)}
            onFocus={() => setHover(it)}
            onBlur={() => setHover(null)}
            className="relative rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          >
            {hover === it && !active && (
              <motion.span
                layoutId={`${id}-hover`}
                className="absolute inset-0 rounded-full bg-brand/15"
                transition={{ type: 'spring', stiffness: 500, damping: 36 }}
              />
            )}
            {active && (
              <motion.span
                layoutId={`${id}-active`}
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className={`relative z-10 ${active ? 'text-onbrand' : 'text-ink'}`}>{it}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Reveal({
  children,
  delay = 0,
  y = 36,
  as = 'div',
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  as?: 'div' | 'li'
  className?: string
}) {
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export function Section({
  id,
  title,
  lede,
  children,
}: {
  id: string
  title: string
  lede?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="relative z-10 py-20 sm:py-28">
      <div className="section-wrap">
        <Reveal className="mb-10 max-w-2xl sm:mb-14">
          <h2 className="text-4xl font-semibold sm:text-6xl">{title}</h2>
          {lede && <p className="mt-5 text-lg text-muted">{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Button({
  href,
  children,
  variant = 'primary',
  external,
  download,
  arrow,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  external?: boolean
  download?: boolean
  arrow?: boolean
}) {
  const style =
    variant === 'primary'
      ? 'bg-brand text-onbrand shadow-[0_10px_30px_-10px_var(--brand)] hover:-translate-y-0.5'
      : 'border border-line bg-card text-ink hover:-translate-y-0.5 hover:border-brand'
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-all duration-300 active:translate-y-0 ${style}`}
    >
      {children}
      {arrow && <ArrowUpRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </a>
  )
}

export function Chip({ children, accent }: { children: ReactNode; accent?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border border-line bg-paper2/70 px-3 py-1 text-sm font-medium text-ink"
      style={accent ? { borderColor: `color-mix(in srgb, ${accent} 45%, transparent)` } : undefined}
    >
      {children}
    </span>
  )
}
