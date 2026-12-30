import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { Footer } from './Footer'
import { Header } from './Header'
import { LetsChat } from './LetsChat'
import type { PageKey } from './site'
import type { ServicePageContent } from './servicePages'

export function ServicePage({ pageKey, content, onNavigate }: {
  pageKey: PageKey
  content: ServicePageContent
  onNavigate?: (to: PageKey) => void
}) {
  const [activeService, setActiveService] = useState<number | null>(null)
  const spanish = content.spanish

  return (
    <div className="min-h-full bg-cream text-ink" lang={spanish ? 'es' : 'en'}>
      <Header current={pageKey} onNavigate={onNavigate} />

      {/* Hero follows the existing nonprofit service page. */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 -top-48 -z-10 h-[520px] w-[520px] rounded-full bg-sage/15" />
        <div className={`mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:gap-16 lg:pb-28 lg:pt-20 ${content.image ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
          <div>
            <p className="text-[15px] font-semibold text-navy/70">{content.label}</p>
            <h1 className="mt-4 font-serif text-[42px] font-semibold leading-[1.06] tracking-tight text-navy sm:text-[56px]">
              {content.headline}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/80">{content.introduction}</p>
          </div>
          {content.image && (
            <img src={content.image} alt={content.imageAlt ?? ''} className={`aspect-[4/3] w-full rounded-2xl border-[6px] border-tan object-cover ${pageKey === 'tax' ? 'object-[center_70%]' : pageKey === 'spanish' ? 'object-top' : ''}`} />
          )}
        </div>
      </section>

      <section className="border-t border-navy/10 bg-white/60">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[44px]">
              {content.sectionTitle ?? 'What we handle, start to finish'}
            </h2>
          </div>

          <ol className="border-t border-navy/15 lg:hidden">
            {content.services.map((service, index) => (
              <li key={service.title} className="border-b border-navy/15">
                <button
                  type="button"
                  aria-expanded={activeService === index}
                  aria-controls={`service-detail-${index}`}
                  onClick={() => setActiveService(activeService === index ? null : index)}
                  className="flex w-full items-start gap-3 py-4 text-left text-navy"
                >
                  <span className="w-8 shrink-0 pt-0.5 font-serif text-base text-[#718a70]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1 text-base font-semibold leading-snug">{service.title}</span>
                  <ChevronDown aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 transition-transform ${activeService === index ? 'rotate-180' : ''}`} />
                </button>
                <div id={`service-detail-${index}`} hidden={activeService !== index} className="pb-5 pl-11 pr-4">
                  <p className="leading-relaxed text-ink/80">{service.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ol className="hidden border-t border-navy/15 lg:block">
            {content.services.map((service, index) => (
              <li key={service.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-navy/15 py-6 sm:grid-cols-[3rem_1fr]">
                <span className="pt-0.5 font-serif text-lg text-sage">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-lg font-semibold text-navy">{service.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink/80">{service.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {content.bundle && (
        <section className="relative isolate overflow-hidden bg-sage-soft">
          <div aria-hidden="true" className="pointer-events-none absolute -left-52 -top-48 -z-10 h-[500px] w-[500px] rounded-full border-[90px] border-cream/65" />
          <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">{content.bundle.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">{content.bundle.body}</p>
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-[1320px] gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-navy">{spanish ? 'Para quién es' : 'Who this is for'}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{content.who}</p>
        </div>
        <div className="md:border-l md:border-sage md:pl-14 lg:pl-20">
          <h2 className="font-serif text-3xl font-semibold text-navy">{spanish ? 'Cómo empezamos' : 'How it starts'}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{content.how}</p>
        </div>
      </section>

      {content.quotes && (
        <section aria-label={spanish ? 'Opiniones de clientes' : 'Client reviews'} className="bg-sage-soft/55">
          <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20">
            <h2 className="font-serif text-3xl font-semibold text-navy">{spanish ? 'Lo que dicen nuestros clientes' : 'What clients say'}</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {content.quotes.map((quote) => (
                <figure key={quote.name} className="rounded-2xl border border-navy/10 bg-cream p-6 sm:p-8">
                  <blockquote className="text-lg leading-relaxed text-ink/85">“{quote.text}”</blockquote>
                  <figcaption className="mt-5 text-sm font-semibold text-navy">{quote.name} · Google Reviews</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1320px] px-5 pb-24 pt-16 sm:px-8">
        <div className="flex flex-col items-start gap-8 rounded-3xl bg-tan-soft p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-tan bg-cream font-serif text-xl text-navy">LA</div>
            <p className="max-w-md text-lg leading-snug text-navy">
              {spanish ? 'Dirigido por Luz Aquino-Darezzi, Enrolled Agent autorizada por el IRS.' : 'Led by Luz Aquino-Darezzi, IRS-licensed Enrolled Agent.'}{' '}
              <span className="whitespace-nowrap font-semibold">Hablamos español.</span>
            </p>
          </div>
          <LetsChat size="lg" className="w-full max-w-[360px] justify-center self-center lg:w-auto lg:self-auto" />
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
