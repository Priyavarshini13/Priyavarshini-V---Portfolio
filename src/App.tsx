import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown, Atom, Award, BookOpen, Brain, Check, Code2, Copy, ExternalLink, GitBranch, GraduationCap, Mail, Medal, Scissors, Terminal, Trophy } from 'lucide-react'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import CupGrab from './components/CupGrab'
import Director from './components/Director'
import Spill from './components/Spill'
import ProjectArt from './components/ProjectArt'
import { Bean, BeanDefs, Reveal, Steam } from './components/Decor'
import { Kinetic, Marquee, Meter, ScrollWords, Tilt } from './components/Interactive'
import { useActiveSection } from './hooks'
import { drinks, setDrink, useDrink } from './input'
import { achievements, alsoRecognition, certifications, codingProfiles, experience, grants, interests, leadership, links, projects, researchInterests, researchPaper, sectionIds, skills, type Achievement } from './data'

const World = lazy(() => import('./components/World'))

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
)

function Section({ id, num, title, kicker, children }: { id: string; num: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="sec">
      <div className="wrap">
        <Reveal>
          <header className="sec-head">
            <span className="num">{num}</span>
            <h2>{title}</h2>
            {kicker && <p>{kicker}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/* ───────────── 01 HERO ───────────── */
const drinkDot: Record<string, string> = { Cappuccino: '#E8D3B3', Latte: '#C79A6B', Espresso: '#5A3322', Mocha: '#8A5A3C' }

function Hero() {
  const drink = useDrink()
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-copy">
        <p className="eyebrow">AI/ML <i>•</i> Full-Stack Development <i>•</i> Linux &amp; Systems <i>•</i> Quantum Computing</p>
        <h1 className="name">
          <Kinetic text="Priyavarshini" />
          <Kinetic text="V" className="accent" />
        </h1>
        <p className="lede">Building intelligent systems at the intersection of AI, software engineering and quantum computing.</p>
        <div className="picker" role="radiogroup" aria-label="Pick your brew">
          <span>Pick your brew</span>
          {drinks.map((d) => (
            <button key={d} role="radio" aria-checked={drink === d} className={drink === d ? 'on' : ''} onClick={() => setDrink(d)}>
              <i style={{ background: drinkDot[d] }} />
              {d}
            </button>
          ))}
        </div>
        <div className="cta">
          <a className="btn ghost" href="#about">About Me</a>
          <a className="btn primary" href="#projects">Explore Projects</a>
        </div>
        <div className="social">
          <a href={links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
        </div>
        <p className="hint">Move your cursor — the beans push back. Drag the cup to tilt it. Click anywhere else to spill some.</p>
      </div>
      <motion.blockquote className="hero-quote" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.35, delayChildren: 0.9 } } }}>
        {[['Grind with ', 'Grit.'], ['Brew with ', 'Purpose.'], ['Pour ', 'Innovation.']].map(([a, b]) => (
          <motion.span key={b} className="hq-line" variants={{ h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}>
            {a}<em>{b}</em>
          </motion.span>
        ))}
        <i className="hq-rule" />
      </motion.blockquote>
      <div className="tapes">
        <Marquee className="t1" items={['AI/ML', 'FULL-STACK', 'LINUX & SYSTEMS', 'QUANTUM COMPUTING']} />
        <Marquee className="t2" items={['EDGE AI', 'AGENTIC AI', 'COMPUTER VISION', 'QISKIT', 'TINYML']} />
      </div>
      <a className="scroll-ind" href="#about" aria-label="Scroll to About"><span>Scroll</span><ArrowDown size={16} /></a>
    </section>
  )
}

/* ───────────── 02 ABOUT ───────────── */
const chipSpots: [number, number][] = [[4, 8], [36, 14], [66, 6], [10, 46], [44, 52], [74, 42], [20, 78], [58, 76]]

function Toss() {
  const box = useRef<HTMLDivElement>(null)
  return (
    <div className="toss" ref={box} data-hot>
      <span className="toss-hint">Toss my interests around</span>
      {interests.map((t, i) => (
        <motion.div
          key={t}
          className="toss-chip"
          style={{ left: `${chipSpots[i][0]}%`, top: `${chipSpots[i][1]}%` }}
          drag
          dragConstraints={box}
          dragElastic={0.25}
          whileHover={{ scale: 1.06 }}
          whileDrag={{ scale: 1.12, rotate: i % 2 ? 5 : -5, zIndex: 5 }}
        >
          <Bean size={12} rotate={i * 40} tone={i % 2 ? 'caramel' : 'mocha'} />
          {t}
        </motion.div>
      ))}
    </div>
  )
}

function About() {
  return (
    <Section id="about" num="01" title="About">
      <div className="about-grid">
        <div>
          <ScrollWords text="I'm a computer science student specialising in AI and machine learning, and most of my work sits where software meets something physical — a beehive's sound, a timing generator, a PLC, a quantum circuit." />
          <Reveal>
            <blockquote>&ldquo;I enjoy understanding how systems work beneath the surface, building practical solutions, and exploring ideas that connect emerging research with real-world engineering.&rdquo;</blockquote>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Tilt className="edu">
            <GraduationCap size={26} />
            <h3>B.E. Computer Science and Engineering</h3>
            <p className="muted">Artificial Intelligence and Machine Learning</p>
            <p>Sri Eshwar College of Engineering, Coimbatore</p>
            <dl>
              <div><dt>Expected graduation</dt><dd>2028</dd></div>
              <div><dt>Current CGPA</dt><dd>8.5 / 10</dd></div>
            </dl>
          </Tilt>
        </Reveal>
      </div>
      <Reveal><Toss /></Reveal>
    </Section>
  )
}

/* ───────────── 03 PROJECTS: sachet shelf ───────────── */
const colorways = [['#A87952', '#70452F'], ['#70452F', '#34251E'], ['#C99A6B', '#A87952'], ['#5A3A2B', '#241710'], ['#8A5A3C', '#4B2C1B'], ['#B07A4A', '#5A3322'], ['#6B4430', '#2B1D16'], ['#8A6A4A', '#3E2A1D']]
const teeth = (n: number, hi: number, lo: number, i0 = 0) => Array.from({ length: n + 1 }, (_, k) => `${((k * 100) / n).toFixed(1)}% ${(k + i0) % 2 ? hi : lo}%`)
const capClip = `polygon(0 0,100% 0,${teeth(9, 78, 100).reverse().join(',')})`
const tornClip = `polygon(${teeth(9, 9, 15).join(',')},100% 100%,0 100%)`

function Sachet({ p, i, open, onToggle }: { p: (typeof projects)[number]; i: number; open: boolean; onToggle: () => void }) {
  const [c1, c2] = colorways[i % colorways.length]
  return (
    <Tilt className="sachet">
      <div className="pk" style={{ '--c1': c1, '--c2': c2 } as CSSProperties}>
        <button className="pack" style={{ clipPath: open ? tornClip : 'none' }} onClick={onToggle} aria-expanded={open} aria-controls="sachet-detail">
          <span className="pk-top"><Bean size={14} tone="caramel" /> 0{i + 1}</span>
          <span className="pk-name">{p.short}</span>
          <span className="pk-origin">{p.origin}</span>
          <span className="pk-status">{p.status}</span>
          <span className="pk-hint"><Scissors size={14} /> {open ? 'Tap to close' : 'Tear to open'}</span>
        </button>
        <motion.span className="pk-cap" style={{ clipPath: capClip }} animate={open ? { x: -30, y: -46, rotate: -24, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} aria-hidden="true" />
      </div>
    </Tilt>
  )
}

function Projects() {
  const [open, setOpen] = useState<string | null>('beehale')
  const panel = useRef<HTMLDivElement>(null)
  const touched = useRef(false)
  const sel = projects.find((p) => p.id === open)
  useEffect(() => {
    if (touched.current && open) panel.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [open])
  return (
    <Section id="projects" num="02" title="Projects" kicker="Eight sachets, eight builds. Tear one open to see what's inside.">
      <div className="shelf">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <Sachet
              p={p}
              i={i}
              open={open === p.id}
              onToggle={() => {
                touched.current = true
                setOpen(open === p.id ? null : p.id)
              }}
            />
          </Reveal>
        ))}
      </div>
      <div id="sachet-detail" ref={panel} className="detail-wrap" aria-live="polite">
        <AnimatePresence mode="wait">
          {sel && (
            <motion.article key={sel.id} className="detail" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <div className="detail-art"><ProjectArt kind={sel.art} /></div>
              <div className="detail-body">
                <div className="meta">
                  <span className="status">{sel.status}</span>
                  {sel.recognition && <span className="award"><Trophy size={14} /> {sel.recognition}</span>}
                </div>
                <h3>{sel.title}</h3>
                <p className="sub">{sel.subtitle}</p>
                {sel.team && <p className="muted team">{sel.team}</p>}
                <p>{sel.description}</p>
                {sel.details?.map((d) => (
                  <div key={d.label} className="dgroup">
                    <p className="notes-label">{d.label}</p>
                    <ul className="pts">{d.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
                {sel.tech.length > 0 && (
                  <>
                    <p className="notes-label">Tasting notes</p>
                    <ul className="tags">{sel.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  </>
                )}
                {sel.repo && <a className="link" href={sel.repo} target="_blank" rel="noreferrer">View repository <ExternalLink size={15} /></a>}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}

/* ───────────── 04 EXPERIENCE: carafe fills as you scroll ───────────── */
const carafe = 'M70 22H150L132 150Q190 190 190 270Q190 350 110 350Q30 350 30 270Q30 190 88 150Z'

function Carafe({ fill }: { fill: MotionValue<number> }) {
  const y = useTransform(fill, [0, 1], [350, 70])
  const pct = useTransform(fill, (v) => `${Math.round(v * 100)}%`)
  return (
    <div className="carafe">
      <svg viewBox="0 0 220 380" role="img" aria-label="A glass carafe filling with coffee as you scroll">
        <defs>
          <clipPath id="carafe-clip"><path d={carafe} /></clipPath>
        </defs>
        <path d="M60 0H160L134 24H86Z" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#carafe-clip)">
          <motion.g style={{ y }}>
            <rect x="-40" y="6" width="300" height="400" fill="#5A3322" />
            <g className="wave"><path d="M-80 6q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V-20H-80Z" fill="#A87952" /></g>
            {[40, 90, 130, 160].map((x, i) => <circle key={x} className="bub" cx={x} cy={80 + i * 30} r={3 + (i % 2) * 2} style={{ animationDelay: `${i * -1.1}s` }} />)}
          </motion.g>
        </g>
        <path d={carafe} fill="rgba(255,253,249,.12)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <motion.span className="carafe-pct">{pct}</motion.span>
      <small>Brew progress</small>
    </div>
  )
}

function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  return (
    <Section id="experience" num="03" title="Experience" kicker="Keep scrolling — the carafe fills as the story does.">
      <div className="exp-grid" ref={ref}>
        <div className="exp-side"><Carafe fill={scrollYProgress} /></div>
        <div className="exp-list">
          {experience.map((e, i) => (
            <Reveal key={e.org} delay={i * 0.08}>
              <Tilt className={`exp-card ${e.featured ? 'feat' : ''}`} max={3}>
                <span className="status">{e.tag}</span>
                <h3>{e.role}</h3>
                <p className="org">{e.org}{e.place && ` · ${e.place}`}</p>
                <p className="dates">{e.dates}</p>
                {e.program && <p className="program">{e.program}</p>}
                <p className="muted proj">Project · {e.project}</p>
                {e.badges && <ul className="badges">{e.badges.map((b) => <li key={b}>{b}</li>)}</ul>}
                <p>{e.text}</p>
                {e.points.length > 0 && <ul className="pts">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>}
                {e.tech.length > 0 && <ul className="tags">{e.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ───────────── 05 SKILLS: flavour wheel ───────────── */
const polar = (r: number, a: number) => [200 + r * Math.cos(a), 200 + r * Math.sin(a)]
const sector = (a0: number, a1: number, r0: number, r1: number) => {
  const [x0, y0] = polar(r1, a0), [x1, y1] = polar(r1, a1), [x2, y2] = polar(r0, a1), [x3, y3] = polar(r0, a0)
  return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`
}
const wheelColors = ['#A87952', '#70452F', '#34251E', '#C99A6B']
const wheelLabels = ['AI/ML', 'Full Stack', 'Linux & Systems', 'Quantum']
const skillIcons = { brain: Brain, code: Code2, terminal: Terminal, atom: Atom }

function Skills() {
  const [sel, setSel] = useState(0)
  const g = skills[sel]
  const Icon = skillIcons[g.icon]
  return (
    <Section id="skills" num="04" title="Technical Arsenal" kicker="Spin up the flavour wheel — pick a slice to taste it.">
      <div className="wheel-grid">
        <Reveal>
          <svg className="wheel" viewBox="0 0 400 400" role="group" aria-label="Skill flavour wheel">
            {skills.map((s, i) => {
              const a0 = -Math.PI / 2 + (i * Math.PI) / 2 + 0.03
              const a1 = a0 + Math.PI / 2 - 0.06
              const mid = (a0 + a1) / 2
              const [lx, ly] = polar(125, mid)
              const on = sel === i
              return (
                <g key={s.title} role="button" tabIndex={0} aria-pressed={on} aria-label={s.title} className={`slice ${on ? 'on' : ''}`} data-hot
                  style={{ transform: on ? `translate(${Math.cos(mid) * 14}px,${Math.sin(mid) * 14}px)` : 'none' }}
                  onPointerEnter={() => setSel(i)} onClick={() => setSel(i)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(i)}>
                  <path d={sector(a0, a1, 72, 178)} fill={wheelColors[i]} />
                  <text x={lx} y={ly} textAnchor="middle" fill={i === 3 ? '#34251E' : '#FFFDF9'}>{wheelLabels[i]}</text>
                </g>
              )
            })}
            <circle cx="200" cy="200" r="60" fill="var(--card)" stroke="var(--line)" />
            <text x="200" y="196" textAnchor="middle" className="wc-a">{g.items.length}</text>
            <text x="200" y="216" textAnchor="middle" className="wc-b">notes</text>
          </svg>
        </Reveal>
        <div className="wheel-panel">
          <div className="seg" role="tablist" aria-label="Skill categories">
            {skills.map((s, i) => (
              <button key={s.title} role="tab" aria-selected={sel === i} className={sel === i ? 'on' : ''} onClick={() => setSel(i)}>{wheelLabels[i]}</button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={g.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <h3 className="panel-title"><Icon size={22} /> {g.title}</h3>
              <motion.ul className="pops" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.035 } } }}>
                {g.items.map((t) => (
                  <motion.li key={t} variants={{ h: { opacity: 0, scale: 0.6, y: 14 }, s: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 380, damping: 18 } } }} whileHover={{ y: -4, rotate: -2 }}>{t}</motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}

/* ───────────── 06 RESEARCH & OPEN SOURCE: menu board ───────────── */
function Research() {
  const [shots, setShots] = useState<string[]>([])
  const toggle = (t: string) => setShots((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))
  return (
    <Section id="research" num="05" title="Research & Open Source">
      <Reveal>
        <div className="board">
          <h3 className="board-title">Today&rsquo;s menu</h3>
          <div className="menu-row" data-hot>
            <div><BookOpen size={18} /><b>{researchPaper.title}</b><small>{researchPaper.note}</small></div>
            <span className="leader" /><em>{researchPaper.status}</em>
          </div>
          <div className="menu-row special" data-hot>
            <div>
              <GitBranch size={18} /><b>Checkstyle — Open Source Contribution (GSoC)</b>
              <small>Command-line documentation fix, made as part of Google Summer of Code · <code>fix-15292-cmdline-doc</code></small>
            </div>
            <span className="leader" />
            <a href="https://github.com/checkstyle/checkstyle" target="_blank" rel="noreferrer">Open source · GSoC <ExternalLink size={13} /></a>
          </div>
          <p className="addons-title">Grants · funded projects</p>
          {grants.map((g) => (
            <div key={g} className="menu-row grant" data-hot>
              <div><Award size={18} /><b>{g}</b></div>
              <span className="leader" /><em>Grant</em>
            </div>
          ))}
          <p className="addons-title">Add-ons · research interests <span>(tap to add a shot — {shots.length} added)</span></p>
          <ul className="addons">
            {researchInterests.map((t) => (
              <li key={t}><button aria-pressed={shots.includes(t)} className={shots.includes(t) ? 'on' : ''} onClick={() => toggle(t)}>{shots.includes(t) ? '+ ' : ''}{t}</button></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

/* ───────────── 07 LEADERSHIP: loyalty stamp card ───────────── */
function Stamp({ l, i }: { l: (typeof leadership)[number]; i: number }) {
  const [n, setN] = useState(0)
  return (
    <button className="stamp-cell" onClick={() => setN(n + 1)} aria-label={`${l.role}, ${l.org}. Tap to stamp again`}>
      <div className="stamp-ring">
        <motion.span
          key={n}
          className="stamp"
          initial={{ scale: 2.6, rotate: -35, opacity: 0 }}
          whileInView={{ scale: 1, rotate: ((i * 37) % 17) - 8, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 320, damping: 13, delay: n ? 0 : 0.2 + i * 0.28 }}
        >
          {l.mark}
        </motion.span>
      </div>
      <b>{l.role}</b>
      <small>{l.org}</small>
      {l.note && <small className="stamp-note">{l.note}</small>}
    </button>
  )
}

function Leadership() {
  return (
    <Section id="leadership" num="06" title="Leadership & Community" kicker="A loyalty card for the communities I show up for. Tap a stamp to re-stamp it.">
      <Reveal>
        <div className="loyalty">
          <div className="loyalty-head"><span>Community card</span><span>{leadership.length} / {leadership.length}</span></div>
          <div className="stamps">{leadership.map((l, i) => <Stamp key={l.role} l={l} i={i} />)}</div>
        </div>
      </Reveal>
    </Section>
  )
}

/* ───────────── 08 CERTIFICATIONS: tasting flight ───────────── */
const brews = ['#3B2114', '#7A4A2A', '#B8895E', '#5A3322', '#C9A27A', '#4A2C1D', '#8A5A3C', '#6F4428']

function Certifications() {
  return (
    <Section id="certifications" num="07" title="Certifications" kicker="A tasting flight — hover a cup to warm it up.">
      <div className="flight">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <motion.div className="cup" tabIndex={0} whileHover={{ y: -14 }} whileFocus={{ y: -14 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }} data-hot>
              <div className="cup-steam"><Steam size={26} /></div>
              <svg viewBox="0 0 120 110" aria-hidden="true">
                <ellipse cx="60" cy="98" rx="50" ry="8" fill="#70452F" opacity=".3" />
                <path d="M26 40h60c0 34-12 54-30 54S26 74 26 40Z" fill="#FFFDF9" stroke="rgba(52,37,30,.3)" />
                <ellipse cx="56" cy="40" rx="30" ry="6" fill={brews[i % brews.length]} />
                <path d="M86 48c18-2 18 22-2 24" fill="none" stroke="#FFFDF9" strokeWidth="6" strokeLinecap="round" />
              </svg>
              <b>{c.name}</b>
              <em>{c.tag}</em>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ───────────── 09 ACHIEVEMENTS ───────────── */
function AchBody({ a, big }: { a: Achievement; big?: boolean }) {
  return (
    <>
      <div className="ach-top">{a.year ? <span className="yr">{a.year}</span> : <span />}{big ? <Trophy size={30} /> : <Medal size={20} />}</div>
      <h3>{a.title}</h3>
      {a.subtitle && <p className="ach-sub">{a.subtitle}</p>}
      <ul className="res">{a.results.map((r) => <li key={r}>{r}</li>)}</ul>
      {a.prize && <span className="prize">Prize · {a.prize}</span>}
      {a.project && <p className="ach-proj">Project · <b>{a.project}</b></p>}
      {a.note && <p className="ach-note">{a.note}</p>}
    </>
  )
}

function Achievements() {
  const [feat, ...rest] = achievements
  return (
    <Section id="achievements" num="08" title="Achievements" kicker="Competitions, rankings, prizes and fellowships.">
      <Reveal><Tilt className="ach-feat" max={3}><AchBody a={feat} big /></Tilt></Reveal>
      <div className="ach-grid">
        {rest.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.05}><Tilt className="ach-card" max={5}><AchBody a={a} /></Tilt></Reveal>
        ))}
      </div>
      <Reveal>
        <p className="also"><span>Also</span>{alsoRecognition.map((t) => <i key={t}>{t}</i>)}</p>
      </Reveal>
    </Section>
  )
}

/* ───────────── 10 CONTACT: place your order ───────────── */
const orders = ['A collaboration', 'An internship or role', 'A project idea', 'Just saying hi']
const receiptClip = `polygon(0 0,100% 0,${teeth(22, 100, 96).reverse().join(',')})`

function Contact() {
  const [order, setOrder] = useState(orders[0])
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }
  const href = `mailto:${links.email}?subject=${encodeURIComponent(`Hello Priyavarshini — ${order}`)}`
  return (
    <section id="contact" className="sec contact-sec">
      <div className="wrap contact">
        <div>
          <Reveal>
            <span className="num">09</span>
            <h2>Let&rsquo;s build something meaningful.</h2>
            <p className="muted">Place your order — pick what it&rsquo;s about, and the receipt writes the email for you.</p>
            <div className="orders" role="radiogroup" aria-label="What is your order?">
              {orders.map((o) => (
                <button key={o} role="radio" aria-checked={order === o} className={order === o ? 'on' : ''} onClick={() => setOrder(o)}>{o}</button>
              ))}
            </div>
            <div className="email-row">
              <a className="btn primary" href={href}><Mail size={18} /> Send order</a>
              <button className="btn ghost" onClick={copy} aria-live="polite">{copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}</button>
            </div>
            <div className="social">
              <a href={links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
            </div>
            <p className="addons-title coding-title">Coding profiles</p>
            <ul className="coding">
              {codingProfiles.map((c) => (
                <li key={c.name}>
                  <a href={c.url} target="_blank" rel="noreferrer" aria-label={`${c.name} profile (opens in a new tab)`}>
                    <b>{c.mark}</b>{c.name}<ExternalLink size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <motion.div className="receipt" style={{ clipPath: receiptClip }} initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: receiptClip }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.6, ease: 'easeInOut' }}>
          <p className="r-head">PRIYAVARSHINI V.</p>
          <p className="r-sub">ORDER · 2026</p>
          <hr />
          <p className="r-line"><span>1 × {order}</span><span>☕</span></p>
          <p className="r-line"><span>Email</span><span>{links.email}</span></p>
          <p className="r-line"><span>GitHub</span><span>Priyavarshini13</span></p>
          <p className="r-line"><span>LinkedIn</span><span>priyavarshini-v</span></p>
          <hr />
          <p className="r-line total"><span>TOTAL</span><span>a good conversation</span></p>
          <p className="r-foot">Thank you — see you at the counter.</p>
        </motion.div>
      </div>
      <footer className="footer">Priyavarshini V · 2026</footer>
    </section>
  )
}

export default function App() {
  const active = useActiveSection(sectionIds)
  return (
    <>
      <BeanDefs />
      <Director ids={sectionIds} />
      <Suspense fallback={null}><World /></Suspense>
      <Nav active={active} />
      <Meter />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Research />
        <Leadership />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <CupGrab />
      <Spill />
      <Cursor />
    </>
  )
}
