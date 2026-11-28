import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Contact from '../components/Contact'
import DesignSystem from '../components/DesignSystem'
import Experience from '../components/Experience'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import { sceneStore } from '../lib/scene-store'
import { scrollToId } from '../lib/scroll'
import { useGsapEffects } from '../lib/useGsapEffects'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  const location = useLocation()
  useGsapEffects(ref)

  useEffect(() => {
    sceneStore.mode = 'home'
    document.title = 'Zain Ibn-e-Abbas · AI student portfolio'
  }, [])

  // Arriving from a case study with a target section (e.g. "Contact").
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!target) return
    const t = window.setTimeout(() => (target === 'home' ? window.scrollTo(0, 0) : scrollToId(target)), 350)
    return () => window.clearTimeout(t)
  }, [location.state])

  return (
    <main id="main" ref={ref}>
      <Hero />
      <About />
      <Projects />
      <DesignSystem />
      <Skills />
      <Experience />
      <Contact />
    </main>
  )
}
