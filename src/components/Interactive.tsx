import { useRef, type ReactNode } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { input } from '../input'
import { useReducedMotion } from '../hooks'
import { Bean } from './Decor'

/** 3D tilt + moving glare that follows the pointer. */
export function Tilt({ children, className = '', max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 })
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div ref={ref} className={`tilt ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <span className="glare" aria-hidden="true" />
    </motion.div>
  )
}

/** Letters that spring away from the cursor. */
export function Kinetic({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`kinetic ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="kl"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.04 * i, type: 'spring', stiffness: 140, damping: 16 }}
          whileHover={{ y: -16, rotate: i % 2 ? 7 : -7, scale: 1.1, color: '#A87952' }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  )
}

/** Tape that speeds up when you scroll fast. */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useRef(0)
  const reduced = useReducedMotion()
  useAnimationFrame((_, d) => {
    const el = ref.current
    if (!el || reduced) return
    x.current -= (0.05 + Math.min(Math.abs(input.vel), 80) * 0.02) * d
    const w = el.scrollWidth / 2
    if (x.current < -w) x.current += w
    el.style.transform = `translate3d(${x.current}px,0,0)`
  })
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className={`tape ${className}`} aria-hidden="true">
      <div ref={ref} className="tape-in">
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <Bean size={14} rotate={i * 37} tone={i % 2 ? 'caramel' : 'mocha'} />
          </span>
        ))}
      </div>
    </div>
  )
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.16, 1])
  return <motion.span style={{ opacity: o }}>{w} </motion.span>
}

/** Words light up one by one as you scroll through them. */
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="big">
      {words.map((w, i) => (
        <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
      ))}
    </p>
  )
}

/** Vertical scroll meter with a bean riding down it. */
export function Meter() {
  return (
    <div className="meter" aria-hidden="true">
      <span>Light</span>
      <i>
        <b />
      </i>
      <span>Dark</span>
    </div>
  )
}
