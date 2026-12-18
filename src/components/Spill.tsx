import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks'

interface P { x: number; y: number; vx: number; vy: number; r: number; a: number; va: number; bean: boolean; life: number; c: string }
const COLORS = ['#4A2C1D', '#6B4430', '#8A5A3C', '#B07A4A', '#3A2218', '#C99A6B']

/** Click anywhere: coffee beans and powder spill over everything (2D overlay). */
export default function Spill() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    let w = 0
    let h = 0
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = `${w}px`
      cv.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    size()
    let ps: P[] = []
    let raf = 0
    let running = false
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      ps = ps.filter((p) => p.life > 0 && p.y < h + 30)
      for (const p of ps) {
        p.vy += 0.28
        p.vx *= 0.992
        p.x += p.vx
        p.y += p.vy
        p.a += p.va
        p.life -= 0.011
        ctx.globalAlpha = Math.min(1, p.life * 1.8)
        ctx.fillStyle = p.c
        if (p.bean) {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.a)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.64, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = 'rgba(20,10,5,.65)'
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(-p.r * 0.8, 0)
          ctx.quadraticCurveTo(0, p.r * 0.3, p.r * 0.8, 0)
          ctx.stroke()
          ctx.restore()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      if (ps.length) raf = requestAnimationFrame(tick)
      else {
        running = false
        ctx.clearRect(0, 0, w, h)
      }
    }
    const down = (e: PointerEvent) => {
      for (let i = 0; i < 26; i++) {
        const bean = i % 5 < 2
        const a = Math.random() * Math.PI * 2
        const s = 2 + Math.random() * 7
        ps.push({
          x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4,
          r: bean ? 6 + Math.random() * 5 : 1.4 + Math.random() * 2.4,
          a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, bean,
          life: 1.1 + Math.random() * 0.8, c: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }
    window.addEventListener('pointerdown', down)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('resize', size)
    }
  }, [reduced])
  return <canvas ref={ref} className="spill" aria-hidden="true" />
}
