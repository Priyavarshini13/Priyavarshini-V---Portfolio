import { useEffect, useRef } from 'react'
import { useMedia } from '../hooks'

/** A coffee-bean cursor that trails the pointer and swells over interactive things. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('has-cursor')
    let x = -100, y = -100, tx = x, ty = y, ang = 0
    let raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const el = e.target as HTMLElement | null
      ref.current?.classList.toggle('hot', !!el?.closest('a,button,input,[data-hot]'))
    }
    const loop = () => {
      const dx = tx - x
      x += dx * 0.24
      y += (ty - y) * 0.24
      ang += (dx * 1.2 - ang) * 0.15
      if (ref.current) ref.current.style.transform = `translate3d(${x}px,${y}px,0) rotate(${ang}deg)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [fine])
  if (!fine) return null
  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <i />
      <svg viewBox="0 0 40 52" width="22" height="28">
        <ellipse cx="20" cy="26" rx="16" ry="24" fill="#70452F" stroke="rgba(255,253,249,.9)" strokeWidth="2.5" />
        <path d="M21 3C8 17 33 34 19 49" fill="none" stroke="rgba(255,253,249,.8)" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    </div>
  )
}
