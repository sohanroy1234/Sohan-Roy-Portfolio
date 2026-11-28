import { useEffect, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { DownloadIcon, GithubIcon, LinkedinIcon, PinIcon } from './Icons'
import { Button } from './ui'
import { profile } from '../data'

function Portrait() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 14 })
  const sy = useSpring(py, { stiffness: 120, damping: 14 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-[min(70vw,21rem)]"
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ perspective: 900 }}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 15, delay: 0.15 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="h-full w-full rounded-[50%] bg-gradient-to-br from-brand via-coral to-sun p-[5px] shadow-[0_30px_70px_-20px_var(--brand)]"
      >
        <img
          src={`${import.meta.env.BASE_URL}sohan.jpg`}
          alt="Portrait of Sohan Roy"
          width={800}
          height={1000}
          className="h-full w-full rounded-[50%] bg-paper2 object-cover object-[50%_18%]"
          fetchPriority="high"
        />
      </motion.div>
    </div>
  )
}

function RotatingLine() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-lg text-muted sm:text-xl" aria-live="off">
      <span>Right now I enjoy building</span>
      <span className="relative inline-grid min-h-[1.75em] min-w-[16ch] overflow-hidden align-bottom">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-semibold text-ink"
          >
            {profile.roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
]

export default function Hero() {
const words = profile.name.split(' ')

return (
  <section id="top" className="relative z-10 pb-16 pt-28 sm:pt-36">
    <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
      <div className="order-2 lg:order-1">
        <h1 className="text-[clamp(3.6rem,13vw,8rem)] font-extrabold leading-[0.9]" aria-label={profile.name}>
          {words.map((word, wordIdx) => (
            <span key={wordIdx} className="block whitespace-nowrap">
              {word.split('').map((c, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '0.6em', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 + (wordIdx * 5 + idx) * 0.05, type: 'spring', stiffness: 140, damping: 16 }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-2xl font-medium leading-snug sm:text-3xl"
          >
            {profile.headline}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
            <RotatingLine />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects" arrow>View projects</Button>
              <Button href={profile.resume} variant="ghost" external>
                <DownloadIcon width={18} height={18} /> Resume
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-muted">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:text-brand"
                >
                  <Icon />
                </a>
              ))}
              <span className="ml-2 inline-flex items-center gap-1.5 text-base">
                <PinIcon width={18} height={18} /> {profile.location}
              </span>
            </div>
          </motion.div>
        </div>
        <div className="order-1 lg:order-2">
          <Portrait />
        </div>
      </div>
    </section>
  )
}
