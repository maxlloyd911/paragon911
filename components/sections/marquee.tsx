'use client'

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

const WORDS = ['PRODUCT', 'ENGINEERING', 'SYSTEMS', 'BUILT TO ADAPT']
const COPIES = 4

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

function MarqueeRow({ baseVelocity, outline = false }: { baseVelocity: number; outline?: boolean }) {
  const reduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const skewX = useTransform(smoothVelocity, [-2500, 2500], [10, -10])
  const x = useTransform(baseX, (v) => `${wrap(-100 / COPIES, 0, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    moveBy += direction.current * moveBy * factor
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x, skewX }} className="flex shrink-0 will-change-transform">
        {Array.from({ length: COPIES }).map((_, copy) => (
          <span
            key={copy}
            className={cn(
              'flex shrink-0 items-center text-[15vw] leading-[0.9] font-semibold tracking-[-0.05em] md:text-[11vw]',
              outline ? 'text-outline' : 'text-white',
            )}
          >
            {WORDS.map((word) => (
              <span key={word} className="flex items-center">
                <span className="px-[2vw]">{word}</span>
                <span className="text-[0.4em] text-white/40">{'\u2022'}</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee() {
  return (
    <section aria-label="Product, engineering, systems, built to adapt" className="relative overflow-hidden border-y border-white/10 bg-black py-10 md:py-16">
      <div aria-hidden="true" className="flex flex-col gap-2">
        <MarqueeRow baseVelocity={-2.2} />
        <MarqueeRow baseVelocity={2.2} outline />
      </div>
    </section>
  )
}
