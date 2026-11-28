import { aboutContent } from '../data/content'
import { SectionLabel, SplitHeading } from './ui'

export default function About() {
  return (
    <section id="about" data-scene className="section-pad relative z-10 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="01">About</SectionLabel>

        <div className="mt-10 grid gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <SplitHeading
              text={aboutContent.statement}
              className="font-sans font-medium text-[clamp(2.2rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.04em]"
            />
            <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-mist">
              {aboutContent.body.map((p, i) => (
                <p key={i} data-reveal>
                  {p}
                </p>
              ))}
            </div>

            <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" data-reveal>
              {aboutContent.principles.map((p) => (
                <li key={p.title} className="bg-ink/80 p-6 backdrop-blur-sm">
                  <h3 className="font-medium text-bone">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* The 3D scene sits on this side, so it is kept clear of text. */}
          <div className="flex items-end lg:justify-end">
            <div className="w-full max-w-md" data-reveal>
              <p className="label mb-5">{aboutContent.statsCaption}</p>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {aboutContent.stats.map((s) => (
                  <div key={s.label} className="flex flex-col bg-ink/80 p-6 backdrop-blur-sm">
                    <dt className="order-2 mt-2 text-sm text-mist">{s.label}</dt>
                    <dd className="font-sans text-5xl font-semibold tracking-tight text-bone">
                      {s.count !== undefined ? (
                        <span data-count={s.count}>{s.count.toLocaleString('en-US')}</span>
                      ) : (
                        s.display
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
