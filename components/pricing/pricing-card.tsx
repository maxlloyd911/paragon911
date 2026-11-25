'use client'

import { motion, useSpring } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

export type Tier = {
  id: string
  label: string
  title: string
  subtext: string
  features: string[]
  featured?: boolean
}

const BORDER_MASK = {
  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
  WebkitMaskComposite: 'xor',
  mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
} as const

export function PricingCard({ tier }: { tier: Tier }) {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })
  const featured = !!tier.featured

  return (
    <div className="group/card relative h-full [perspective:1200px]">
      {featured && (
        <div
          aria-hidden="true"
          className="animate-glow pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-white/[0.08] blur-3xl"
        />
      )}
      <motion.div
        ref={ref}
        data-cursor
        data-cursor-label={featured ? tier.title : 'View'}
        onPointerMove={(e) => {
          const el = ref.current
          if (!el || e.pointerType !== 'mouse') return
          const rect = el.getBoundingClientRect()
          const px = (e.clientX - rect.left) / rect.width
          const py = (e.clientY - rect.top) / rect.height
          rotateY.set((px - 0.5) * 8)
          rotateX.set((0.5 - py) * 8)
          el.style.setProperty('--mx', `${px * 100}%`)
          el.style.setProperty('--my', `${py * 100}%`)
        }}
        onPointerLeave={() => {
          rotateX.set(0)
          rotateY.set(0)
        }}
        style={{ rotateX, rotateY }}
        className={cn(
          'relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 backdrop-blur-2xl transition-shadow duration-700 md:p-10',
          featured
            ? 'bg-gradient-to-b from-white/[0.1] to-white/[0.02] shadow-[0_40px_120px_-40px_rgba(255,255,255,0.35),inset_0_1px_0_0_rgba(255,255,255,0.25)] hover:shadow-[0_40px_160px_-30px_rgba(255,255,255,0.55),inset_0_1px_0_0_rgba(255,255,255,0.3)]'
            : 'bg-white/[0.025] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:shadow-[0_30px_120px_-40px_rgba(255,255,255,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)]',
        )}
      >
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 rounded-[2rem] p-px', featured ? 'bg-white/25' : 'bg-white/10')}
          style={BORDER_MASK}
        />
        {featured && (
          <div
            aria-hidden="true"
            className="animate-border-spin pointer-events-none absolute inset-0 rounded-[2rem] p-px"
            style={{
              ...BORDER_MASK,
              background:
                'conic-gradient(from var(--border-angle), transparent 0%, transparent 62%, rgba(255,255,255,0.95) 78%, transparent 92%)',
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] p-px opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          style={{
            ...BORDER_MASK,
            background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.9), transparent 60%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          style={{
            background:
              'radial-gradient(480px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,0.09), transparent 50%)',
          }}
        />

        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase">{tier.label}</span>
          </div>

          <h3
            className={cn(
              'mt-8 font-medium tracking-[-0.05em] break-words text-balance uppercase',
              featured ? 'text-3xl text-white md:text-5xl lg:text-4xl xl:text-5xl' : 'text-3xl text-white/90 md:text-4xl xl:text-4xl',
            )}
          >
            {tier.title}
          </h3>

          <div className="mt-8 border-t border-white/10 pt-8">
            <p className="text-base leading-relaxed text-pretty text-white/70">{tier.subtext}</p>
          </div>

          <ul className="mt-8 flex flex-col gap-3.5">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                <span
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                    featured ? 'bg-white text-black' : 'border border-white/20 text-white/80',
                  )}
                >
                  <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a
            href={process.env.NEXT_PUBLIC_CAL_LINK || '#custom-request'}
            target="_blank"
            rel="noopener noreferrer"
            data-plan={tier.id}
            className="group/cta relative mt-10 inline-flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-white/25 text-sm font-medium tracking-tight text-white transition-colors duration-500 hover:text-black focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black focus-visible:outline-none lg:mt-auto"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover/cta:translate-y-0"
            />
            <span className="relative">Get Your Proposal</span>
            <ArrowUpRight
              aria-hidden="true"
              className="relative size-4 transition-transform duration-500 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>
    </div>
  )
}
