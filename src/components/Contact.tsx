import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Reveal, Section } from './ui'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'
import { profile } from '../data'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'LinkedIn', value: 'linkedin.com/in/sohan-roy-7578372a1', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', value: 'github.com/sohanroy1234', href: profile.github, Icon: GithubIcon },
]

const field =
  'w-full rounded-2xl border border-line bg-paper2/60 px-4 py-3 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-card'

export default function Contact() {
  const [hover, setHover] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '')
    const from = String(f.get('email') ?? '')
    const msg = String(f.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${msg}\n\nFrom: ${name} (${from})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <Section
      id="contact"
      title="Let’s talk"
      lede="I am open to internships and graduate roles in software development. Email is the quickest way to reach me."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
        <ul className="space-y-2" onMouseLeave={() => setHover(null)}>
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer noopener"
                onMouseEnter={() => setHover(label)}
                onFocus={() => setHover(label)}
                className="relative flex items-center gap-4 rounded-2xl px-5 py-4"
              >
                {hover === label && (
                  <motion.span
                    layoutId="contact-hover"
                    className="absolute inset-0 rounded-2xl border border-brand/30 bg-brand/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-onbrand">
                  <Icon />
                </span>
                <span className="relative min-w-0">
                  <span className="block text-lg font-semibold">{label}</span>
                  <span className="block truncate text-muted">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        </Reveal>

        <Reveal delay={0.12}>
        <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Your name</label>
            <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Your email</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message</label>
            <textarea id="message" name="message" required rows={5} className={field} placeholder="Tell me what you are working on" />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-onbrand shadow-[0_10px_30px_-10px_var(--brand)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            Open email with my message
          </button>
          <p className="text-sm text-muted" role="status">
            {sent
              ? `Your email app should be opening. If nothing happens, write to ${profile.email}.`
              : 'This opens your email app with the message filled in.'}
          </p>
        </form>
        </Reveal>
      </div>
    </Section>
  )
}
