import { timeline } from '../data/content'
import { SectionLabel, SplitHeading } from './ui'

export default function Experience() {
  return (
    <section id="experience" data-scene className="section-pad relative z-10 py-32 sm:py-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="05">Experience</SectionLabel>
        <SplitHeading
          text="Path so far"
          className="mt-8 font-sans font-medium text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.04em]"
        />

        <ol className="relative mt-24 max-w-3xl lg:ml-auto lg:mr-[6%]">
          <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line" aria-hidden="true">
            <span data-line className="block h-full w-px origin-top bg-ember" />
          </span>
          {timeline.map((t) => (
            <li key={t.title} className="relative pb-20 pl-12 last:pb-0" data-reveal>
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-ember bg-ink"
              />
              <p className="label flex flex-wrap items-center gap-x-4">
                <span className="text-ember">{t.period}</span>
                <span>{t.tag}</span>
              </p>
              <h3 className="mt-3 text-2xl font-medium text-bone sm:text-3xl">{t.title}</h3>
              <p className="mt-1 text-mist">{t.place}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-mist">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
