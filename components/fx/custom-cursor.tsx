'use client'

import { AnimatePresence, motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, [data-cursor]'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const visibleRef = useRef(false)
  const enabledRef = useRef(false)
  const hoverStateRef = useRef({ hovering: false, label: null as string | null })
  const pressedRef = useRef(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')
    return () => document.documentElement.classList.remove('has-custom-cursor')
  }, [enabled])

  useEffect(() => {
    let frame = 0
    let pointerX = -100
    let pointerY = -100
    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX
      pointerY = e.clientY
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        if (!enabledRef.current) {
          enabledRef.current = true
          setEnabled(true)
        }
        x.set(pointerX)
        y.set(pointerY)
        if (!visibleRef.current) {
          visibleRef.current = true
          setVisible(true)
        }
      })
    }
    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest(INTERACTIVE)
      const nextHovering = Boolean(target)
      const nextLabel = target?.getAttribute('data-cursor-label') ?? null
      const previous = hoverStateRef.current
      if (nextHovering === previous.hovering && nextLabel === previous.label) return
      hoverStateRef.current = { hovering: nextHovering, label: nextLabel }
      if (nextHovering !== previous.hovering) setHovering(nextHovering)
      if (nextLabel !== previous.label) setLabel(nextLabel)
    }
    const onLeave = () => {
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
      visibleRef.current = false
      setVisible(false)
    }
    const onDown = () => {
      if (pressedRef.current) return
      pressedRef.current = true
      setPressed(true)
    }
    const onUp = () => {
      if (!pressedRef.current) return
      pressedRef.current = false
      setPressed(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      enabledRef.current = false
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [x, y])

  if (!enabled) return null

  const ringSize = label ? 96 : hovering ? 64 : 34

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full border border-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-mono text-[10px] tracking-[0.2em] text-black uppercase"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-1.5 rounded-full bg-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !hovering ? 1 : 0 }}
      />
    </div>
  )
}
