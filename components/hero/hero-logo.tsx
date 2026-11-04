'use client'

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useEffect } from 'react'

const DEPTH_LAYERS = [
  { z: -36, opacity: 0.12, brightness: 0.35 },
  { z: -24, opacity: 0.2, brightness: 0.5 },
  { z: -12, opacity: 0.35, brightness: 0.7 },
]

const LOGO_SRC = '/images/paragon-mark.png'

function LogoPlate({ priority = false }: { priority?: boolean }) {
  return (
    <div className="absolute inset-[9%]">
      <Image
        src={LOGO_SRC}
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 768px) 80vw, 50vh"
        className="object-contain"
        draggable={false}
      />
    </div>
  )
}

export function HeroLogo() {
  const reduceMotion = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 50, damping: 18, mass: 1 }
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-16, 16]), spring)
  const rotateX = useSpring(useTransform(my, [-1, 1], [12, -12]), spring)
  const x = useSpring(useTransform(mx, [-1, 1], [-24, 24]), spring)
  const y = useSpring(useTransform(my, [-1, 1], [-16, 16]), spring)

  useEffect(() => {
    if (reduceMotion) return
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my, reduceMotion])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, filter: 'blur(24px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative aspect-square w-[min(88vw,56svh)]"
      style={{ perspective: 1400 }}
    >
      <div
        aria-hidden="true"
        className="animate-glow absolute inset-[12%] rounded-full bg-white/10 blur-[80px]"
      />

      <motion.div
        className="absolute inset-0"
        style={{ rotateX, rotateY, x, y, transformStyle: 'preserve-3d' }}
      >
        <div className="animate-sway absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          {DEPTH_LAYERS.map((layer) => (
            <div
              key={layer.z}
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                transform: `translateZ(${layer.z}px)`,
                opacity: layer.opacity,
                filter: `brightness(${layer.brightness})`,
              }}
            >
              <LogoPlate />
            </div>
          ))}

          <div
            className="absolute inset-0"
            style={{ transform: 'translateZ(0px)', filter: 'drop-shadow(0 0 28px rgba(255,255,255,0.35))' }}
          >
            <LogoPlate priority />
            <span className="sr-only">Paragon ouroboros logo with PT monogram</span>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            className="animate-spin-slow absolute -inset-[6%] h-[112%] w-[112%]"
            style={{ transform: 'translateZ(60px)' }}
          >
            <defs>
              <path id="ring-path" d="M250 250 m-232 0 a232 232 0 1 1 464 0 a232 232 0 1 1 -464 0" />
            </defs>
            <text className="fill-white/45 font-mono text-[10px] tracking-[0.42em] uppercase">
              <textPath href="#ring-path" textLength={1440} lengthAdjust="spacing">
                {'paragon.tech \u2022 infinite loop \u2022 est. mmxxvi \u2022 no end state \u2022 '}
              </textPath>
            </text>
          </svg>
        </div>
      </motion.div>
    </motion.div>
  )
}
