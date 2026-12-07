import { motion } from 'framer-motion'
import { profile } from '../data/content'
import { useIntroDone } from '../lib/intro'
import { scrollToId } from '../lib/scroll'
import { Cta, Magnetic, SplitHeading } from './ui'

export default function Hero() {
  const ready = useIntroDone()

  return (
    <section
      id="home"
      data-scene
      className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-end pb-28 pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <motion.p
          className="label mb-6 flex flex-wrap items-center gap-x-4 gap-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          {profile.role} · {profile.school}
        </motion.p>

        <h1 aria-label={profile.name} className="font-sans text-[clamp(3.2rem,13vw,11.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]">
          <SplitHeading as="span" text={profile.firstName} active={ready} className="block" />
          <SplitHeading
            as="span"
            text={profile.lastName}
            active={ready}
            delay={2}
            className="mt-2 block text-[0.46em] font-medium tracking-[0.04em] text-ember"
          />
        </h1>

        <motion.div
          className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-bone/90 sm:text-sm">
              {profile.focus.join('  |  ')}
            </p>
            <p className="mt-4 text-lg text-mist sm:text-xl">{profile.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Cta variant="solid" onClick={() => scrollToId('projects')}>
                View projects
              </Cta>
            </Magnetic>
            <Magnetic>
              <Cta href={profile.links.github} external>
                GitHub
              </Cta>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollToId('about')}
        aria-label="Scroll to About"
        className="group absolute bottom-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border border-ember/50 bg-coal text-ember transition-colors hover:border-ember hover:bg-ember hover:text-ink"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
        >
          <path d="M12 4v15m-6-6 6 6 6-6" />
        </svg>
      </button>
    </section>
  )
}
