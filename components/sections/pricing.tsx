'use client'

import { Reveal } from '@/components/fx/reveal'
import { ScrambleText } from '@/components/fx/scramble-text'
import { PricingCard, type Tier } from '@/components/pricing/pricing-card'

const BASE_INCLUDED =
  'Mobile-friendly website, domain and hosting guidance, contact and quote forms, Google Business Profile basics, launch check, and handover'

const TIERS: Tier[] = [
  {
    id: 'exponential',
    label: 'Plan 01',
    title: 'Exponential Growth Plan',
    subtext: 'A 24-month partnership that compounds every month, with a website redesign included in Month 12.',
    features: [
      'Complimentary website redesign in Month 12',
      'Ongoing monthly SEO upkeep, fixes, and improvements',
      'Monthly search ranking tracking',
      'Continued SEO optimisation with monthly content and technical refinements',
      'Scheduled social captions and updates synced from your site',
      'Hosting, maintenance, and priority support for the full term',
      'Hands-on management by a real person',
      BASE_INCLUDED,
    ],
    featured: true,
  },
  {
    id: 'velocity',
    label: 'Plan 02',
    title: 'Velocity Growth Plan',
    subtext: 'A 12-month momentum plan with a one-time SEO setup and optional add-ons.',
    features: [
      'One-time core SEO setup: keywords, on-page optimisation, Google Business Profile setup, and technical SEO',
      'Website, hosting, and maintenance for the 12-month term',
      'Monthly check-ins with straightforward progress updates',
      'Optional add-ons, priced separately: social media management and continued monthly SEO',
      BASE_INCLUDED,
    ],
  },
  {
    id: 'masterpiece',
    label: 'Plan 03',
    title: 'Masterpiece Blueprint Plan',
    subtext: 'A once-off build that you own outright, with no monthly retainer.',
    features: [
      'Complete asset ownership on final payment',
      'Complete website build, including design, copy structure, and launch handover',
      'One-time SEO setup: keywords, on-page optimisation, Google Business Profile setup, and technical SEO',
      'Launch training so you can make basic site updates yourself',
      'Optional, not included: continuous SEO and social media management',
      BASE_INCLUDED,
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
