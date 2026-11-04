'use client'

import { useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ElementType } from 'react'
import { cn } from '@/lib/utils'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]{}=+*#%&'
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

type ScrambleTextProps = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  duration?: number
  scrambleOnHover?: boolean
}

export function ScrambleText({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  duration = 1400,
  scrambleOnHover = false,
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduceMotion = useReducedMotion()
  const [output, setOutput] = useState(text)
  const [started, setStarted] = useState(false)
  const frame = useRef(0)

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    const chars = text.split('')
    const revealAt = chars.map(
      (_, i) => (i / chars.length) * duration * 0.55 + Math.random() * duration * 0.45,
    )
    const current = chars.map((c) => (c === ' ' ? ' ' : randomGlyph()))
    const start = performance.now()
    let lastSwap = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const swap = now - lastSwap > 50
      if (swap) lastSwap = now
      let done = true
      const next = chars.map((c, i) => {
        if (c === ' ' || elapsed >= revealAt[i]) return c
        done = false
        if (swap) current[i] = randomGlyph()
        return current[i]
      })
      setOutput(next.join(''))
      if (!done) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [text, duration])

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setStarted(true)
      return
    }
    const timeout = window.setTimeout(() => {
      setStarted(true)
      run()
    }, delay)
    return () => {
      window.clearTimeout(timeout)
      cancelAnimationFrame(frame.current)
    }
  }, [inView, reduceMotion, delay, run])

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      onMouseEnter={scrambleOnHover && !reduceMotion ? run : undefined}
    >
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="transition-opacity duration-300"
        style={{ opacity: started ? 1 : 0 }}
      >
        {output}
      </span>
    </Tag>
  )
}
