import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/content'
import type { Project } from '../data/content'
import { asset } from '../lib/device'
import { sceneStore } from '../lib/scene-store'
import { scrollToTop } from '../lib/scroll'
import { useGsapEffects } from '../lib/useGsapEffects'
import { SplitHeading } from '../components/ui'

const allSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'role', label: 'Role & tools' },
  { id: 'process', label: 'Process' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'visuals', label: 'Results' },
  { id: 'outcome', label: 'Outcome' },
]

function sectionsFor(p?: Project) {
  return allSections.filter((s) => {
    if (s.id === 'process') return !!p?.process?.length
    if (s.id === 'challenges') return !!p?.challenges?.length
    if (s.id === 'visuals') return !!p?.visuals?.length
    return true
  })
}

function Block({ id, index, title, children }: { id: string; index: number; title: string; children: React.ReactNode }) {
  return (
    <section id={`cs-${id}`} aria-labelledby={`h-${id}`} className="scroll-mt-28 border-t border-line py-16 sm:py-24">
      <p className="label flex items-center gap-4" data-reveal>
        <span className="text-ember">{String(index).padStart(2, '0')}</span>
        <span>{title}</span>
      </p>
      <h2 id={`h-${id}`} className="sr-only">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  const sections = sectionsFor(project)
  const num = (id: string) => sections.findIndex((x) => x.id === id) + 1
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState('overview')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useGsapEffects(ref, [slug])

  useEffect(() => {
    sceneStore.mode = 'case'
    scrollToTop(true)
    if (project) document.title = `${project.title} · Zain Ibn-e-Abbas`
  }, [project])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('cs-', ''))),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(`cs-${s.id}`)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!project) return <Navigate to="/" replace />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const hasNext = projects.length > 1

  return (
    <motion.main
      id="main"
      ref={ref}
      className="relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-ember"
        style={{ scaleX: progress }}
      />

      <header className="section-pad pb-16 pt-36 sm:pt-44">
        <div className="mx-auto max-w-[1600px]">
          <Link to="/" state={{ scrollTo: 'projects' }} className="label inline-flex items-center gap-3 transition-colors hover:text-ember">
            <span aria-hidden="true">←</span> Back to projects
          </Link>
          <p className="label mt-12 flex flex-wrap gap-x-4">
            <span className="text-ember">{project.index}</span>
            <span>{project.kind}</span>
            <span>{project.period}</span>
          </p>
          <SplitHeading
            as="h1"
            text={project.title}
            className="mt-6 max-w-6xl font-sans text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.03em]"
          />
          <p className="mt-8 max-w-2xl text-lg text-mist sm:text-xl" data-reveal>
            {project.tagline}
          </p>

          {project.metrics.length > 0 && <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-ink/80 p-6 backdrop-blur-sm">
                <dd className="font-sans text-4xl font-semibold tracking-tight text-ember sm:text-5xl">{m.value}</dd>
                <dt className="mt-3 text-bone">{m.label}</dt>
                {m.note && <p className="mt-1 text-sm text-mist">{m.note}</p>}
              </div>
            ))}
          </dl>}
        </div>
      </header>

      <div className="section-pad">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav aria-label="Case study sections" className="sticky top-32">
              <ul className="space-y-3">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#cs-${s.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        document.getElementById(`cs-${s.id}`)?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      aria-current={active === s.id ? 'true' : undefined}
                      className={`flex items-center gap-3 text-sm transition-colors ${
                        active === s.id ? 'text-bone' : 'text-mist hover:text-bone'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-px transition-all duration-500 ${active === s.id ? 'w-8 bg-ember' : 'w-3 bg-line'}`}
                      />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <Block id="overview" index={num("overview")} title="Overview">
              <p className="max-w-3xl font-sans text-[clamp(1.4rem,2.4vw,2.1rem)] font-medium leading-snug tracking-[-0.02em] text-bone" data-reveal>
                {project.overview}
              </p>
            </Block>

            <Block id="problem" index={num("problem")} title="Problem">
              <p className="max-w-3xl text-lg leading-relaxed text-mist" data-reveal>
                {project.problem}
              </p>
            </Block>

            <Block id="objectives" index={num("objectives")} title="Objectives">
              <ol className="space-y-6">
                {project.objectives.map((o, i) => (
                  <li key={i} className="flex gap-6" data-reveal>
                    <span className="font-mono text-sm text-ember">0{i + 1}</span>
                    <p className="max-w-2xl text-lg text-bone">{o}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="role" index={num("role")} title="Role & technologies">
              <p className="max-w-2xl text-lg text-bone" data-reveal>
                {project.role}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2" data-reveal>
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line px-4 py-2 font-mono text-xs text-bone">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>

            {project.process?.length ? (
              <Block id="process" index={num("process")} title={project.processTitle ?? 'Development process'}>
                <ol className="relative">
                  <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line" aria-hidden="true">
                    <span data-line className="block h-full w-px origin-top bg-ember" />
                  </span>
                  {project.process?.map((s) => (
                    <li key={s.title} className="relative pb-12 pl-12 last:pb-0" data-reveal>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-ember bg-ink"
                      />
                      <h3 className="text-xl font-medium text-bone">{s.title}</h3>
                      <p className="mt-2 max-w-2xl leading-relaxed text-mist">{s.text}</p>
                    </li>
                  ))}
                </ol>
              </Block>
            ) : null}

            {project.challenges?.length ? (
              <Block id="challenges" index={num("challenges")} title="Challenges & solutions">
                <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2" data-reveal>
                  {project.challenges?.map((c) => (
                    <li key={c.challenge} className="bg-ink/85 p-7 backdrop-blur-sm">
                      <p className="label text-ember">Challenge</p>
                      <p className="mt-2 text-lg text-bone">{c.challenge}</p>
                      <p className="label mt-6">Solution</p>
                      <p className="mt-2 leading-relaxed text-mist">{c.solution}</p>
                    </li>
                  ))}
                </ul>
              </Block>
            ) : null}

            {project.visuals?.length ? (
              <Block id="visuals" index={num("visuals")} title="Results & figures">
                <div className="grid gap-12 md:grid-cols-2">
                  {project.visuals?.map((v) => (
                    <figure key={v.src} className={v.wide ? 'md:col-span-2' : ''}>
                      <div data-img-reveal className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]">
                        <img src={asset(v.src)} width={v.w} height={v.h} alt={v.caption} loading="lazy" className="block h-auto w-full" />
                      </div>
                      <figcaption className="mt-4 max-w-2xl text-sm text-mist" data-reveal>
                        {v.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Block>
            ) : null}

            <Block id="outcome" index={num("outcome")} title="Final outcome">
              <p className="max-w-3xl text-lg leading-relaxed text-bone" data-reveal>
                {project.outcome}
              </p>
              <div className="mt-10 flex flex-wrap gap-4" data-reveal>
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-ember px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-bone"
                  >
                    {l.label}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                ))}
              </div>
            </Block>
          </div>
        </div>
      </div>

      <section className="section-pad border-t border-line py-24">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {hasNext ? (
            <Link to={`/project/${next.slug}`} className="group">
              <p className="label">Next project</p>
              <p className="mt-3 font-sans text-3xl font-medium tracking-tight text-bone transition-colors group-hover:text-ember sm:text-5xl">
                {next.title} →
              </p>
            </Link>
          ) : (
            <p className="max-w-md text-mist">More case studies will be added here as projects are finished.</p>
          )}
          <Link
            to="/"
            state={{ scrollTo: 'contact' }}
            className="rounded-full border border-line px-6 py-3 text-sm text-bone transition-colors hover:border-ember hover:text-ember"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </motion.main>
  )
}
