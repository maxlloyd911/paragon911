'use client'

import { Reveal } from '@/components/fx/reveal'
import { ScrambleText } from '@/components/fx/scramble-text'
import { PricingCard, type Tier } from '@/components/pricing/pricing-card'

const TIERS: Tier[] = [
  {
    id: 'starter',
    label: '01 / Foundation',
    title: 'Starter Platform',
    scope: 'Scoped to your project',
    subtext: 'A focused foundation for your next digital launch.',
    features: ['Launch-ready website or web app', 'Hosting & deployment setup', 'Basic automations', 'Initial support period'],
    featured: true,
  },
  {
    id: 'growth',
    label: '02 / Systems',
    title: 'Growth System',
    scope: 'Scoped to your goals',
    subtext: 'Connected tools and workflows designed around your operation.',
    features: ['Everything in Starter', 'AI integration', 'Workflow automations', 'Infrastructure & integrations', 'Ongoing support'],
  },
  {
    id: 'custom',
    label: '03 / Bespoke',
    title: 'Custom Product',
    scope: 'Scoped to your vision',
    subtext: 'A dedicated engineering partnership for ambitious product ideas.',
    features: [
      'Fully bespoke product/platform',
      'Custom AI features',
      'Scalable infrastructure',
      'Architecture & engineering partnership',
      'Priority support',
      'Dedicated team',
    ],
  },
]

export function Pricing() {
  return (
    <section id="engagements" aria-labelledby="engagements-title" className="relative overflow-hidden bg-black px-6 py-32 md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(110vw,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <ScrambleText text="(02) Engagements" className="font-mono text-[11px] tracking-[0.3em] text-white/50 uppercase" />
            <h2
              id="engagements-title"
              className="mt-6 text-4xl font-medium tracking-[-0.04em] text-balance text-white md:text-6xl"
            >
              Built around <span className="text-white/40">your project.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-pretty text-white/50">
            Every engagement is scoped and quoted individually.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.08} className={tier.featured ? 'lg:-my-6' : 'lg:my-0'}>
              <PricingCard tier={tier} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 border-t border-white/10 pt-8">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase">How we quote</p>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Discovery call', 'Scoped proposal', 'Fixed quote', 'Build and launch'].map((step, index) => (
              <li key={step} className="flex items-center gap-4 text-sm text-white/75">
                <span className="font-mono text-[10px] text-white/35">0{index + 1}</span>
                <span>{step}</span>
                {index < 3 && (
                  <span aria-hidden="true" className="ml-auto hidden text-white/30 lg:inline">
                    {'\u2192'}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
