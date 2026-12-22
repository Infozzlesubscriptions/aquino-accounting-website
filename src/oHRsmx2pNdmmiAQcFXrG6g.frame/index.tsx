import React, { useState } from 'react'
import { ChevronDown, Star } from 'lucide-react'

import { Header } from '../shared/site/Header'
import { Footer } from '../shared/site/Footer'
import { LetsChat } from '../shared/site/LetsChat'
import { PageKey } from '../shared/site/site'

type Props = Partial<typeof args> & { onNavigate?: (to: PageKey) => void }

export default function NonprofitForm990(props: Props) {
  const { showPhoto, onNavigate } = { ...args, ...props }
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <div className="min-h-full bg-cream text-ink">
      <Header current="nonprofit" onNavigate={onNavigate} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 -top-48 -z-10 h-[520px] w-[520px] rounded-full bg-sage/15" />
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
          <div>
            <p className="text-[15px] font-semibold text-navy/70">
              Nonprofit Accounting and Form 990 Preparation
            </p>
            <h1 className="mt-4 font-serif text-[42px] font-semibold leading-[1.06] tracking-tight text-navy sm:text-[56px]">
              The financial storytellers behind your mission's work.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/80">
              We serve nonprofits across many sectors, all throughout the US. Education, mentoring, and youth services are where we do most of our work, and organizations in other sectors are just as welcome here. One team runs your full accounting cycle, from the daily transactions to the annual filing, so your books stay clean all year and filing season is simple.
            </p>
          </div>
          {showPhoto && (
            <img
              src="/images/nonprofit-form-990-workspace.png"
              alt="Accountant working with a calculator and Form 990 on a laptop"
              className="aspect-[4/3] w-full rounded-2xl border-[6px] border-tan object-cover"
            />
          )}
        </div>
      </section>

      {/* What we handle */}
      <section className="border-t border-navy/10 bg-white/60">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[44px]">
              What we handle, start to finish
            </h2>
          </div>

          <ol className="border-t border-navy/15 lg:hidden">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="border-b border-navy/15">
                <button
                  type="button"
                  aria-expanded={activeService === i}
                  aria-controls={`service-detail-${i}`}
                  onClick={() => setActiveService(activeService === i ? null : i)}
                  className="flex w-full items-start gap-3 py-4 text-left text-navy"
                >
                  <span className="w-8 shrink-0 pt-0.5 font-serif text-base text-[#718a70]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1 text-base font-semibold leading-snug">{s.title}</span>
                  <ChevronDown aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 transition-transform ${activeService === i ? 'rotate-180' : ''}`} />
                </button>
                <div id={`service-detail-${i}`} hidden={activeService !== i} className="pb-5 pl-11 pr-4">
                  {s.strength && <span className="mb-2 inline-block rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-medium text-navy">A real strength of ours</span>}
                  <p className="leading-relaxed text-ink/80">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ol className="hidden border-t border-navy/15 lg:block">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-navy/15 py-6 sm:grid-cols-[3rem_1fr]">
                <span className="pt-0.5 font-serif text-lg text-sage">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold text-navy">
                    {s.title}
                    {s.strength && (
                      <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-medium text-navy">A real strength of ours</span>
                    )}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-ink/80">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bundle */}
      <section className="relative isolate overflow-hidden bg-sage-soft">
        <div aria-hidden="true" className="pointer-events-none absolute -left-52 -top-48 -z-10 h-[500px] w-[500px] rounded-full border-[90px] border-cream/65" />
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 lg:py-20">
          <p className="font-serif text-3xl font-semibold text-navy sm:text-4xl">Bundle it, or start with one piece.</p>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
            Every service above can stand on its own or come together in one package. Plenty of organizations start with a single need, like audit prep or a financial review, and add the rest as they grow.
          </p>
        </div>
      </section>

      {/* Who + How */}
      <section className="mx-auto grid max-w-[1320px] gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-navy">Who this is for</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Small and midsize nonprofits that have outgrown a volunteer treasurer or a spreadsheet, and want a finance partner who understands grants, boards, and compliance, without hiring a full-time accountant.
          </p>
        </div>
        <div className="md:border-l md:border-sage md:pl-14 lg:pl-20">
          <h2 className="font-serif text-3xl font-semibold text-navy">How it starts</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Book a discovery call. We look at where your books stand, your filing deadlines, and what your board and funders need. Then we put together a custom plan for your organization before we start.
          </p>
        </div>
      </section>

      {/* Nonprofit client testimonials */}
      <section aria-labelledby="nonprofit-reviews-heading" className="border-y border-navy/10 bg-white/60">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
          <h2 id="nonprofit-reviews-heading" className="text-center font-serif text-3xl font-semibold text-navy sm:text-4xl">
            What nonprofit clients say
          </h2>
          <figure className="mx-auto mt-10 max-w-4xl text-center">
            <div className="flex justify-center gap-1 text-blush" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((index) => <Star key={index} aria-hidden="true" className="h-5 w-5 fill-current" />)}
            </div>
            <blockquote className="mt-6 font-serif text-xl italic leading-relaxed text-navy sm:text-[27px]">
              “In all of my endeavors, from education to nonprofit work, I trust Aquino Accounting. Aquino Accounting helps me, not only with the day to day, but anticipates future needs and has me ready for critical filings, audits, and board meetings.”
            </blockquote>
            <figcaption className="mt-6 text-sm leading-relaxed text-ink/70 sm:text-base">
              Vernon Jones Jr. · FaithBridge · Nonprofit · Google Reviews
            </figcaption>
          </figure>
          <figure className="mx-auto mt-10 max-w-2xl rounded-2xl border border-navy/10 bg-cream p-6 sm:p-8">
            <blockquote className="font-serif text-lg italic leading-relaxed text-navy sm:text-xl">
              “Aquino Accounting has been pivotal in helping us develop a sound financial picture for both businesses.”
            </blockquote>
            <figcaption className="mt-4 text-sm leading-relaxed text-ink/70">
              Dane Washington · Kids Above Everything and Park Hill Pirates · Nonprofit · Google Reviews
            </figcaption>
          </figure>
          <p className="mt-10 text-center text-sm font-semibold leading-relaxed text-navy sm:text-base">
            Detail-oriented · Explains it clearly · Responsive · In your corner
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8">
        <div className="flex flex-col items-start gap-8 rounded-3xl bg-tan-soft p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-tan bg-cream font-serif text-xl text-navy">
              LA
            </div>
            <p className="max-w-md text-lg leading-snug text-navy">
              Led by Luz Aquino-Darezzi, IRS-licensed Enrolled Agent.{' '}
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

export const args = {
  showPhoto: true,
}

export const argTypes = {
  showPhoto: { control: 'boolean' },
}

const SERVICES: { title: string; body: string; strength?: boolean }[] = [
  { title: 'Bookkeeping, done right every month.', body: 'Donations, grants, and expenses recorded as they happen, with fund and grant tracking so restricted money stays restricted and every funder can see where their dollars went.' },
  { title: 'Bank reconciliations.', body: 'Every account tied out monthly, so your balances are never a guess.' },
  { title: 'Accounts payable.', body: 'Bills tracked and paid on time, with approvals documented.' },
  { title: 'Accounts receivable.', body: 'Pledges, grants, and invoices followed up until the money lands.' },
  { title: 'Payroll services.', body: 'Staff paid correctly and on time through our provider partners, with the filings handled.' },
  { title: 'Financial reporting.', body: 'Clear statements your board can actually read, ready for every meeting.' },
  { title: 'Cash flow and budget versus actuals.', body: 'You see what is coming before it arrives, and where you stand against the budget you set.' },
  { title: 'Financial review and QuickBooks cleanup.', body: 'We review and clean up your QuickBooks, correct the balances, and tie out bank reconciliations so your books are accurate and ready for reporting. Often the right first step before a grant application or a new fiscal year.' },
  { title: 'Audit prep.', strength: true, body: 'We organize your books and records ahead of the audit and prepare the workpapers, support, and documentation auditors request, so the audit can go smoothly. We prepare you for the audit; we do not perform audits or issue audit opinions.' },
  { title: 'US GAAP-compliant financial statements.', body: 'Prepared the way funders, lenders, and auditors expect to see them.' },
  { title: 'Tax and compliance throughout the year.', body: 'We monitor compliance as we work in your books and raise issues when we find them, not at year end. We prepare and file the annual Form 990, 990-EZ, or 990-N, handle state charitable registration renewals, and prepare vendor 1099s on time.' },
]
