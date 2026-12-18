import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'

export default function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#hero" className="brand" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 40 52" width="14" height="18" aria-hidden="true">
          <ellipse cx="20" cy="26" rx="16" ry="24" fill="#70452F" />
          <path d="M21 3C8 17 33 34 19 49" fill="none" stroke="#F5F0E8" strokeWidth="3" strokeLinecap="round" />
        </svg>
        PV
      </a>
      <nav className="links" aria-label="Primary">
        {nav.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>
            {active === id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav className="drawer" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
