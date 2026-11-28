import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../data/content'
import { Cta, Magnetic, SectionLabel, SplitHeading } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // Honeypot: real visitors never fill this in.
    if (data.get('company')) return

    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const next: Record<string, string> = {}
    if (name.length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.'
    if (message.length < 10) next.message = 'Tell me a little more (10+ characters).'
    setErrors(next)
    if (Object.keys(next).length) return

    if (profile.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        })
        if (!res.ok) throw new Error('bad response')
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }

    // No endpoint configured: open the visitor's mail app with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  const field =
    'w-full border-b border-line bg-transparent py-3 text-bone placeholder:text-mist/60 transition-colors focus:border-ember focus:outline-none'

  return (
    <section id="contact" data-scene className="section-pad relative z-10 pb-16 pt-32 sm:pt-44">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="06">Contact</SectionLabel>
        <SplitHeading
          text="Have a project or idea in mind?"
          className="mt-8 max-w-5xl font-sans font-medium text-[clamp(2.4rem,7vw,6.4rem)] leading-[1] tracking-[-0.04em]"
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div data-reveal>
            <p className="max-w-md text-lg text-mist">
              The quickest way to reach me is email. I read everything and reply as soon as I can.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block break-all font-sans text-[clamp(1.4rem,3vw,2.4rem)] font-medium text-bone underline decoration-line decoration-2 underline-offset-8 transition-colors hover:text-ember hover:decoration-ember"
            >
              {profile.email}
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <Cta href={profile.links.linkedin} external>
                  LinkedIn
                </Cta>
              </Magnetic>
              <Magnetic>
                <Cta href={profile.links.github} external>
                  GitHub
                </Cta>
              </Magnetic>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-8" data-reveal aria-describedby="form-status">
            <div className="hidden" aria-hidden="true">
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" name="name" autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} />
              {errors.name && <p className="mt-2 text-sm text-ember">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!errors.email} />
              {errors.email && <p className="mt-2 text-sm text-ember">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="label">Message</label>
              <textarea id="message" name="message" rows={4} className={field + ' resize-none'} placeholder="What would you like to talk about?" aria-invalid={!!errors.message} />
              {errors.message && <p className="mt-2 text-sm text-ember">{errors.message}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <Cta type="submit" variant="solid" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </Cta>
              </Magnetic>
              <p id="form-status" role="status" className="text-sm text-mist">
                {status === 'sent' && 'Thanks, your message was sent.'}
                {status === 'error' && 'Something went wrong. Please email me directly.'}
                {status === 'mailto' && 'Your mail app should open with the message ready to send.'}
              </p>
            </div>
          </form>
        </div>

        <footer className="mt-32 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="label">© {new Date().getFullYear()} {profile.name}</p>
          <p className="label">{profile.school} · {profile.location}</p>
        </footer>
      </div>
    </section>
  )
}
