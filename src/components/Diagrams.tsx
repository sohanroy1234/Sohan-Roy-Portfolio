import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { DiagramKind } from '../data'

/* Each project gets a small diagram of what it actually does. */

function useTicker(length: number, ms: number) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % length), ms)
    return () => clearInterval(t)
  }, [length, ms, reduce])
  return i
}

const text = { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600 } as const

function OrderFlow({ accent }: { accent: string }) {
  const reduce = useReducedMotion()
  const nodes = ['Order', 'Fraud', 'Stock', 'Payment', 'Done']
  const x = (i: number) => 36 + i * 62
  const active = useTicker(nodes.length, 900)
  return (
    <svg viewBox="0 0 340 130" className="h-full w-full" role="img" aria-label="Order event flow through Kafka services">
      <rect x="12" y="92" width="316" height="22" rx="11" fill={accent} opacity="0.14" />
      <text x="170" y="107" textAnchor="middle" fill={accent} style={text}>Kafka event bus</text>
      <line x1={x(0)} y1="46" x2={x(4)} y2="46" stroke={accent} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 5" />
      {nodes.map((n, i) => (
        <g key={n}>
          <line x1={x(i)} y1="58" x2={x(i)} y2="92" stroke={accent} strokeOpacity="0.35" strokeWidth="2" />
          <motion.circle
            cx={x(i)}
            cy="46"
            r="15"
            fill={i === active ? accent : 'var(--card)'}
            stroke={accent}
            strokeWidth="2"
            animate={{ scale: i === active && !reduce ? 1.18 : 1 }}
            style={{ transformOrigin: `${x(i)}px 46px` }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          />
          <text x={x(i)} y="50" textAnchor="middle" style={{ ...text, fontSize: 10 }} fill={i === active ? '#fff' : 'var(--ink)'}>
            {i + 1}
          </text>
          <text x={x(i)} y="23" textAnchor="middle" fill="var(--muted)" style={{ ...text, fontSize: 10 }}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  )
}

function Pipeline({ accent }: { accent: string }) {
  const stages = ['Test', 'Build', 'Push', 'Deploy', 'Smoke']
  const active = useTicker(stages.length + 1, 850)
  return (
    <svg viewBox="0 0 340 130" className="h-full w-full" role="img" aria-label="Pipeline stages from test to smoke test">
      {stages.map((s, i) => {
        const done = i < active
        const x = 10 + i * 66
        return (
          <g key={s}>
            {i > 0 && <line x1={x - 8} y1="52" x2={x} y2="52" stroke={accent} strokeWidth="2" strokeOpacity={done ? 0.9 : 0.3} />}
            <motion.rect
              x={x}
              y="30"
              width="52"
              height="44"
              rx="12"
              stroke={accent}
              strokeWidth="2"
              animate={{ fill: done ? accent : 'rgba(0,0,0,0)', fillOpacity: done ? 1 : 0 }}
              transition={{ duration: 0.35 }}
            />
            <text x={x + 26} y="56" textAnchor="middle" style={text} fill={done ? '#fff' : 'var(--ink)'}>
              {done ? '✓' : ''} {s}
            </text>
          </g>
        )
      })}
      <rect x="10" y="94" width="320" height="20" rx="10" fill={accent} opacity="0.14" />
      <text x="170" y="108" textAnchor="middle" fill={accent} style={text}>ECS Fargate x2 behind a load balancer</text>
    </svg>
  )
}

function Rag({ accent }: { accent: string }) {
  const rows = [
    { label: 'Dense + BM25', w: 300 },
    { label: 'Rank fusion', w: 232 },
    { label: 'Rerank', w: 164 },
    { label: 'Cited answer', w: 96 },
  ]
  const active = useTicker(rows.length, 1000)
  return (
    <svg viewBox="0 0 340 130" className="h-full w-full" role="img" aria-label="Retrieval funnel narrowing to a cited answer">
      {rows.map((r, i) => (
        <g key={r.label}>
          <motion.rect
            x={170 - r.w / 2}
            y={8 + i * 30}
            width={r.w}
            height="24"
            rx="12"
            fill={accent}
            animate={{ opacity: i === active ? 1 : 0.22 }}
            transition={{ duration: 0.4 }}
          />
          <text x="170" y={24 + i * 30} textAnchor="middle" style={text} fill={i === active ? '#fff' : 'var(--ink)'}>
            {r.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function Chain({ accent }: { accent: string }) {
  const steps = ['PDF', 'SHA-256', 'IPFS', 'On-chain']
  const active = useTicker(steps.length + 1, 900)
  const verified = active === steps.length
  return (
    <svg viewBox="0 0 340 130" className="h-full w-full" role="img" aria-label="Document hashed, pinned to IPFS and anchored on chain">
      {steps.map((s, i) => {
        const x = 12 + i * 82
        const lit = i < active
        return (
          <g key={s}>
            {i > 0 && <line x1={x - 14} y1="50" x2={x} y2="50" stroke={accent} strokeWidth="2.5" strokeOpacity={lit ? 1 : 0.3} />}
            <motion.rect
              x={x}
              y="26"
              width="62"
              height="48"
              rx="10"
              stroke={accent}
              strokeWidth="2"
              animate={{ fill: lit ? accent : 'rgba(0,0,0,0)', fillOpacity: lit ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <text x={x + 31} y="55" textAnchor="middle" style={text} fill={lit ? '#fff' : 'var(--ink)'}>{s}</text>
          </g>
        )
      })}
      <motion.g animate={{ opacity: verified ? 1 : 0.25 }} transition={{ duration: 0.3 }}>
        <rect x="90" y="92" width="160" height="26" rx="13" fill={accent} />
        <text x="170" y="109" textAnchor="middle" style={text} fill="#fff">QR scan: verified</text>
      </motion.g>
    </svg>
  )
}

function Agent({ accent }: { accent: string }) {
  const pts = [
    { x: 40, y: 64 }, { x: 110, y: 28 }, { x: 110, y: 100 }, { x: 190, y: 64 },
    { x: 262, y: 28 }, { x: 290, y: 96 },
  ]
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
  const path = [0, 1, 3, 4, 3, 2, 3, 5]
  const step = useTicker(path.length, 800)
  const current = path[step]
  return (
    <svg viewBox="0 0 340 130" className="h-full w-full" role="img" aria-label="Exploration graph with an agent visiting pages">
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke={accent} strokeOpacity="0.4" strokeWidth="2" />
      ))}
      {pts.map((p, i) => {
        const bug = i === 5
        const col = bug ? 'var(--coral)' : accent
        return (
          <g key={i}>
            {i === current && <circle cx={p.x} cy={p.y} r="17" fill={col} opacity="0.2" className="float-y" />}
            <motion.circle
              cx={p.x}
              cy={p.y}
              r="10"
              fill={i === current ? col : 'var(--card)'}
              stroke={col}
              strokeWidth="2.5"
              animate={{ scale: i === current ? 1.2 : 1 }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            />
            {bug && <text x={p.x} y={p.y + 4} textAnchor="middle" style={{ ...text, fontSize: 11 }} fill={i === current ? '#fff' : 'var(--coral)'}>!</text>}
          </g>
        )
      })}
    </svg>
  )
}

export default function Diagram({ kind, accent }: { kind: DiagramKind; accent: string }) {
  switch (kind) {
    case 'orderflow': return <OrderFlow accent={accent} />
    case 'pipeline': return <Pipeline accent={accent} />
    case 'rag': return <Rag accent={accent} />
    case 'chain': return <Chain accent={accent} />
    case 'agent': return <Agent accent={accent} />
  }
}
