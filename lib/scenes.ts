export type SceneName = 'orbit' | 'wave' | 'tunnel' | 'neural'
export type SceneDraw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, fresh: boolean) => void

const BG = '#070707'

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function orbit(): SceneDraw {
  const rnd = mulberry32(11)
  const particles = Array.from({ length: 900 }, () => ({
    phase: rnd() * Math.PI * 2,
    spread: (rnd() - 0.5) * 2,
    speed: 0.18 + rnd() * 0.22,
    alpha: 0.25 + rnd() * 0.75,
    size: rnd() > 0.92 ? 2 : 1.1,
  }))

  return (ctx, w, h, t, fresh) => {
    ctx.fillStyle = fresh ? BG : 'rgba(7,7,7,0.2)'
    ctx.fillRect(0, 0, w, h)
    const a = Math.min(w * 0.42, h * 0.95)
    const cx = w / 2
    const cy = h / 2
    ctx.fillStyle = '#fff'
    for (const p of particles) {
      const th = p.phase + t * p.speed
      const s = Math.sin(th)
      const c = Math.cos(th)
      const den = 1 + s * s
      const wobble = p.spread * (14 + 10 * Math.sin(t * 0.8 + p.phase * 4))
      const x = cx + (a * c) / den + wobble * 0.4
      const y = cy + (a * s * c) / den + wobble
      ctx.globalAlpha = p.alpha
      ctx.fillRect(x, y, p.size, p.size)
    }
    ctx.globalAlpha = 1
  }
}

function wave(): SceneDraw {
  return (ctx, w, h, t) => {
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, w, h)
    const lines = 26
    const top = h * 0.22
    const bottom = h * 0.92
    const step = (bottom - top) / lines
    const left = w * 0.1
    const right = w * 0.9
    ctx.lineWidth = 1
    for (let i = 0; i < lines; i++) {
      const y0 = top + i * step
      ctx.beginPath()
      ctx.moveTo(left, y0)
      for (let x = left; x <= right; x += 3) {
        const nx = (x - left) / (right - left)
        const env = Math.exp(-((nx - 0.5) ** 2) / 0.018)
        const n =
          Math.sin(nx * 19 + t * 2.1 + i * 1.3) * 0.5 +
          Math.sin(nx * 43 - t * 3.3 + i * 0.7) * 0.3 +
          Math.sin(nx * 7 + t * 1.1 + i * 2.1) * 0.2
        ctx.lineTo(x, y0 - env * Math.abs(n) * step * 3.4)
      }
      ctx.lineTo(right, y0)
      ctx.closePath()
      ctx.fillStyle = BG
      ctx.fill()
      ctx.strokeStyle = `rgba(255,255,255,${0.35 + (i / lines) * 0.6})`
      ctx.stroke()
    }
  }
}

function tunnel(): SceneDraw {
  return (ctx, w, h, t) => {
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, w, h)
    const cx = w / 2
    const cy = h / 2
    const count = 18
    const frac = (t * 0.35) % 1
    ctx.lineWidth = 1
    for (let i = 0; i < count; i++) {
      const p = (i + frac) / count
      const depth = p * p
      const rw = w * 0.04 + depth * w * 0.75
      const rh = h * 0.04 + depth * h * 0.75
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, depth * 1.4)})`
      ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh)
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2 + t * 0.05
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(ang) * w, cy + Math.sin(ang) * w)
      ctx.stroke()
    }
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.18)
    glow.addColorStop(0, 'rgba(255,255,255,0.9)')
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)
  }
}

function neural(): SceneDraw {
  const rnd = mulberry32(42)
  const nodes = Array.from({ length: 54 }, () => ({
    x: rnd(),
    y: rnd(),
    ox: rnd() * Math.PI * 2,
    oy: rnd() * Math.PI * 2,
    r: 1 + rnd() * 1.8,
  }))

  return (ctx, w, h, t) => {
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, w, h)
    const pts = nodes.map((n) => ({
      x: n.x * w + Math.sin(t * 0.6 + n.ox) * 18,
      y: n.y * h + Math.cos(t * 0.5 + n.oy) * 18,
      r: n.r,
      pulse: (Math.sin(t * 2 + n.ox * 3) + 1) / 2,
    }))
    const maxDist = Math.min(w, h) * 0.32
    ctx.lineWidth = 0.8
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x
        const dy = pts[i].y - pts[j].y
        const d = Math.hypot(dx, dy)
        if (d < maxDist) {
          ctx.strokeStyle = `rgba(255,255,255,${(1 - d / maxDist) * 0.35})`
          ctx.beginPath()
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[j].x, pts[j].y)
          ctx.stroke()
        }
      }
    }
    for (const p of pts) {
      ctx.fillStyle = `rgba(255,255,255,${0.4 + p.pulse * 0.6})`
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r + p.pulse * 1.2, 0, Math.PI * 2)
      ctx.fill()
    }
  }
}

export const SCENES: Record<SceneName, () => SceneDraw> = { orbit, wave, tunnel, neural }
