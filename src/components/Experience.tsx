import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Reveal, Section } from './ui'
import { education, experience } from '../data'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <Section id="experience" title="Education">
      <div className="grid gap-12">
        {experience.length > 0 && <div>
          <Reveal><h3 className="mb-8 text-2xl font-semibold">Experience</h3></Reveal>
          <div ref={ref} className="relative pl-8 sm:pl-10">
            <div className="absolute bottom-2 left-[7px] top-2 w-0.5 rounded bg-line" aria-hidden="true" />
            <motion.div
              className="absolute bottom-2 left-[7px] top-2 w-0.5 origin-top rounded bg-brand"
              style={{ scaleY }}
              aria-hidden="true"
            />
            <ol className="space-y-10">
              {experience.map((e, i) => (
                <Reveal as="li" key={e.role} delay={i * 0.12} className="relative">
                  <span className="absolute -left-8 top-2 h-4 w-4 rounded-full border-[3px] border-brand bg-paper sm:-left-10" aria-hidden="true" />
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="card p-6"
                  >
                    <p className="text-sm font-semibold text-brand">{e.period}</p>
                    <h4 className="mt-1 text-2xl font-semibold">{e.role}</h4>
                    <p className="mt-1 text-muted">
                      {e.org}, {e.place}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((pt) => (
                        <li key={pt} className="max-w-[60ch] leading-snug">{pt}</li>
                      ))}
                    </ul>
                  </motion.div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>}

        <div>
          <div className="space-y-5">
            {education.map((ed, i) => (
              <Reveal key={ed.school} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-xl font-semibold leading-tight">{ed.school}</h4>
                  <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-sm font-semibold text-onbrand">{ed.score}</span>
                </div>
                <p className="mt-2 text-muted">{ed.detail}</p>
                <p className="mt-1 text-sm text-muted">
                  {ed.period}, {ed.place}
                </p>
              </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
