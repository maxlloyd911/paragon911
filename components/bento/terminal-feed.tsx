'use client'

import { useEffect, useState } from 'react'

const LOG = [
  'paragon / product workspace',
  '\u2192 reviewing product requirements',
  '\u2192 mapping system architecture',
  '\u2713 implementation plan ready',
  '\u2192 connecting product interfaces',
  '\u2192 integrating project workflows',
  '\u2713 build prepared for review',
  '\u2192 validating launch checklist',
  '\u2713 handoff notes assembled',
  '\u21BB iteration: gathering feedback\u2026',
]

const VISIBLE = 8

export function TerminalFeed({ playing }: { playing: boolean }) {
  const [cursor, setCursor] = useState(5)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setCursor((c) => c + 1), 420)
    return () => window.clearInterval(id)
  }, [playing])

  const start = Math.max(0, cursor - VISIBLE)
  const lines = Array.from({ length: cursor - start }, (_, i) => LOG[(start + i) % LOG.length])

  return (
    <div className="absolute inset-0 flex flex-col justify-start gap-1.5 bg-[#070707] p-6 pt-16 font-mono text-[11px] leading-relaxed text-white/70 md:p-8 md:pt-16 md:text-xs">
      {lines.map((line, i) => (
        <div
          key={start + i}
          className={
            line.startsWith('\u2713') ? 'text-white' : line.startsWith('!') ? 'text-white/40 line-through' : undefined
          }
        >
          {line}
        </div>
      ))}
      <span className="animate-blink inline-block h-3.5 w-2 bg-white" />
    </div>
  )
}
