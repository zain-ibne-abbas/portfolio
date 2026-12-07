import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { moreProjects, profile, projects } from '../data/content'
import type { Project } from '../data/content'
import { asset } from '../lib/device'
import { SectionLabel, SplitHeading } from './ui'

/** Card shown for projects without a screenshot: index, title, and stack on a warm-lit surface. */
function TypeCard({ project }: { project: Project }) {
  return (
    <div
      className="relative flex aspect-[16/10] flex-col justify-between p-8 sm:p-10"
      style={{
        background:
          'radial-gradient(70% 80% at 85% 0%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 70%), #121417',
      }}
    >
      <p className="font-mono text-sm text-ember">{project.index}</p>
      <div>
        <p className="font-sans text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-bone">
          {project.title}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((t) => (
            <li key={t} className="rounded-full border border-line/80 bg-ink/40 px-3 py-1 font-mono text-[0.68rem] text-mist">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** The figure sits on a "paper plate" that tilts toward the pointer. */
function TiltPlate({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 })

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div style={{ perspective: 1200 }} onPointerMove={onMove} onPointerLeave={reset} ref={ref}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative"
      >
        <div
          className="absolute -inset-3 rounded-[1.6rem] border border-line bg-coal/70 backdrop-blur-sm"
          style={{ transform: 'translateZ(-30px)' }}
          aria-hidden="true"
        />
        <div
          data-img-reveal
          className={`relative overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ${
            project.cover ? 'bg-white' : 'border border-line bg-coal'
          }`}
          style={{ transform: 'translateZ(20px)' }}
        >
          {project.cover ? (
            <img
              src={asset(project.cover.src)}
              width={project.cover.w}
              height={project.cover.h}
              alt={project.cover.alt}
              loading="lazy"
              style={{ aspectRatio: Math.max(project.cover.w / project.cover.h, 1200 / 690) }}
              className="block h-auto w-full object-contain"
            />
          ) : (
            <TypeCard project={project} />
          )}
        </div>
        <p
          className="label absolute -bottom-9 left-0"
          style={{ transform: 'translateZ(30px)' }}
        >
          {project.cover ? project.cover.caption ?? 'Figure from the paper' : project.kind}
        </p>
      </motion.div>
    </div>
  )
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`} data-parallax="18">
        <Link
          to={`/project/${project.slug}`}
          aria-label={`Open case study: ${project.title}`}
          className="block"
        >
          <TiltPlate project={project} />
        </Link>
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''} ${flip ? '' : 'lg:pl-8'}`}>
        <p className="label flex items-center gap-4" data-reveal>
          <span className="text-ember">{project.index}</span>
          <span>{project.kind}</span>
        </p>
        <h3
          className="mt-5 font-sans text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1] tracking-[-0.02em]"
          data-reveal
        >
          {project.title}
        </h3>
        <p className="mt-5 max-w-md text-mist" data-reveal>
          {project.tagline}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" data-reveal>
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-mist">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-10" data-reveal>
          <Link
            to={`/project/${project.slug}`}
            className="group inline-flex items-center gap-4 border-b border-bone/30 pb-2 text-bone transition-colors hover:border-ember hover:text-ember"
          >
            Read the case study
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" data-scene className="section-pad relative z-10 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="02">Projects</SectionLabel>
        <SplitHeading
          text="Selected work"
          className="mt-8 font-sans font-medium text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.04em]"
        />

        <div className="mt-24 space-y-40">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-40">
          <p className="label" data-reveal>
            Also built
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {moreProjects.map((m) => {
              const inner = (
                <>
                  <span className="font-sans text-xl font-medium tracking-tight text-bone transition-colors group-hover:text-ember sm:text-2xl">
                    {m.title}
                  </span>
                  <span className="max-w-xl text-sm text-mist">{m.text}</span>
                  <span className="flex flex-wrap items-center gap-2">
                    {m.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-mist">
                        {t}
                      </span>
                    ))}
                    {m.href && (
                      <span aria-hidden="true" className="ml-2 text-bone transition-transform duration-300 group-hover:translate-x-1">
                        ↗
                      </span>
                    )}
                  </span>
                </>
              )
              const cls = 'group grid gap-3 py-7 md:grid-cols-[1.1fr_1.3fr_1fr] md:items-center md:gap-8'
              return (
                <li key={m.title} data-reveal>
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center" data-reveal>
          <p className="max-w-md text-mist">
            More experiments and course work live on GitHub. New case studies are added here as they are finished.
          </p>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 text-bone transition-colors hover:text-ember"
          >
            All repositories
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
