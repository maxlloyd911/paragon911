'use client'

import { motion } from 'framer-motion'
import { LoopLines } from '@/components/fx/loop-lines'
import { LoopButton } from '@/components/fx/magnetic'
import { ScrambleText } from '@/components/fx/scramble-text'
import { HeroLogo } from './hero-logo'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] as const },
})

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex h-svh min-h-[640px] flex-col items-center justify-center overflow-hidden bg-black px-6"
    >
      <LoopLines className="absolute inset-0 h-full w-full" />

      <div className="relative z-10 flex flex-col items-center">
        <HeroLogo />

        <div className="-mt-[2svh] flex flex-col items-center text-center">
          <ScrambleText
            text="paragon.tech"
            delay={900}
            className="font-mono text-xs tracking-[0.4em] text-white/60 uppercase"
          />
          <h1
            id="hero-title"
            className="mt-4 max-w-4xl text-3xl font-medium tracking-[-0.04em] text-balance text-white md:text-5xl"
          >
            <ScrambleText text="Product engineering for what's next." delay={1200} duration={1600} />{' '}
            <span className="text-outline">
              <ScrambleText text="Built around you." delay={1700} duration={1200} />
            </span>
          </h1>
          <motion.p
            {...fadeUp(1.9)}
            className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-white/55 md:text-base"
          >
            Paragon Tech is a product engineering studio building web platforms, AI-enabled tools, and custom software
            around real business needs.
          </motion.p>
          <motion.div {...fadeUp(2.1)} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <LoopButton href="#engagements" label="Explore">
              Explore engagements
            </LoopButton>
            <a
              href="#custom-request"
              className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase transition-colors hover:text-white"
            >
              Have a project in mind? {'\u2192'}
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...fadeUp(2.2)}
        className="absolute inset-x-6 bottom-6 z-10 flex items-end justify-between font-mono text-[10px] tracking-[0.25em] text-white/40 uppercase md:inset-x-10 md:bottom-8"
      >
        <span className="hidden sm:block">Product engineering studio</span>
        <span className="flex flex-col items-center gap-3">
          <span>Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
          </span>
        </span>
        <span className="hidden sm:block">Built for scale</span>
      </motion.div>
    </section>
  )
}
