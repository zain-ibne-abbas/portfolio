import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence } from 'framer-motion'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Intro from './components/Intro'
import Nav from './components/Nav'
import SceneLayer from './components/SceneLayer'
import CaseStudy from './pages/CaseStudy'
import Home from './pages/Home'
import { prefersReducedMotion } from './lib/device'
import { gsap, ScrollTrigger } from './lib/gsap'
import { IntroContext } from './lib/intro'
import { setLenis } from './lib/scroll'

/** Smooth scrolling, wired into GSAP's ticker so ScrollTrigger stays in sync. */
function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/project/:slug" element={<CaseStudy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

const SEEN_KEY = 'intro-seen'
const initialIntro = () => {
  try {
    return !(sessionStorage.getItem(SEEN_KEY) || prefersReducedMotion())
  } catch {
    return false
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(initialIntro)
  useSmoothScroll()

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* storage may be unavailable; the intro just shows again next visit */
    }
    setShowIntro(false)
  }, [])

  return (
    <IntroContext.Provider value={!showIntro}>
      <a
        href="#main"
        className="sr-only z-[200] rounded bg-ember px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div className="grain">
        <SceneLayer />
        <HashRouter>
          <Nav />
          <AnimatedRoutes />
        </HashRouter>
      </div>
      <AnimatePresence>{showIntro && <Intro onDone={finish} />}</AnimatePresence>
    </IntroContext.Provider>
  )
}
