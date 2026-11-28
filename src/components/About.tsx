import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Reveal, Section } from './ui'
import { focus, profile, stats } from '../data'

function Count({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const from = to > 1000 ? to - 40 : 0
  const [v, setV] = useState(reduce ? to : from)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(from, to, { duration: 1.5, ease: [0.22, 1, 0.36, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, reduce, from, to])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

export default function About() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <Section id="about" title="A passionate individual who loves turning ideas into working software.">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="max-w-[62ch] text-lg leading-relaxed text-muted sm:text-xl">{profile.summary}</p>
          </Reveal>

          <ul className="mt-10 space-y-1" onMouseLeave={() => setHover(null)}>
            {focus.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.1} y={28}>
              <div
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                tabIndex={0}
                className="relative rounded-2xl px-5 py-4 outline-none"
              >
                {hover === i && (
                  <motion.span
                    layoutId="focus-hover"
                    className="absolute inset-0 rounded-2xl border border-brand/30 bg-brand/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <div className="relative">
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="mt-1 max-w-[56ch] text-muted">{f.text}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 self-start">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, rotate: i % 2 ? 1.2 : -1.2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="card p-6"
              >
                <div className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
                  <Count to={s.value} decimals={s.decimals} />
                  {s.suffix}
                </div>
                <div className="mt-2 text-base text-muted">{s.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
