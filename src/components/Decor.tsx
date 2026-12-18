import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks'

type Tone = 'mocha' | 'caramel' | 'espresso'

/** Shared gradients so every bean SVG renders consistently. Mount once. */
export function BeanDefs() {
  const tones = [['mocha', '#8A5A3C', '#4B2C1B'], ['caramel', '#C99A6B', '#8A5A3C'], ['espresso', '#5A3A2B', '#241710']] as const
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {tones.map(([n, a, b]) => (
          <radialGradient key={n} id={`bean-${n}`} cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </radialGradient>
        ))}
      </defs>
    </svg>
  )
}

export function Bean({ size = 28, rotate = 0, tone = 'mocha' }: { size?: number; rotate?: number; tone?: Tone }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 40 52" style={{ transform: `rotate(${rotate}deg)`, display: 'block' }} aria-hidden="true">
      <ellipse cx="20" cy="26" rx="16" ry="24" fill={`url(#bean-${tone})`} />
      <path d="M21 3C8 17 33 34 19 49" fill="none" stroke="rgba(20,10,5,.55)" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="13" cy="15" rx="3.5" ry="7" fill="rgba(255,235,210,.18)" transform="rotate(-18 13 15)" />
    </svg>
  )
}

export function Steam({ size = 90 }: { size?: number }) {
  return (
    <div className="steam" style={{ width: size, height: size * 2.6 }} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 60 200" style={{ animationDelay: `${i * -2.3}s`, left: `${i * 28 - 8}%` }}>
          <path d="M30 200C8 165 52 135 30 98S10 30 30 0" />
        </svg>
      ))}
    </div>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function CupMark() {
  return (
    <svg className="cupmark" viewBox="0 0 320 260" aria-hidden="true">
      <g className="cm-steam" fill="none" strokeLinecap="round">
        <path d="M120 80C100 60 140 45 120 20" />
        <path d="M160 84C140 62 182 46 160 14" />
        <path d="M200 80C182 60 220 46 202 22" />
      </g>
      <ellipse cx="160" cy="232" rx="130" ry="18" fill="#70452F" />
      <ellipse cx="160" cy="226" rx="112" ry="12" fill="#A87952" />
      <path d="M78 110h164c0 62-30 106-82 106S78 172 78 110Z" fill="#FFFDF9" />
      <ellipse cx="160" cy="110" rx="82" ry="14" fill="#34251E" />
      <ellipse cx="160" cy="110" rx="70" ry="9" fill="#A87952" />
      <path d="M242 128c38-4 38 52-6 56" fill="none" stroke="#FFFDF9" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="50" cy="232" rx="11" ry="7" fill="#4B2C1B" transform="rotate(-20 50 232)" />
      <ellipse cx="274" cy="236" rx="10" ry="6.5" fill="#6B4430" transform="rotate(24 274 236)" />
    </svg>
  )
}
