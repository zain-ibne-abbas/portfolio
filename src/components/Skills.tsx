import { useState } from 'react'
import { skillGroups } from '../data/content'
import { SectionLabel, SplitHeading } from './ui'

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null)
  const note = skillGroups.flatMap((g) => g.items).find((i) => i.name === hovered)?.note

  return (
    <section id="skills" data-scene className="section-pad relative z-10 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="04">Skills</SectionLabel>
        <SplitHeading
          text="What I work with"
          className="mt-8 font-sans font-medium text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.04em]"
        />
        <p className="mt-6 max-w-md text-mist" data-reveal>
          Only tools I have used in real work. Hover one to see where.
        </p>

        <div className="mt-20 divide-y divide-line border-y border-line lg:max-w-[62%]">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-4 py-8 md:grid-cols-[11rem_1fr]" data-reveal>
              <h3 className="label pt-3">{group.title}</h3>
              <ul className="flex flex-wrap gap-x-7 gap-y-1" onMouseLeave={() => setHovered(null)}>
                {group.items.map((item) => {
                  const dim = hovered !== null && hovered !== item.name
                  return (
                    <li key={item.name}>
                      <button
                        onMouseEnter={() => setHovered(item.name)}
                        onFocus={() => setHovered(item.name)}
                        onBlur={() => setHovered(null)}
                        className={`font-sans text-[clamp(1.6rem,3vw,2.6rem)] font-medium tracking-tight transition-all duration-300 ${
                          hovered === item.name ? 'text-ember' : dim ? 'text-mist/40' : 'text-bone'
                        }`}
                      >
                        {item.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <p
          className="label mt-8 h-5 text-ember transition-opacity duration-300 lg:max-w-[62%]"
          aria-live="polite"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          {hovered ? (note ? `${hovered} → ${note}` : hovered) : ''}
        </p>
      </div>
    </section>
  )
}
