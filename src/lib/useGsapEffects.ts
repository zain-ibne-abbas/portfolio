import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from './device'

/**
 * Scroll-driven effects, scoped to one container and cleaned up automatically.
 *
 *  [data-reveal]         fade and rise on enter
 *  [data-img-reveal]     clip-path wipe on enter
 *  [data-parallax="n"]   vertical drift while scrolling (n = pixels, default 40)
 *  [data-count]          number counts up on enter (value in data-count)
 *  [data-line]           scaleY line that draws with scroll
 *
 * Nothing is hidden until this effect runs, and reduced-motion users skip it.
 */
export function useGsapEffects(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-img-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', scale: 1.06 },
          {
            clipPath: 'inset(0 0 0% 0)',
            scale: 1,
            duration: 1.3,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 40
        gsap.fromTo(
          el,
          { y: amount },
          {
            y: -amount,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const state = { v: 0 }
        gsap.to(state, {
          v: end,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(state.v).toLocaleString('en-US')
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-line]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: true,
            },
          },
        )
      })
    }, root)

    // Layout can shift as images load; refresh once things settle.
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
