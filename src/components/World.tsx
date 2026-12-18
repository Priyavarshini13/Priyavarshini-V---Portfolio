import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { input, useDrink, type Drink } from '../input'
import { LiquidSim, RIM_R, RIM_Y, hideInstances, makeLiquidGeometry, updateLiquid } from '../liquid'
import { useIsMobile, useReducedMotion } from '../hooks'

const lathe = (pts: [number, number][]) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 72)
const cupGeo = lathe([[0, 0.1], [0.5, 0.1], [0.6, 0.14], [0.82, 0.55], [0.98, 1.1], [1.04, 1.22], [0.98, 1.24], [0.9, 1.12], [0.74, 0.6], [0.5, 0.22], [0, 0.2]])
const saucerGeo = lathe([[0, 0], [0.9, 0], [1.5, 0.08], [2.0, 0.24], [2.1, 0.3], [2.02, 0.31], [1.6, 0.17], [0.95, 0.11], [0, 0.1]])

function beanGeometry() {
  const g = new THREE.SphereGeometry(0.17, 20, 14)
  g.scale(1, 0.64, 0.72)
  const p = g.attributes.position
  const c = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const groove = Math.exp(-(p.getZ(i) ** 2) / (2 * 0.02 * 0.02)) * THREE.MathUtils.smoothstep(p.getY(i), 0, 0.03)
    const v = 1 - 0.78 * groove
    c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = v
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3))
  return g
}

const INFO: Record<Drink, { pal: [string, string, string]; body: string }> = {
  Cappuccino: { pal: ['#F6E9D4', '#D4AE84', '#7A4B2D'], body: '#8A5A3A' },
  Latte: { pal: ['#EAD0AC', '#C49A6C', '#6F4428'], body: '#B58760' },
  Espresso: { pal: ['#C9965F', '#7A4A2A', '#2E170E'], body: '#33190D' },
  Mocha: { pal: ['#9B6A48', '#5A3322', '#2A140B'], body: '#4A2A1C' },
}

/** Surface texture for each drink: foam/crema colour, speckle and latte art. */
function drinkTexture(kind: Drink) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 512
  const g = cv.getContext('2d')!
  const pal = INFO[kind].pal
  const gr = g.createRadialGradient(256, 256, 10, 256, 256, 256)
  gr.addColorStop(0, pal[0])
  gr.addColorStop(0.6, pal[1])
  gr.addColorStop(0.92, pal[2])
  gr.addColorStop(1, pal[2])
  g.fillStyle = gr
  g.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 220; i++) {
    g.fillStyle = `rgba(255,248,235,${0.03 + Math.random() * 0.06})`
    g.beginPath()
    g.arc(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 3.5, 0, Math.PI * 2)
    g.fill()
  }
  const cream = 'rgba(255,247,235,.94)'
  const heart = (sc: number, color: string) => {
    g.save()
    g.translate(256, 270)
    g.scale(sc, sc)
    g.translate(-256, -270)
    g.fillStyle = color
    g.beginPath()
    g.moveTo(256, 370)
    g.bezierCurveTo(120, 280, 150, 150, 256, 215)
    g.bezierCurveTo(362, 150, 392, 280, 256, 370)
    g.fill()
    g.restore()
  }
  if (kind === 'Cappuccino') {
    heart(1, cream)
    heart(0.72, pal[1])
    heart(0.46, cream)
  } else if (kind === 'Latte') {
    for (let i = 0; i < 6; i++) {
      g.fillStyle = i % 2 ? pal[1] : cream
      g.beginPath()
      g.ellipse(256, 140 + i * 48, 140 - i * 15, 26, 0, 0, Math.PI * 2)
      g.fill()
    }
    g.strokeStyle = pal[2]
    g.lineWidth = 6
    g.beginPath()
    g.moveTo(256, 100)
    g.lineTo(256, 420)
    g.stroke()
  } else if (kind === 'Mocha') {
    g.strokeStyle = 'rgba(245,225,195,.85)'
    g.lineWidth = 12
    g.lineCap = 'round'
    g.beginPath()
    for (let t = 0; t < 42; t++) {
      const r = t * 5.4
      const x = 256 + Math.cos(t * 0.5) * r
      const y = 256 + Math.sin(t * 0.5) * r
      if (t) g.lineTo(x, y)
      else g.moveTo(x, y)
    }
    g.stroke()
  } else {
    g.lineWidth = 14
    for (let i = 0; i < 7; i++) {
      g.strokeStyle = `rgba(245,225,195,${0.26 - i * 0.027})`
      g.beginPath()
      g.arc(256 + Math.sin(i) * 14, 256 + Math.cos(i * 1.7) * 14, 30 + i * 30, i * 0.8, i * 0.8 + 3.8)
      g.stroke()
    }
  }
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function softTexture() {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const g = cv.getContext('2d')!
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  gr.addColorStop(0, 'rgba(255,255,255,1)')
  gr.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gr
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(cv)
}

/** Beans that drift with the page, and scatter away from your cursor. */
function BeanField({ count, reduced }: { count: number; reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(beanGeometry, [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(
    () => Array.from({ length: count }, () => ({
      // ~2/3 of the beans live on the right (clear of the text column), the rest in the far-left margin
      hx: Math.random() < 0.68 ? 0.35 + Math.random() * 0.75 : -(0.8 + Math.random() * 0.3),
      hy: Math.random(), z: -4 + Math.random() * 6.5,
      rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
      sx: (Math.random() - 0.5) * 0.6, sy: (Math.random() - 0.5) * 0.6, ex: 0,
      s: 0.5 + Math.random() * 0.8, ox: 0, oy: 0, vx: 0, vy: 0,
    })),
    [count],
  )
  useEffect(() => {
    const m = mesh.current
    if (!m) return
    const cols = ['#4A2C1D', '#6B4430', '#8A5A3C', '#B07A4A', '#3A2218', '#C99A6B']
    const c = new THREE.Color()
    data.forEach((_, i) => m.setColorAt(i, c.set(cols[i % cols.length])))
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [data])
  useFrame(({ clock, viewport }, dt) => {
    const m = mesh.current
    if (!m) return
    const W = viewport.width
    const H = viewport.height
    const px = input.x * (W / 2)
    const py = input.y * (H / 2)
    const off = input.scrollY * (H / window.innerHeight)
    const R = H * 1.5
    const portrait = W < H
    const k = Math.min(dt * 60, 3)
    const t = clock.elapsedTime
    data.forEach((b, i) => {
      const par = (b.z + 9) / 9
      const y = ((((b.hy * R - off * par) % R) + R) % R) - R / 2
      const hx = portrait ? Math.sign(b.hx) * (0.75 + 0.35 * ((Math.abs(b.hx) * 7) % 1)) : b.hx
      const x = hx * (W / 2) + (reduced ? 0 : Math.sin(t * 0.3 + i) * 0.12)
      if (!reduced) {
        const dx = x + b.ox - px
        const dy = y + b.oy - py
        const d = Math.hypot(dx, dy)
        if (d < 1.5) {
          const f = 1 - d / 1.5
          b.vx += (dx / (d + 0.001)) * f * 0.35 * k
          b.vy += (dy / (d + 0.001)) * f * 0.35 * k
          b.ex += f * 2.5
        }
        b.vx += -b.ox * 0.04 * k
        b.vy += -b.oy * 0.04 * k
        b.vx *= 0.9
        b.vy *= 0.9
        b.ox += b.vx * k
        b.oy += b.vy * k
        b.ex *= 0.95
        b.rx += (b.sx + b.ex) * dt
        b.ry += (b.sy + b.ex * 0.6) * dt
      }
      dummy.position.set(x + b.ox, y + b.oy, b.z)
      dummy.rotation.set(b.rx, b.ry, b.rz)
      dummy.scale.setScalar(b.s)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[geo, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial vertexColors roughness={0.4} metalness={0.05} />
    </instancedMesh>
  )
}

/** Big soft plumes of hot steam rising through the whole page. */
function Smoke() {
  const g = useRef<THREE.Group>(null)
  const tex = useMemo(softTexture, [])
  const seeds = useMemo(() => Array.from({ length: 10 }, (_, i) => ({ o: i / 10, x: Math.random() * 2 - 1, s: 3 + Math.random() * 3, sp: 0.014 + Math.random() * 0.02 })), [])
  const cL = useMemo(() => new THREE.Color('#B98D63'), [])
  const cD = useMemo(() => new THREE.Color('#F2E2CC'), [])
  const col = useMemo(() => new THREE.Color(), [])
  useFrame(({ clock, viewport }) => {
    const t = clock.elapsedTime
    col.lerpColors(cL, cD, input.dark)
    g.current?.children.forEach((c, i) => {
      const sd = seeds[i]
      const p = (t * (sd.sp + Math.min(Math.abs(input.vel), 60) * 0.0004) + sd.o) % 1
      c.position.set(sd.x * viewport.width * 0.5 + Math.sin(p * 5 + i) * 0.6, -viewport.height * 0.65 + p * viewport.height * 1.4, -3)
      const sc = sd.s * (0.7 + p * 0.9)
      c.scale.set(sc, sc, 1)
      const m = (c as THREE.Sprite).material as THREE.SpriteMaterial
      m.opacity = Math.sin(p * Math.PI) * (0.1 + input.dark * 0.05)
      m.color.copy(col)
    })
  })
  return (
    <group ref={g}>
      {seeds.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={tex} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  )
}

function Steam3D({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const tex = useMemo(softTexture, [])
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ o: i / count, x: (Math.random() - 0.5) * 0.7, s: 0.6 + Math.random() * 0.5 })), [count])
  useFrame(({ clock }) => {
    const t = reduced ? 0.4 : clock.elapsedTime
    group.current?.children.forEach((c, i) => {
      const sd = seeds[i]
      const p = (t * 0.1 + sd.o) % 1
      c.position.set(sd.x + Math.sin(p * 6 + i) * 0.16, 1.15 + p * 2.2, sd.x * 0.4)
      const sc = (0.7 + p * 1.5) * sd.s
      c.scale.set(sc, sc, 1)
      ;((c as THREE.Sprite).material as THREE.SpriteMaterial).opacity = Math.sin(p * Math.PI) * 0.3
    })
  })
  return (
    <group ref={group}>
      {seeds.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={tex} transparent depthWrite={false} color="#FFF3E2" opacity={0.15} />
        </sprite>
      ))}
    </group>
  )
}

function Bean3D({ position, rotation, scale = 1 }: { position: [number, number, number]; rotation: [number, number, number]; scale?: number }) {
  const geo = useMemo(beanGeometry, [])
  return (
    <mesh geometry={geo} position={position} rotation={rotation} scale={scale}>
      <meshStandardMaterial vertexColors color="#4A2C1D" roughness={0.45} />
    </mesh>
  )
}

interface KF { x: number; y: number; s: number; rx: number; ry: number; rz: number; sp: number }
const dock = (x: number, y: number, rz: number): KF => ({ x, y, s: 0.32, rx: 0.5, ry: 0, rz, sp: 0.55 })
const KF_DESK: KF[] = [
  { x: 0.6, y: 0.34, s: 0.95, rx: 0.42, ry: -0.3, rz: 0, sp: 0 },
  dock(-0.86, -0.66, 0.15), dock(0.88, 0.6, -0.2), dock(0.86, -0.68, 0.1), dock(-0.86, 0.6, -0.15),
  dock(0.86, -0.66, 0.2), dock(-0.86, 0.62, -0.1), dock(0.86, -0.66, 0.15), dock(-0.86, 0.6, 0.1),
  { x: 0, y: -0.82, s: 0.85, rx: 0.55, ry: -0.2, rz: 0, sp: 0.25 },
]
const KF_PORT: KF[] = KF_DESK.map((k, i) => (i === 0 ? { ...k, x: 0, y: 0.36, s: 0.9 } : i === 9 ? { ...k, x: 0, y: -0.8, s: 0.6 } : k))
const KEYS: (keyof KF)[] = ['x', 'y', 's', 'rx', 'ry', 'rz', 'sp']
const ease = (t: number) => t * t * (3 - 2 * t)

/**
 * Landscape hero: fit the cup into the free space right of the name/intro.
 * Mirrors the CSS (container 1160px, name font min(6.8vw, 99px), text column max 660px).
 */
function heroFit(vw: number, W: number) {
  const le = (vw - Math.min(vw, 1160)) / 2 + 24
  const fs = Math.min(0.068 * vw, 99)
  const textEnd = Math.max(le + 7.3 * fs, le + Math.min(660, 0.58 * (Math.min(vw, 1160) - 48)))
  const left = textEnd + 28
  const right = vw - 24
  const perS = ((4.2 * 1.166) / W) * vw // on-screen width (px) of the cup+saucer per unit of scale, incl. perspective
  const s = Math.max(0.5, Math.min(0.95, (right - left) / perS))
  KF_DESK[0].s = s
  KF_DESK[0].x = ((left + right) / 2 - vw / 2) / (vw / 2)
}

interface Drop { on: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; micro: boolean }
interface Puddle { on: boolean; x: number; z: number; age: number; s: number }
const NDROP = 40
const NPUD = 8
const GRAV = 6.5 // deliberately slow-motion so single drops read clearly
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
/** Height of the saucer's top surface at radius r (matches saucerGeo). */
const saucerH = (r: number) => (r < 0.95 ? 0.1 + r * 0.011 : r < 1.6 ? 0.11 + (r - 0.95) * 0.092 : 0.17 + (r - 1.6) * 0.34)

function Cup({ reduced, mobile }: { reduced: boolean; mobile: boolean }) {
  const drink = useDrink()
  const info = INFO[drink]
  const tex = useMemo(() => drinkTexture(drink), [drink])
  useEffect(() => () => tex.dispose(), [tex])
  const liquidGeo = useMemo(makeLiquidGeometry, [])
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)
  const pivot = useRef<THREE.Group>(null)
  const dropMesh = useRef<THREE.InstancedMesh>(null)
  const pudMesh = useRef<THREE.InstancedMesh>(null)
  const dropMat = useRef<THREE.MeshPhysicalMaterial>(null)
  const pudMat = useRef<THREE.MeshPhysicalMaterial>(null)
  // Before the first render: park every droplet/puddle instance out of sight (default is a full-size shape at the origin)
  useLayoutEffect(() => {
    if (dropMesh.current) hideInstances(dropMesh.current)
    if (pudMesh.current) hideInstances(pudMesh.current)
  }, [])
  useEffect(() => {
    dropMat.current?.color.set(info.body)
    pudMat.current?.color.set(info.body)
  }, [info])

  const cur = useRef<KF>({ ...KF_DESK[0] })
  const phase = useRef(0)
  const S = useRef({
    liquid: new LiquidSim(),
    ax: 0, az: 0, avx: 0, avz: 0, // cup tilt (rad) + velocity
    sx: 0, sy: 0, svx: 0, svy: 0, // slide offset (world units) + velocity
    pos: new THREE.Vector3(), vel: new THREE.Vector3(), fax: 0, fay: 0, warm: 0,
    anyDrop: false,
    drops: Array.from({ length: NDROP }, (): Drop => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0, micro: false })),
    puds: Array.from({ length: NPUD }, (): Puddle => ({ on: false, x: 0, z: 0, age: 0, s: 0 })),
    nextPud: 0,
  })
  const T = useMemo(() => ({ q: new THREE.Quaternion(), qi: new THREE.Quaternion(), e: new THREE.Euler(), g: new THREE.Vector3(), v: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0), d: new THREE.Object3D() }), [])

  useFrame(({ viewport, size, camera, clock }, rawDt) => {
    const g = outer.current, inn = inner.current, pv = pivot.current
    if (!g || !inn || !pv) return
    const st = S.current
    const dt = Math.min(rawDt, 1 / 30)
    const t = reduced ? 0 : clock.elapsedTime

    // ── scroll-driven pose (unchanged behaviour)
    const landscape = viewport.width >= viewport.height
    if (landscape) heroFit(size.width, viewport.width)
    const kf = landscape ? KF_DESK : KF_PORT
    const i = Math.min(input.i, kf.length - 1)
    const a = kf[i]
    const b = kf[Math.min(i + 1, kf.length - 1)]
    const u = ease(input.u)
    const k = 1 - Math.exp(-dt * 5)
    const c = cur.current
    KEYS.forEach((key) => {
      c[key] += (a[key] + (b[key] - a[key]) * u - c[key]) * k
    })
    phase.current += c.sp * dt
    const W = viewport.width
    const H = viewport.height
    const maxS = W >= H ? (W * 0.38) / 4.2 : (W * 0.8) / 4.3
    const sc = Math.min(c.s, maxS)

    // ── drag: slide + tilt the cup
    const D = input.drag
    const rpx = Math.max(60, input.cup.r)
    const tsx = D.active ? clamp((D.dx / size.width) * W * 0.45, -0.7, 0.7) : 0
    const tsy = D.active ? clamp((-D.dy / size.height) * H * 0.45, -0.5, 0.5) : 0
    st.svx += (-120 * (st.sx - tsx) - 18 * st.svx) * dt
    st.svy += (-120 * (st.sy - tsy) - 18 * st.svy) * dt
    st.sx += st.svx * dt
    st.sy += st.svy * dt
    const tz = D.active ? clamp((-D.dx / (rpx * 0.9)) * 0.8, -0.96, 0.96) : 0
    const tx = D.active ? clamp((D.dy / (rpx * 1.1)) * 0.55, -0.5, 0.75) : 0
    const w = D.active ? 22 : 15
    const zt = D.active ? 0.9 : 0.4
    st.avx += (-w * w * (st.ax - tx) - 2 * zt * w * st.avx) * dt
    st.avz += (-w * w * (st.az - tz) - 2 * zt * w * st.avz) * dt
    st.ax += st.avx * dt
    st.az += st.avz * dt

    g.position.set(c.x * (W / 2) + st.sx, c.y * (H / 2) + Math.sin(t * 1.1) * 0.05 + st.sy, 0)
    g.scale.setScalar(sc)
    g.rotation.set(c.rx - input.y * 0.12, c.ry + input.x * 0.5 + phase.current, c.rz)

    // cup tilts about its base; lift so the low edge rests on the saucer
    T.e.set(st.ax, 0, st.az)
    T.q.setFromEuler(T.e)
    T.v.copy(T.up).applyQuaternion(T.q)
    const tilt = Math.acos(clamp(T.v.y, -1, 1))
    pv.quaternion.copy(T.q)
    pv.position.set(0, 0.1 + 0.6 * Math.sin(tilt), 0)

    // ── effective gravity in the cup's frame: gravity minus the cup's own acceleration (sliding)
    T.v.copy(g.position)
    if (st.warm > 3) {
      const vx = (T.v.x - st.pos.x) / dt, vy = (T.v.y - st.pos.y) / dt
      st.fax += ((vx - st.vel.x) / dt - st.fax) * 0.2
      st.fay += ((vy - st.vel.y) / dt - st.fay) * 0.2
      st.vel.set(vx, vy, 0)
    }
    st.warm++
    st.pos.copy(T.v)
    T.g.set(clamp(-0.008 * st.fax, -0.14, 0.14), -1, clamp(0.008 * st.fay, -0.14, 0.14))
    T.qi.copy(T.q).invert()
    T.g.applyQuaternion(T.qi)

    // ── liquid
    const L = st.liquid
    L.step(dt, T.g.x, T.g.y, T.g.z, tilt, (phi) => {
      // a single drop leaves the lowest point of the rim
      const slot = st.drops.find((d) => !d.on)
      if (!slot) return
      T.v.set(RIM_R * Math.cos(phi), RIM_Y, RIM_R * Math.sin(phi)).sub(T.g.set(0, 0.1, 0)).applyQuaternion(T.q).add(T.g.set(0, 0.1 + 0.6 * Math.sin(tilt), 0))
      const ox = T.v.x, oz = T.v.z
      const ol = Math.hypot(ox, oz) || 1
      const sp = 0.35 + Math.random() * 0.35
      slot.on = true
      slot.micro = false
      slot.s = 0.05 + Math.random() * 0.035
      slot.x = T.v.x + (ox / ol) * 0.06
      slot.y = T.v.y + 0.01
      slot.z = T.v.z + (oz / ol) * 0.06
      slot.vx = (ox / ol) * sp + (Math.random() - 0.5) * 0.1
      slot.vz = (oz / ol) * sp + (Math.random() - 0.5) * 0.1
      slot.vy = 0.2 + Math.random() * 0.2
      st.anyDrop = true
    })
    const mag = Math.hypot(L.mx, L.mz)
    const amp = (reduced ? 0.002 : 0.004) + Math.min(0.03, Math.hypot(L.mvx, L.mvz) * 0.02) + Math.min(0.01, mag * 0.004)
    updateLiquid(liquidGeo, L.y0(), L.mx, L.mz, t, amp)

    // ── droplets, splashes and puddles (simulated in the saucer's frame, so they fall onto the saucer)
    const dm = dropMesh.current, pm = pudMesh.current
    if (dm && pm && (st.anyDrop || st.puds.some((p) => p.on))) {
      let any = false
      st.drops.forEach((d, n) => {
        if (d.on) {
          d.vy -= GRAV * dt
          d.x += d.vx * dt
          d.y += d.vy * dt
          d.z += d.vz * dt
          const r = Math.hypot(d.x, d.z)
          const sh = saucerH(r)
          if (r < 2.05 && d.y < sh + d.s * 0.5 && d.vy < 0) {
            d.on = false
            if (!d.micro) {
              for (let m = 0; m < 3; m++) {
                const sl = st.drops.find((q) => !q.on)
                if (!sl) break
                const ang = Math.random() * Math.PI * 2
                sl.on = true; sl.micro = true; sl.s = 0.02 + Math.random() * 0.012
                sl.x = d.x; sl.y = sh + 0.02; sl.z = d.z
                sl.vx = Math.cos(ang) * (0.25 + Math.random() * 0.35); sl.vz = Math.sin(ang) * (0.25 + Math.random() * 0.35)
                sl.vy = 0.55 + Math.random() * 0.6
              }
              const pd = st.puds[st.nextPud]
              st.nextPud = (st.nextPud + 1) % NPUD
              pd.on = true; pd.x = d.x; pd.z = d.z; pd.age = 0; pd.s = d.s * 1.7
            }
          } else if (d.y < -3) d.on = false
        }
        if (d.on) {
          any = true
          T.d.position.set(d.x, d.y, d.z)
          T.d.rotation.set(0, 0, 0)
          T.d.scale.set(d.s, d.s * (1 + Math.min(0.8, Math.abs(d.vy) * 0.25)), d.s)
        } else {
          T.d.position.set(0, -50, 0)
          T.d.scale.setScalar(0.0001)
        }
        T.d.updateMatrix()
        dm.setMatrixAt(n, T.d.matrix)
      })
      st.anyDrop = any
      dm.instanceMatrix.needsUpdate = true
      st.puds.forEach((p, n) => {
        if (p.on) {
          p.age += dt
          if (p.age > 7) p.on = false
        }
        if (p.on) {
          const grow = Math.min(1, p.age / 0.4)
          const fade = p.age > 5 ? Math.max(0, 1 - (p.age - 5) / 2) : 1
          const rad = p.s * (0.3 + 0.7 * grow) * fade
          T.d.position.set(p.x, saucerH(Math.hypot(p.x, p.z)) + 0.008, p.z)
          T.d.rotation.set(-Math.PI / 2, 0, 0)
          T.d.scale.set(rad, rad, 1)
        } else {
          T.d.position.set(0, -50, 0)
          T.d.scale.setScalar(0.0001)
        }
        T.d.updateMatrix()
        pm.setMatrixAt(n, T.d.matrix)
      })
      pm.instanceMatrix.needsUpdate = true
      dm.visible = any
      pm.visible = st.puds.some((p) => p.on)
    } else if (dm && pm) {
      dm.visible = false
      pm.visible = false
    }

    // ── publish the cup's screen position for the drag hit-area
    g.updateMatrixWorld(true)
    inn.getWorldPosition(T.v)
    T.v.project(camera)
    input.cup.x = (T.v.x * 0.5 + 0.5) * size.width
    input.cup.y = (-T.v.y * 0.5 + 0.5) * size.height
    input.cup.r = ((2.1 * sc) / W) * size.width
  })

  const mat = <meshPhysicalMaterial color="#FFFDF9" roughness={0.15} clearcoat={1} clearcoatRoughness={0.08} side={THREE.DoubleSide} />
  return (
    <group ref={outer}>
      <group ref={inner} position={[0, -0.95, 0]}>
        <mesh geometry={saucerGeo}>{mat}</mesh>
        <group ref={pivot} position={[0, 0.1, 0]}>
          <group position={[0, -0.1, 0]}>
            <mesh geometry={cupGeo}>{mat}</mesh>
            <mesh position={[0.86, 0.72, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <torusGeometry args={[0.34, 0.075, 16, 40, Math.PI]} />
              {mat}
            </mesh>
            <mesh geometry={liquidGeo} frustumCulled={false}>
              <meshPhysicalMaterial map={tex} roughness={0.28} clearcoat={0.9} clearcoatRoughness={0.16} envMapIntensity={1.1} />
            </mesh>
          </group>
        </group>
        <Bean3D position={[1.45, 0.2, 0.75]} rotation={[0, 0.6, 0.1]} />
        <Bean3D position={[1.1, 0.2, 1.1]} rotation={[0, -0.9, -0.05]} scale={0.9} />
        <Bean3D position={[-1.55, 0.2, 0.6]} rotation={[0, 2.2, 0.08]} scale={1.05} />
        <instancedMesh ref={dropMesh} args={[undefined, undefined, NDROP]} frustumCulled={false}>
          <sphereGeometry args={[1, 12, 9]} />
          <meshPhysicalMaterial ref={dropMat} color={info.body} roughness={0.12} clearcoat={1} />
        </instancedMesh>
        <instancedMesh ref={pudMesh} args={[undefined, undefined, NPUD]} frustumCulled={false}>
          <circleGeometry args={[1, 20]} />
          <meshPhysicalMaterial ref={pudMat} color={info.body} roughness={0.2} clearcoat={0.8} />
        </instancedMesh>
        <Steam3D count={mobile ? 5 : 9} reduced={reduced} />
      </group>
    </group>
  )
}

export default function World() {
  const mobile = useIsMobile()
  const reduced = useReducedMotion()
  return (
    <div className="world" aria-hidden="true">
      <Canvas dpr={[1, mobile ? 1.25 : 1.5]} camera={{ position: [0, 0, 9], fov: 35 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFE9CF" />
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer intensity={2.2} form="ring" color="#FFE8CC" position={[0, 5, -9]} scale={10} />
            <Lightformer intensity={1.4} position={[-5, 1, -1]} scale={[10, 2, 1]} color="#FFF4E6" />
            <Lightformer intensity={1.2} position={[6, 2, 2]} scale={[8, 3, 1]} color="#FFD9A8" />
          </group>
        </Environment>
        {!reduced && <Smoke />}
        <BeanField count={mobile ? 18 : 40} reduced={reduced} />
        <Cup reduced={reduced} mobile={mobile} />
      </Canvas>
    </div>
  )
}
