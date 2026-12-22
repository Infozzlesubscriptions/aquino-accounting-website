import React from 'react'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

import { ContactForm } from './ContactForm'
import { CONTACT, LOGO_NAVY, PageKey, SERVICES, SOCIAL } from './site'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
}

export function Footer({ onNavigate }: { onNavigate?: (to: PageKey) => void }) {
  return (
    <>
    <ContactForm />
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-12 sm:gap-12 sm:px-8 sm:py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-5">
          <img src={LOGO_NAVY} alt="Aquino Accounting" className="h-14 w-auto brightness-0 invert" />
          <p className="font-serif text-xl text-cream">{CONTACT.tagline}</p>
          <p className="max-w-xs text-sm leading-relaxed text-cream/70">
            Fully remote. Serving clients all throughout the US.{' '}
            <button onClick={() => onNavigate?.('spanish')} className="underline decoration-sage underline-offset-4 hover:text-cream">Hablamos español.</button>
          </p>
          <div className="flex gap-3">
            {SOCIAL.map((s) => {
              const Icon = ICONS[s.name]
              return (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="rounded-full border border-cream/20 p-2.5 text-cream/80 transition-colors duration-150 hover:border-sage hover:text-sage"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-sage">Services</h3>
          <ul className="space-y-2.5 text-[15px]">
            {SERVICES.map((s) => (
              <li key={s.key}>
                 <button onClick={() => s.ready && onNavigate?.(s.key)} disabled={!s.ready} className="text-left text-cream/85 transition-colors duration-150 hover:text-cream disabled:cursor-not-allowed disabled:opacity-50">
                   {s.name}
                   {!s.ready && <span className="ml-2 text-xs">(coming soon)</span>}
                </button>
              </li>
            ))}
            <li><button onClick={() => onNavigate?.('spanish')} className="text-left text-cream/85 hover:text-cream">Servicios en español</button></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-sage">Contact</h3>
          <ul className="space-y-3 text-[15px] text-cream/85">
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-2.5 hover:text-cream">
                <Phone className="h-4 w-4 text-sage" /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span className="min-w-0">
                <span className="block">General inquiries</span>
                <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-cream">{CONTACT.email}</a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>
                Mailing address
                <br />
                {CONTACT.address}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-xs text-cream/60 sm:flex-row sm:justify-between sm:px-8">
          <p>© 2026 J2 LAD Inc. dba Aquino Accounting & Advising Inc</p>
          <p>Luz Aquino-Darezzi, IRS-licensed Enrolled Agent</p>
        </div>
      </div>
    </footer>
    </>
  )
}
