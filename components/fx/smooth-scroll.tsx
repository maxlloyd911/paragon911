'use client'

import { useEffect, useState } from 'react'
import { ReactLenis } from 'lenis/react'
import type { ReactNode } from 'react'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [useLenis, setUseLenis] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setUseLenis(desktop.matches && !reducedMotion.matches)

    update()
    desktop.addEventListener('change', update)
    reducedMotion.addEventListener('change', update)

    return () => {
      desktop.removeEventListener('change', update)
      reducedMotion.removeEventListener('change', update)
    }
  }, [])

  if (!useLenis) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.075, smoothWheel: true, syncTouch: false, anchors: { offset: 0 } }}>
      {children}
    </ReactLenis>
  )
}
