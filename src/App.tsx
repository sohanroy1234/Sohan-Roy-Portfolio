import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Starfield from './components/Starfield'
import { profile } from './data'

export default function App() {
  const [theme, setTheme] = useState<string>(() => document.documentElement.dataset.theme ?? 'dark')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage can be unavailable; the toggle still works for this visit */
      }
      return next
    })
  }, [])

  // cursor spotlight: update CSS variables directly, no React re-render
  useEffect(() => {
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
        document.documentElement.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-brand via-coral to-sun"
        style={{ scaleX: progress }}
      />
      <Starfield />
      <div className="spotlight" aria-hidden="true" />
      <Navbar theme={theme} onToggle={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-line py-10">
        <div className="section-wrap flex flex-col items-start justify-between gap-3 text-muted sm:flex-row sm:items-center">
          <p>Designed and built by {profile.name}.</p>
          <p>Made with React, Tailwind CSS and Framer Motion.</p>
        </div>
      </footer>
    </MotionConfig>
  )
}
