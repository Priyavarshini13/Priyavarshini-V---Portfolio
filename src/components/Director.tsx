import { useEffect } from 'react'
import { input } from '../input'

type RGB = [number, number, number]
interface Tone { bg: RGB; ink: RGB; muted: RGB; card: RGB; line: RGB; lineA: number; dark: number }

const light: Tone = { bg: [245, 240, 232], ink: [52, 37, 30], muted: [112, 69, 47], card: [255, 253, 249], line: [52, 37, 30], lineA: 0.14, dark: 0 }
const latte: Tone = { ...light, bg: [233, 223, 209] }
const dark: Tone = { bg: [38, 26, 20], ink: [245, 240, 232], muted: [222, 200, 172], card: [62, 44, 34], line: [245, 240, 232], lineA: 0.18, dark: 1 }
const tones = { light, latte, dark }
const order = ['light', 'latte', 'dark', 'light', 'latte', 'light', 'latte', 'light', 'dark', 'dark'] as const

const mix = (a: RGB, b: RGB, t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')
const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Drives scroll state, section-aware theme blending and pointer input. Renders nothing. */
export default function Director({ ids }: { ids: readonly string[] }) {
  useEffect(() => {
    const root = document.documentElement
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    let tops: number[] = []
    let end = 0
    const measure = () => {
      tops = els.map((e) => e.getBoundingClientRect().top + window.scrollY)
      end = document.documentElement.scrollHeight
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure)

    const onMove = (e: PointerEvent) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1
      input.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let lastY = window.scrollY
    let last = ''
    let lastProg = -1
    const loop = () => {
      const y = window.scrollY
      const vh = window.innerHeight
      input.vel += (y - lastY - input.vel) * 0.2
      lastY = y
      input.scrollY = y
      const c = y + vh * 0.5
      let i = 0
      while (i < tops.length - 1 && tops[i + 1] <= c) i++
      const lastIdx = tops.length - 1
      const d = (i >= lastIdx ? end : tops[i + 1]) - c
      input.i = i
      input.u = i >= lastIdx ? 0 : clamp01(1 - d / (vh * 0.5))
      const t = i >= lastIdx ? 0 : ease(clamp01(1 - d / (vh * 0.22)))
      const A = tones[order[i] ?? 'dark']
      const B = tones[order[Math.min(i + 1, order.length - 1)]]
      input.dark = A.dark + (B.dark - A.dark) * t
      const key = `${i}|${t.toFixed(3)}`
      if (key !== last) {
        last = key
        root.style.setProperty('--bg', `rgb(${mix(A.bg, B.bg, t)})`)
        root.style.setProperty('--ink', `rgb(${mix(A.ink, B.ink, t)})`)
        root.style.setProperty('--muted', `rgb(${mix(A.muted, B.muted, t)})`)
        root.style.setProperty('--card', `rgb(${mix(A.card, B.card, t)})`)
        root.style.setProperty('--line', `rgba(${mix(A.line, B.line, t)},${(A.lineA + (B.lineA - A.lineA) * t).toFixed(3)})`)
      }
      const prog = y / Math.max(1, end - vh)
      if (Math.abs(prog - lastProg) > 0.0015) {
        lastProg = prog
        root.style.setProperty('--prog', prog.toFixed(4))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
      window.removeEventListener('pointermove', onMove)
    }
  }, [ids])
  return null
}
