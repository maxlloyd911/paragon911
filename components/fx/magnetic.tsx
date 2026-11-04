'use client'

import { motion, useSpring } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 })
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 })

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

export function LoopButton({
  href,
  children,
  size = 'md',
  label,
}: {
  href: string
  children: ReactNode
  size?: 'md' | 'lg'
  label?: string
}) {
  const sizing = size === 'lg' ? 'h-16 px-10 text-base' : 'h-12 px-7 text-sm'
  return (
    <Magnetic>
      <a
        href={href}
        data-cursor-label={label}
        className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/80 font-medium tracking-tight text-white transition-colors duration-500 ease-[var(--ease-expo)] hover:text-black focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black focus-visible:outline-none ${sizing}`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
        />
        <span className="relative">{children}</span>
        <span
          aria-hidden="true"
          className="relative inline-block transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-[360deg]"
        >
          {'\u221E'}
        </span>
      </a>
    </Magnetic>
  )
}
