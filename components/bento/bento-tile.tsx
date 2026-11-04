'use client'

import { useInView } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

function useTimecode(running: boolean) {
  const [frames, setFrames] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setFrames((f) => f + 1), 1000 / 24)
    return () => window.clearInterval(id)
  }, [running])
  const s = Math.floor(frames / 24)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}:${pad(frames % 24)}`
}

type BentoTileProps = {
  index: string
  title: string
  body: string
  className?: string
  children: (playing: boolean) => ReactNode
}

export function BentoTile({ index, title, body, className, children }: BentoTileProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const [hovered, setHovered] = useState(false)
  const [touch, setTouch] = useState(false)

  useEffect(() => {
    setTouch(window.matchMedia('(hover: none)').matches)
  }, [])

  const playing = hovered || (touch && inView)
  const timecode = useTimecode(playing)

  return (
    <article
      ref={ref}
      data-cursor
      data-cursor-label={playing ? 'Live' : 'Play'}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={cn(
        'group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#070707] transition-colors duration-500 hover:border-white/25',
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-0 -z-10 transition-[opacity,transform] duration-1000 ease-[var(--ease-expo)]',
          playing ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-40',
        )}
      >
        {children(playing)}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/40 to-transparent"
      />

      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
          <span>{index}</span>
          <span className="flex items-center gap-2" aria-hidden="true">
            <span className={cn('size-1.5 rounded-full', playing ? 'animate-blink bg-white' : 'bg-white/30')} />
            {playing ? `REC ${timecode}` : 'Hover to play'}
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-medium tracking-[-0.03em] text-white md:text-3xl">{title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-pretty text-white/55">{body}</p>
        </div>
      </div>
    </article>
  )
}
