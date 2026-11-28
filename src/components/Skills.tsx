import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, Section, Tabs } from './ui'
import { skillGroups } from '../data'

export default function Skills() {
  const names = skillGroups.map((g) => g.name)
  const [value, setValue] = useState<string>(names[0])
  const group = skillGroups.find((g) => g.name === value) ?? skillGroups[0]

  return (
    <Section id="skills" title="What I work with" lede="Pick a category to see the tools I use in it.">
      <Reveal>
        <Tabs items={names} value={value} onChange={setValue} id="skills" label="Skill categories" />
      </Reveal>
      <Reveal delay={0.12}>
      <div className="card mt-6 min-h-[15rem] p-6 sm:p-10" role="tabpanel" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={group.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <h3 className="mb-6 text-2xl font-semibold sm:text-3xl">{group.name}</h3>
            <motion.ul
              className="flex flex-wrap gap-3"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
            >
              {group.items.map((s) => (
                <motion.li
                  key={s}
                  variants={{ hidden: { opacity: 0, scale: 0.85, y: 8 }, show: { opacity: 1, scale: 1, y: 0 } }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                  className="cursor-default rounded-full border border-line bg-paper2/70 px-4 py-2 text-base font-medium transition-colors hover:border-brand hover:bg-brand hover:text-onbrand"
                >
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </AnimatePresence>
      </div>
      </Reveal>
    </Section>
  )
}
