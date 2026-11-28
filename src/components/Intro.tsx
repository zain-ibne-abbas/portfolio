import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content'

/** Short opening sequence. Skippable, shown once per browser session. */
export default function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2100)
    return () => window.clearTimeout(t)
  }, [onDone])

  const letters = profile.name.toUpperCase().split('')

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
    >
      <p className="label mb-6">Portfolio · {new Date().getFullYear()}</p>
      <div className="flex flex-wrap justify-center px-6 font-sans text-3xl font-medium tracking-[0.18em] text-bone sm:text-5xl">
        {letters.map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.045 }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="mt-10 h-px w-48 overflow-hidden bg-line">
        <motion.div
          className="h-full bg-ember"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </div>
      <button
        onClick={onDone}
        className="label absolute bottom-8 right-8 border-b border-transparent pb-1 transition-colors hover:border-ember hover:text-ember"
      >
        Skip intro
      </button>
    </motion.div>
  )
}
