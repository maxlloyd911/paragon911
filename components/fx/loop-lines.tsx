'use client'

import { useEffect, useRef, useState } from 'react'

const CX = 800
const CY = 450

function lemniscate(a: number, squash = 1) {
  const steps = 160
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const s = Math.sin(t)
    const c = Math.cos(t)
    const den = 1 + s * s
    const x = CX + (a * c) / den
    const y = CY + ((a * s * c) / den) * squash
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}Z`
}

const LOOPS = [
  { d: lemniscate(760, 1.25), duration: '18s', opacity: 0.08 },
  { d: lemniscate(640, 1.1), duration: '22s', opacity: 0.07 },
  { d: lemniscate(520, 1), duration: '14s', opacity: 0.06 },
  { d: lemniscate(860, 1.45), duration: '26s', opacity: 0.05 },
]

export function LoopLines({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    })
    observer.observe(svg)

    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
    >
      <defs>
        <radialGradient id="loop-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="loop-mask">
          <rect width="1600" height="900" fill="url(#loop-fade)" />
        </mask>
      </defs>
      <g mask="url(#loop-mask)">
        {LOOPS.map((loop, i) => (
          <g key={i}>
            <path d={loop.d} stroke="white" strokeOpacity={loop.opacity} strokeWidth={1} />
            <path
              d={loop.d}
              pathLength={1000}
              stroke="white"
              strokeOpacity={0.55}
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeDasharray="70 930"
              className="animate-dash"
              style={{
                ['--dash-duration' as string]: loop.duration,
                animationDelay: `-${i * 3}s`,
                animationPlayState: inView ? 'running' : 'paused',
              }}
            />
          </g>
        ))}
        <g
          className="animate-spin-slower"
          style={{ transformOrigin: '800px 450px', animationPlayState: inView ? 'running' : 'paused' }}
        >
          <circle cx={CX} cy={CY} r={430} stroke="white" strokeOpacity={0.05} strokeDasharray="2 10" />
          <circle cx={CX} cy={CY} r={560} stroke="white" strokeOpacity={0.035} />
        </g>
      </g>
    </svg>
  )
}
