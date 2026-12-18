import { useEffect, useState, type RefObject } from 'react'

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const fn = () => setMatch(mq.matches)
    fn()
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [query])
  return match
}

export const useIsMobile = () => useMedia('(max-width: 720px)')
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

export function useOnScreen(ref: RefObject<Element>) {
  const [on, setOn] = useState(true)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '120px' })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return on
}
