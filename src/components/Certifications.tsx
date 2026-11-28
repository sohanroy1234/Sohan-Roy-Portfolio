import { motion } from 'framer-motion'
import { Reveal, Section, Chip } from './ui'
import { AwardIcon } from './Icons'
import { certifications, hackathons } from '../data'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications and achievements">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 200, damping: 22 }}
          >
            <motion.div
              whileHover={{ y: -8, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="card group relative h-full overflow-hidden p-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 origin-left transition-all duration-500 group-hover:h-full group-hover:opacity-15"
                style={{ background: c.color }}
              />
              <div className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-2xl text-ink" style={{ background: c.color }}>
                  <AwardIcon />
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-tight">{c.title}</h3>
                <p className="mt-2 text-muted">{c.issuer}</p>
                <p className="mt-3 text-sm font-semibold">{c.note}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <Reveal className="mt-8">
      <div className="card p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">Hackathons I have taken part in</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {hackathons.map((h) => (
            <li key={h}>
              <Chip>{h}</Chip>
            </li>
          ))}
        </ul>
      </div>
      </Reveal>
    </Section>
  )
}
