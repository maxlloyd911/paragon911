'use client'

import { BentoTile } from '@/components/bento/bento-tile'
import { SceneCanvas } from '@/components/bento/scene-canvas'
import { TerminalFeed } from '@/components/bento/terminal-feed'
import { Reveal } from '@/components/fx/reveal'
import { ScrambleText } from '@/components/fx/scramble-text'

export function Bento() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-black px-6 py-32 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <ScrambleText text="(01) What we do" className="font-mono text-[11px] tracking-[0.3em] text-white/50 uppercase" />
          <h2
            id="services-title"
            className="mt-6 text-4xl font-medium tracking-[-0.04em] text-balance text-white md:text-6xl"
          >
            Four things. Done <span className="text-white/40">obsessively well.</span>
          </h2>
        </div>

        <div className="grid auto-rows-[280px] grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4 md:row-span-2">
            <BentoTile
              index="01 / Product engineering"
              title="Product Engineering"
              body="Web platforms and applications shaped around your product, users, and technical needs."
              className="h-full"
            >
              {(playing) => <SceneCanvas scene="orbit" playing={playing} />}
            </BentoTile>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <BentoTile
              index="02 / AI and automation"
              title="AI & Automation"
              body="Practical AI integrations and automated workflows for the way your business operates."
              className="h-full"
            >
              {(playing) => <SceneCanvas scene="wave" playing={playing} />}
            </BentoTile>
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-2">
            <BentoTile
              index="03 / Systems"
              title="Infrastructure & Integrations"
              body="Connect services and build the technical foundations your product depends on."
              className="h-full"
            >
              {(playing) => <TerminalFeed playing={playing} />}
            </BentoTile>
          </Reveal>
          <Reveal className="md:col-span-6">
            <BentoTile
              index="04 / Custom products"
              title="Custom Products"
              body="From early architecture to launch, we partner with you to build bespoke software."
              className="h-full"
            >
              {(playing) => <SceneCanvas scene="tunnel" playing={playing} />}
            </BentoTile>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
