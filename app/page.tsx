import { Hero } from '@/components/hero/hero'
import { SiteNav } from '@/components/site-nav'
import { Bento } from '@/components/sections/bento'
import { CustomRequest } from '@/components/sections/custom-request'
import { Marquee } from '@/components/sections/marquee'
import { Pricing } from '@/components/sections/pricing'
import { SiteFooter } from '@/components/sections/site-footer'

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <Hero />
        <Marquee />
        <Bento />
        <Pricing />
        <CustomRequest />
      </main>
      <SiteFooter />
    </>
  )
}
