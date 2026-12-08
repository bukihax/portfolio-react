import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link for whichever section is in the middle of the screen
  useEffect(() => {
    const ids = ['top', ...links.map((l) => l.id)]
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/75 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-mono text-accent font-semibold text-lg tracking-tight">
          &lt;buki /&gt;
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  active === id ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 bg-white/[0.06] rounded-lg" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a href="#contact" className="text-sm font-semibold px-4 py-2 rounded-lg bg-accent text-white hover:bg-red-700 transition-colors">
              Hire me
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-gray-300 hover:text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-px bg-current transition-all ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`h-px bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px bg-current transition-all ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-surface/95 backdrop-blur-lg border-t border-white/5 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-1">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-2 text-base font-medium ${active === id ? 'text-accent' : 'text-gray-300'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
