import { useEffect, useRef } from 'react'
import { input } from '../input'

/**
 * Invisible drag handle that follows the 3D cup on the homepage.
 * Dragging feeds input.drag, which the 3D scene turns into a real tilt + slide of the cup.
 */
export default function CupGrab() {
  const ref = useRef<HTMLDivElement>(null)
  const start = useRef({ x: 0, y: 0 })
  useEffect(() => {
    let raf = 0
    const loop = () => {
      const el = ref.current
      if (el) {
        const c = input.cup
        const on = input.i === 0 && input.u < 0.3 && c.r > 0
        el.style.display = on ? 'block' : 'none'
        if (on) {
          el.style.transform = `translate3d(${c.x - c.r}px,${c.y - c.r}px,0)`
          el.style.width = el.style.height = `${c.r * 2}px`
        } else if (input.drag.active) input.drag.active = false
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const end = () => {
    input.drag.active = false
    ref.current?.classList.remove('grabbing')
  }
  return (
    <div
      ref={ref}
      className="cup-grab"
      data-hot
      aria-hidden="true"
      onPointerDown={(e) => {
        e.stopPropagation() // dragging the cup shouldn't also spill beans
        e.currentTarget.setPointerCapture(e.pointerId)
        start.current = { x: e.clientX, y: e.clientY }
        input.drag.active = true
        input.drag.dx = 0
        input.drag.dy = 0
        e.currentTarget.classList.add('grabbing')
      }}
      onPointerMove={(e) => {
        if (!input.drag.active) return
        input.drag.dx = e.clientX - start.current.x
        input.drag.dy = e.clientY - start.current.y
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
    />
  )
}
