'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ScrambleText } from '@/components/fx/scramble-text'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#engagements', label: 'Engagements' },
  { href: '#custom-request', label: 'Contact' },
]

export function SiteNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 mix-blend-difference"
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-between px-6 py-5 font-mono text-[11px] tracking-[0.2em] text-white uppercase md:px-10"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="paragon.tech home">
          <Image src="/images/paragon-mark-sm.png" alt="" width={32} height={32} className="size-8" priority />
          <span className="hidden sm:inline">paragon.tech</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={
                  link.label === 'Contact'
                    ? () => document.getElementById('custom-request')?.scrollIntoView({ behavior: 'smooth' })
                    : undefined
                }
                className="opacity-70 transition-opacity hover:opacity-100"
              >
                <ScrambleText text={link.label} scrambleOnHover duration={600} />
              </a>
            </li>
          ))}
        </ul>
        <a href="#custom-request" className="flex items-center gap-2 transition-opacity hover:opacity-70">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-60" />
            <span className="relative size-1.5 rounded-full bg-white" />
          </span>
          Start a project
        </a>
      </nav>
    </motion.header>
  )
}
