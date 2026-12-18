import { useSyncExternalStore } from 'react'

/** Shared mutable state read every frame by the 3D world, cursor and director. */
export const input = {
  x: 0, y: 0, scrollY: 0, vel: 0, i: 0, u: 0, dark: 0,
  /** Screen-space centre/radius (px) of the hero cup, published by the 3D scene for the drag hit-area. */
  cup: { x: 0, y: 0, r: 0 },
  drag: { active: false, dx: 0, dy: 0 },
}

export const drinks = ['Cappuccino', 'Latte', 'Espresso', 'Mocha'] as const
export type Drink = (typeof drinks)[number]

let current: Drink = 'Cappuccino'
const subs = new Set<() => void>()
export const setDrink = (d: Drink) => {
  current = d
  subs.forEach((f) => f())
}
export const useDrink = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => {
        subs.delete(f)
      }
    },
    () => current,
    () => current,
  )
