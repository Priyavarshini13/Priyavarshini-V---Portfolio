import * as THREE from 'three'

/** Cup-local constants (match the lathe profile in World.tsx). */
export const FILL = 0.92
export const RIM_Y = 1.245
export const RIM_R = 0.985
export const FLOOR_Y = 0.26
export const MAX_LOST = 0.045
export const RINGS = 10
export const SEG = 40

const INNER: [number, number][] = [[0.22, 0.5], [0.6, 0.74], [1.12, 0.9], [1.24, 0.98]] // [y, inner radius]
export function rin(y: number) {
  if (y <= INNER[0][0]) return INNER[0][1]
  for (let i = 1; i < INNER.length; i++) {
    if (y <= INNER[i][0]) {
      const [y0, r0] = INNER[i - 1]
      const [y1, r1] = INNER[i]
      return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0)
    }
  }
  return INNER[INNER.length - 1][1]
}

const COS = Float32Array.from({ length: SEG }, (_, s) => Math.cos((s / SEG) * Math.PI * 2))
const SIN = Float32Array.from({ length: SEG }, (_, s) => Math.sin((s / SEG) * Math.PI * 2))

/** Polar grid whose UVs follow the unit disc, so latte art stays attached to the liquid. */
export function makeLiquidGeometry() {
  const n = 1 + RINGS * SEG
  const uv = new Float32Array(n * 2)
  uv[0] = 0.5
  uv[1] = 0.5
  for (let r = 1; r <= RINGS; r++)
    for (let s = 0; s < SEG; s++) {
      const i = 1 + (r - 1) * SEG + s
      uv[i * 2] = 0.5 + 0.5 * (r / RINGS) * COS[s]
      uv[i * 2 + 1] = 0.5 + 0.5 * (r / RINGS) * SIN[s]
    }
  const idx: number[] = []
  for (let s = 0; s < SEG; s++) idx.push(0, 1 + ((s + 1) % SEG), 1 + s)
  for (let r = 1; r < RINGS; r++)
    for (let s = 0; s < SEG; s++) {
      const s1 = (s + 1) % SEG
      const I0 = 1 + (r - 1) * SEG + s, I1 = 1 + (r - 1) * SEG + s1, O0 = 1 + r * SEG + s, O1 = 1 + r * SEG + s1
      idx.push(I0, I1, O0, I1, O1, O0)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage))
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage))
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

/**
 * Surface = plane through (0, y0, 0) with slope (mx, mz), clipped to the cup's inner wall
 * and held at the rim (so liquid can never leave the cup through the surface mesh).
 */
export function updateLiquid(geo: THREE.BufferGeometry, y0: number, mx: number, mz: number, t: number, amp: number) {
  const p = geo.attributes.position.array as Float32Array
  p[0] = 0
  p[1] = y0
  p[2] = 0
  for (let r = 1; r <= RINGS; r++) {
    const rho = r / RINGS
    for (let s = 0; s < SEG; s++) {
      const a = COS[s], b = SIN[s]
      let y = y0
      let rr = rin(y) * 0.975 * rho
      for (let k = 0; k < 2; k++) {
        y = y0 + mx * rr * a + mz * rr * b
        y = y < FLOOR_Y ? FLOOR_Y : y > RIM_Y - 0.004 ? RIM_Y - 0.004 : y
        rr = rin(y) * 0.975 * rho
      }
      y += 0.014 * rho ** 8 + amp * rho * Math.sin(rho * 11 - t * 6 + s * 0.45)
      if (y > RIM_Y - 0.002) y = RIM_Y - 0.002
      const i = (1 + (r - 1) * SEG + s) * 3
      p[i] = rr * a
      p[i + 1] = y
      p[i + 2] = rr * b
    }
  }
  geo.attributes.position.needsUpdate = true
  geo.computeVertexNormals()
}

/** Underdamped slosh of the surface slope + a small per-episode drop budget. */
export class LiquidSim {
  mx = 0; mz = 0; mvx = 0; mvz = 0
  lost = 0; used = 0; cool = 0
  y0() { return FILL - this.lost }
  /** (gx,gy,gz) = effective gravity in cup-local coordinates; tilt = angle of the cup axis from vertical (rad). */
  step(dt: number, gx: number, gy: number, gz: number, tilt: number, emit: (phi: number) => void) {
    const gyc = Math.min(gy, -0.25)
    let tx = gx / -gyc
    let tz = gz / -gyc
    const tm = Math.hypot(tx, tz)
    if (tm > 1.9) { tx *= 1.9 / tm; tz *= 1.9 / tm }
    const W = 12, Z = 0.3
    this.mvx += (-W * W * (this.mx - tx) - 2 * Z * W * this.mvx) * dt
    this.mvz += (-W * W * (this.mz - tz) - 2 * Z * W * this.mvz) * dt
    this.mx += this.mvx * dt
    this.mz += this.mvz * dt
    const ex = this.y0() + Math.hypot(this.mx, this.mz) * RIM_R - RIM_Y // >0: liquid wants to climb over the rim
    this.cool -= dt
    if (ex > 0.012) {
      const allowed = Math.min(7, 1 + Math.floor(ex * 14)) // proportional to how far past the rim
      if (this.cool <= 0 && this.used < allowed && this.lost < MAX_LOST) {
        emit(Math.atan2(this.mz, this.mx))
        this.used++
        this.lost = Math.min(MAX_LOST, this.lost + 0.004 + Math.random() * 0.002)
        this.cool = 0.45 + Math.random() * 0.7
      }
    } else {
      if (ex < -0.03 && tilt < 0.14) this.used = 0 // upright again: a new tilt may spill again
      if (this.lost > 0 && ex < -0.02) this.lost = Math.max(0, this.lost - dt * 0.004)
    }
    return ex
  }
}

/**
 * InstancedMesh initialises every instance to the identity matrix (a full-size unit shape at the origin).
 * Park all instances out of sight and hide the mesh until something real is placed in it.
 */
export function hideInstances(m: THREE.InstancedMesh) {
  const d = new THREE.Object3D()
  d.position.set(0, -50, 0)
  d.scale.setScalar(0.0001)
  d.updateMatrix()
  for (let i = 0; i < m.count; i++) m.setMatrixAt(i, d.matrix)
  m.instanceMatrix.needsUpdate = true
  m.visible = false
}
