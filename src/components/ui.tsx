import { useRef } from 'react'
import type { ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { Variants } from 'framer-motion'

/** Wraps a child so it is gently pulled toward the pointer. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 })
  const reduce = useReducedMotion()

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

type CtaProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'ghost'
  external?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
}

/** Pill button / link with an arrow that slides on hover. */
export function Cta({ children, href, onClick, variant = 'ghost', external, type = 'button', disabled }: CtaProps) {
  const base =
    'group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 disabled:opacity-50 '
  const styles =
    variant === 'solid'
      ? 'bg-ember text-ink hover:bg-bone'
      : 'border border-line text-bone hover:border-ember hover:text-ember'
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  )
  if (href) {
    return (
      <a
        href={href}
        className={base + styles}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base + styles}>
      {inner}
    </button>
  )
}

const wordVariants: Variants = {
  hidden: { y: '110%' },
  show: (i: number) => ({
    y: '0%',
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.055 },
  }),
}

/** Headline whose words rise out of a mask. Runs on scroll-in, or when `active` flips true. */
export function SplitHeading({
  text,
  as = 'h2',
  className = '',
  active,
  delay = 0,
}: {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'span'
  className?: string
  active?: boolean
  delay?: number
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const Tag =
    as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : as === 'span' ? motion.span : motion.h2
  const decorative = as === 'span'
  const trigger =
    active === undefined
      ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
      : { initial: 'hidden', animate: active ? 'show' : 'hidden' }

  return (
    <Tag
      {...(decorative ? { 'aria-hidden': true } : { 'aria-label': text })}
      className={className} {...(reduce ? { initial: 'show', animate: 'show' } : trigger)}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" variants={wordVariants} custom={i + delay}>
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label flex items-center gap-4" data-reveal>
      <span className="text-ember">{index}</span>
      <span className="h-px w-10 bg-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
