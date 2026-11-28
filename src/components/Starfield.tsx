import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  a: number
  speed: number
  phase: number
  depth: number
}

/* Twinkling stars and the occasional shooting star, drawn behind the page in the dark theme. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let stars: Star[] = []
    let raf = 0
    let shooter: { x: number; y: number; vx: number; vy: number; life: number } | null = null
    let nextShot = performance.now() + 4000

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(420, Math.round((w * h) / 5200))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.25,
        a: Math.random() * 0.55 + 0.35,
        speed: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random(),
      }))
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      if (document.documentElement.dataset.theme === 'dark') {
        const sy = window.scrollY
        for (const s of stars) {
          const y = (((s.y - sy * (0.015 + s.depth * 0.05)) % h) + h) % h
          const tw = reduce ? 1 : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin((now / 1000) * s.speed + s.phase))
          ctx.globalAlpha = s.a * tw
          ctx.fillStyle = s.depth > 0.88 ? '#b9d2ff' : s.depth > 0.76 ? '#ffd6e8' : '#ffffff'
          ctx.beginPath()
          ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
          ctx.fill()
        }
        if (!reduce) {
          if (!shooter && now > nextShot) {
            shooter = { x: Math.random() * w * 0.8 + w * 0.1, y: Math.random() * h * 0.35, vx: 7 + Math.random() * 3, vy: 3.5 + Math.random() * 2, life: 0 }
            nextShot = now + 7000 + Math.random() * 6000
          }
          if (shooter) {
            shooter.x += shooter.vx
            shooter.y += shooter.vy
            shooter.life += 1
            const fade = Math.max(0, 1 - shooter.life / 55)
            const g = ctx.createLinearGradient(shooter.x, shooter.y, shooter.x - shooter.vx * 14, shooter.y - shooter.vy * 14)
            g.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`)
            g.addColorStop(1, 'rgba(255,255,255,0)')
            ctx.globalAlpha = 1
            ctx.strokeStyle = g
            ctx.lineWidth = 1.6
            ctx.beginPath()
            ctx.moveTo(shooter.x, shooter.y)
            ctx.lineTo(shooter.x - shooter.vx * 14, shooter.y - shooter.vy * 14)
            ctx.stroke()
            if (shooter.life > 55) shooter = null
          }
        }
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="starfield" />
}
