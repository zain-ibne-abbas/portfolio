import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { navItems, profile } from '../data/content'
import { scrollToId, scrollToTop } from '../lib/scroll'

export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  // Highlight the section that sits in the middle of the viewport.
  useEffect(() => {
    if (!onHome) return
    const ids = navItems.map((n) => n.id)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [onHome])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    const wasOpen = open
    setOpen(false)
    const run = () => {
      if (onHome) {
        if (id === 'home') scrollToTop()
        else scrollToId(id)
      } else {
        navigate('/', { state: { scrollTo: id } })
      }
    }
    // The mobile menu locks page scroll while open; wait for it to release.
    if (wasOpen) window.setTimeout(run, 120)
    else run()
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'bg-ink/70 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Main"
          className="section-pad mx-auto flex h-16 max-w-[1600px] items-center justify-between sm:h-20"
        >
          <button
            onClick={() => go('home')}
            className="font-mono text-sm tracking-widest text-bone transition-colors hover:text-ember"
            aria-label={`${profile.name}, back to top`}
          >
            {profile.firstName.toLowerCase()}
            <span className="text-ember">.</span>
          </button>

          <ul className="hidden items-center gap-8 lg:flex">
            {navItems
              .filter((n) => n.id !== 'home')
              .map((n) => {
                const isActive = onHome && active === n.id
                return (
                  <li key={n.id}>
                    <button
                      onClick={() => go(n.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative py-2 text-sm transition-colors duration-300 ${
                        isActive ? 'text-bone' : 'text-mist hover:text-bone'
                      }`}
                    >
                      {n.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-px bg-ember transition-all duration-500 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-1/2'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
          </ul>

          <button
            className="label flex items-center gap-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
            <span aria-hidden="true" className="relative block h-2 w-6">
              <span className={`absolute left-0 h-px w-6 bg-bone transition-all ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-6 bg-bone transition-all ${open ? 'top-1 -rotate-45' : 'top-2'}`} />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-lg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="space-y-2">
              {navItems.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.5 }}
                >
                  <button
                    onClick={() => go(n.id)}
                    className="font-sans text-4xl font-medium tracking-tight text-bone transition-colors hover:text-ember"
                  >
                    {n.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
