import React from 'react'

import { CONTACT, SERVICES } from './site'

const fieldClass = 'w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-navy outline-none transition-colors placeholder:text-navy/40 focus:border-navy focus:ring-2 focus:ring-sage/40'

export function ContactForm() {
  const openEmailDraft = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()
    const service = String(fields.get('service') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    const subject = `Website inquiry${service ? ` — ${service}` : ''}`
    const body = `Name: ${name}\nEmail: ${email}${service ? `\nService: ${service}` : ''}\n\nMessage:\n${message}`

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden bg-cream px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-56 -top-56 -z-10 h-[600px] w-[600px] rounded-full bg-sage/10" />
      <div className="mx-auto grid max-w-[1320px] gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/65">Get in touch</p>
          <h2 id="contact-heading" className="mt-4 font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[48px]">
            Let's start a conversation.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            Tell us a little about what you need, and we'll take it from there.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ink/70 sm:mt-8">
            Please don't include tax IDs, account numbers, or other sensitive information in your message.
          </p>
          <p className="mt-6 text-[15px] text-ink/80 sm:mt-8">
            Prefer to reach out directly?{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-semibold text-navy underline decoration-sage underline-offset-4">{CONTACT.email}</a>
          </p>
        </div>
        <form onSubmit={openEmailDraft} className="rounded-[28px] border border-navy/10 bg-white/85 p-6 shadow-[0_16px_40px_rgba(22,50,74,0.06)] sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <label className="block text-sm font-semibold text-navy">
              Name <span aria-hidden="true">*</span>
              <input required name="name" autoComplete="name" className={`mt-2 ${fieldClass}`} />
            </label>
            <label className="block text-sm font-semibold text-navy">
              Email <span aria-hidden="true">*</span>
              <input required type="email" name="email" autoComplete="email" className={`mt-2 ${fieldClass}`} />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-navy sm:mt-6">
            What can we help with?
            <select name="service" defaultValue="" className={`mt-2 ${fieldClass}`}>
              <option value="">Select a service (optional)</option>
              {SERVICES.map((service) => <option key={service.key} value={service.name}>{service.name}</option>)}
              <option value="Something else">Something else</option>
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold text-navy sm:mt-6">
            Message <span aria-hidden="true">*</span>
            <textarea required name="message" rows={4} className={`mt-2 resize-y ${fieldClass}`} placeholder="How can we help?" />
          </label>
          <button type="submit" className="mx-auto mt-7 block min-h-12 w-full max-w-[360px] rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-navy/85 lg:mx-0 lg:w-auto">
            Open email draft
          </button>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">
            This opens your email app with your message filled in. Nothing is sent until you send the email.
          </p>
        </form>
      </div>
    </section>
  )
}
