import { useState } from 'react'
import { motion } from 'framer-motion'
import { designSystem } from '../data/content'
import { sceneStore } from '../lib/scene-store'
import { SectionLabel, SplitHeading } from './ui'

export default function DesignSystem() {
  const [accent, setAccent] = useState(designSystem.accents[0].hex)
  const [copied, setCopied] = useState<string | null>(null)

  const pick = (hex: string) => {
    setAccent(hex)
    sceneStore.accent = hex
    document.documentElement.style.setProperty('--accent', hex)
  }

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
      window.setTimeout(() => setCopied(null), 1400)
    } catch {
      /* clipboard may be blocked; the hex stays visible anyway */
    }
  }

  return (
    <section id="design" data-scene className="section-pad relative z-10 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="03">UI/UX</SectionLabel>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SplitHeading
            text="The system behind this site"
            className="font-sans font-medium text-[clamp(2.4rem,6vw,5.6rem)] leading-[1] tracking-[-0.04em]"
          />
          <p className="max-w-md text-mist lg:ml-auto" data-reveal>
            {designSystem.intro}
          </p>
        </div>

        {/* Accent picker: a live demo, it recolours the 3D scene too */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-12" data-reveal>
          <div className="bg-ink/80 p-8 backdrop-blur-sm lg:col-span-5">
            <p className="label">Accent</p>
            <div role="radiogroup" aria-label="Accent colour" className="mt-6 grid grid-cols-2 gap-3">
              {designSystem.accents.map((a) => {
                const on = accent === a.hex
                return (
                  <button
                    key={a.hex}
                    role="radio"
                    aria-checked={on}
                    onClick={() => pick(a.hex)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      on ? 'border-bone/60 bg-slate' : 'border-line hover:border-mist'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 rounded-full"
                      style={{ background: a.hex, boxShadow: on ? `0 0 18px ${a.hex}` : 'none' }}
                    />
                    <span>
                      <span className="block text-bone">{a.name}</span>
                      <span className="block font-mono text-[0.68rem] text-mist">{a.hex}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <p className="mt-6 text-sm text-mist">Try one: the glow in the 3D scene and every highlight on the page change with it.</p>
          </div>

          <div className="bg-ink/80 p-8 backdrop-blur-sm lg:col-span-7">
            <p className="label">Neutrals · click to copy</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {designSystem.colors.map((c) => (
                <li key={c.hex}>
                  <button
                    onClick={() => copy(c.hex)}
                    className="group block w-full text-left"
                    aria-label={`Copy ${c.name} ${c.hex}`}
                  >
                    <span
                      className="block h-24 rounded-xl border border-line transition-transform duration-300 group-hover:-translate-y-1"
                      style={{ background: c.hex }}
                    />
                    <span className="mt-3 block text-sm text-bone">{c.name}</span>
                    <span className="block font-mono text-[0.68rem] text-mist">
                      {copied === c.hex ? 'copied' : c.hex}
                    </span>
                    <span className="mt-1 block text-xs text-mist/80">{c.role}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-ink/80 p-8 backdrop-blur-sm lg:col-span-12">
            <p className="label">Typography</p>
            <ul className="mt-6 grid gap-8 md:grid-cols-2">
              {designSystem.type.map((t) => (
                <motion.li
                  key={t.name}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="border-t border-line pt-6"
                >
                  <span className={`block text-7xl text-bone ${t.cls}`}>{t.sample}</span>
                  <span className="mt-4 block text-bone">{t.name}</span>
                  <span className="block text-sm text-mist">{t.role}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {designSystem.principles.map((p, i) => (
            <li key={p.title} data-reveal className="border-t border-line pt-6">
              <p className="font-mono text-xs text-ember">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-medium text-bone">{p.title}</h3>
              <p className="mt-3 max-w-sm text-mist">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
