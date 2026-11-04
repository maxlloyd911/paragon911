'use client'

import { useEffect, useRef } from 'react'
import { SCENES, type SceneDraw, type SceneName } from '@/lib/scenes'
import { cn } from '@/lib/utils'

type Size = { w: number; h: number }

export function SceneCanvas({ scene, playing, className }: { scene: SceneName; playing: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawRef = useRef<SceneDraw | null>(null)
  const sizeRef = useRef<Size>({ w: 0, h: 0 })
  const timeRef = useRef(1.5)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    drawRef.current = SCENES[scene]()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      sizeRef.current = { w: rect.width, h: rect.height }
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawRef.current?.(ctx, rect.width, rect.height, timeRef.current, true)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [scene])

  useEffect(() => {
    if (!playing) return
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      timeRef.current += Math.min(now - last, 50) / 1000
      last = now
      const { w, h } = sizeRef.current
      drawRef.current?.(ctx, w, h, timeRef.current, false)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('h-full w-full', className)} />
}
