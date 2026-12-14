import React, { useState } from 'react'
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react'

import { Header } from '../shared/site/Header'
import { Footer } from '../shared/site/Footer'
import { HeroVideo } from './components/HeroVideo'
import { Testimonials } from './components/Testimonials'
import { PageKey, SERVICES } from '../shared/site/site'

type Props = Partial<typeof args> & { onNavigate?: (to: PageKey) => void }

export default function Home(props: Props) {
  const { videoSrc, flagReviewerNames, onNavigate } = { ...args, ...props }

  return (
    <div className="min-h-full bg-cream text-ink">
      <Header current="home" onNavigate={onNavigate} />

      {/* Full-bleed video hero */}
      <HeroVideo videoSrc={videoSrc} />

      {/* What we do */}
      <section id="services" className="bg-navy text-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">What we do</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-[48px]">
                A boutique firm, by design.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-cream/80">
              A small team, custom packages, and a finance partner who knows your name.
            </p>
          </div>

          <div className="mt-12 space-y-4 lg:mt-14 lg:space-y-5">
            {[TILES.slice(0, 3), TILES.slice(3)].map((row, rowIndex) => (
              <ServiceRow key={rowIndex} row={row} rowIndex={rowIndex} onNavigate={onNavigate} />
            ))}
          </div>
          <p className="mt-11 border-t border-cream/20 pt-7 font-serif text-xl text-cream/90">
            Every engagement is a custom package, built around what you actually need.
          </p>
        </div>
      </section>

      {/* Tailored to your mission / business */}
      <section className="mx-auto max-w-[1320px] space-y-24 px-5 py-20 sm:px-8 lg:space-y-32 lg:py-28">
        <Feature
           image="/images/nonprofit-preview.jpg"
           alt="Two people reviewing financial documents together"
          title="Tailored to your mission"
          link="Nonprofit Accounting & Form 990"
          onLink={() => onNavigate?.('nonprofit')}
        >
          Education, mentoring, and youth-serving organizations are our specialty, wherever they are. Restricted funds tracked properly. A Form 990 that is a filing, not a fire drill.
        </Feature>
        <Feature
          reverse
           image="/images/business-preview.jpg"
           alt="Small business owner reviewing financial information"
          title="Tailored to your business"
           link="Bookkeeping"
           onLink={() => onNavigate?.('bookkeeping')}
           linkReady={false}
        >
          The finance partner for your business, with the same care. Books, payroll, and taxes handled by people who know your business by name.
        </Feature>
      </section>

      {/* Team */}
      <section id="team" className="bg-tan-soft px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1320px] rounded-[28px] bg-cream px-5 py-12 shadow-[0_20px_55px_rgba(22,50,74,0.07)] sm:px-10 lg:px-14 lg:py-16">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/60">The people behind the numbers</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[48px]">Meet the team</h2>
          </div>
          <ul className="mt-11 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-4">
            {TEAM.map((person, index) => <TeamCard key={person.name} person={person} index={index} />)}
          </ul>
        </div>
      </section>

      {/* Security + AI */}
      <section className="mx-auto grid max-w-[1320px] gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <Lock className="h-6 w-6 text-navy" />
          <h2 className="mt-5 font-serif text-3xl font-semibold text-navy">Your data, protected</h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            Security is led by Andrew, and it is built into how we work every day. Following IRS and FTC guidance, we maintain a written information security plan (WISP), use secure systems for every document, and treat your information like it was our own.
          </p>
        </div>
        <div className="md:border-l md:border-sage md:pl-14 lg:pl-20">
          <Sparkles className="h-6 w-6 text-navy" />
          <h2 className="mt-5 font-serif text-3xl font-semibold text-navy">How we use AI</h2>
          <p className="mt-4 leading-relaxed text-ink/80">
            We use AI tools on our own secure systems to work faster and catch more. Your information is never entered into public AI services. A person reviews everything, and AI never authorizes a payment or files anything on your behalf.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <Testimonials reviews={REVIEWS} flagNames={flagReviewerNames} />

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

function ServiceRow({ row, rowIndex, onNavigate }: { row: typeof TILES; rowIndex: number; onNavigate?: (to: PageKey) => void }) {
  const [active, setActive] = useState(-1)
  return (
    <ul
      className={`service-row service-row-${rowIndex + 1} grid gap-4 lg:gap-5`}
      data-active={active}
      onMouseLeave={() => setActive(-1)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(-1) }}
    >
      {row.map((tile, itemIndex) => (
        <ServiceCard
          key={tile.key}
          tile={tile}
          index={rowIndex * 3 + itemIndex}
          onNavigate={onNavigate}
          onMouseEnter={() => setActive(itemIndex)}
          onFocus={() => setActive(itemIndex)}
        />
      ))}
    </ul>
  )
}

function ServiceCard({ tile, index, onNavigate, onMouseEnter, onFocus }: {
  tile: typeof TILES[number]
  index: number
  onNavigate?: (to: PageKey) => void
  onMouseEnter: () => void
  onFocus: () => void
}) {
  const service = SERVICES.find((item) => item.key === tile.key)!
  const featured = tile.key === 'nonprofit'
  const content = (
    <>
      <div className="relative z-10 flex w-full items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/55 bg-navy/25 font-serif text-lg text-cream backdrop-blur-sm">{String(index + 1).padStart(2, '0')}</span>
        {service.ready && <ArrowUpRight aria-hidden="true" className="h-6 w-6 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />}
      </div>
      <div className="relative z-10 mt-auto pt-12">
        <h3 className={`font-serif font-semibold leading-[1.12] ${featured ? 'max-w-md text-[29px] sm:text-4xl' : 'text-[27px]'}`}>{tile.title}</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/85">{tile.line}</p>
        {service.ready && <span className="mt-7 inline-flex border-b border-sage pb-1 text-sm font-semibold">Explore this service</span>}
      </div>
    </>
  )
  return (
    <li onMouseEnter={onMouseEnter} onFocus={onFocus} className="service-tile relative min-w-0 min-h-[270px] overflow-hidden rounded-2xl bg-navy text-cream">
      <img src={tile.image} alt="" aria-hidden="true" className="service-tile-media pointer-events-none absolute inset-0 h-full w-full object-cover" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/75 to-navy/45" />
      {service.ready ? (
        <button onClick={() => onNavigate?.(tile.key)} className="group relative z-10 flex h-full w-full flex-col p-7 text-left sm:p-8">
          {content}
        </button>
      ) : (
        <div className="relative z-10 flex h-full flex-col p-7 sm:p-8">{content}</div>
      )}
    </li>
  )
}

function TeamCard({ person, index }: { person: typeof TEAM[number]; index: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <li className="aspect-[3/4] min-h-[280px]">
      <button
        type="button"
        aria-label={`${person.name}, ${person.role}. Flip card to ${flipped ? 'show portrait' : 'show details'}.`}
        aria-pressed={flipped}
        onClick={() => setFlipped((previous) => !previous)}
        className={`team-flip group block h-full w-full rounded-xl text-left shadow-[0_8px_25px_rgba(22,50,74,0.08)] ${flipped ? 'is-flipped' : ''}`}
      >
        <span className="team-flip-inner">
          <span className={`team-flip-face team-flip-front ${index % 2 ? 'bg-sage-soft' : 'bg-tan-soft'}`}>
            {person.photo ? (
              <img src={person.photo} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full flex-col items-center justify-center bg-[radial-gradient(circle_at_75%_20%,#f8f8f0_0%,transparent_50%),linear-gradient(145deg,#d0c0b0,#a8c0a8)] text-navy">
                <span aria-hidden="true" className="font-serif text-7xl text-navy/30 sm:text-8xl">{person.initials}</span>
              </span>
            )}
          </span>
          <span className="team-flip-face team-flip-back flex flex-col items-center justify-center bg-navy px-4 text-center text-cream sm:px-6">
            <span aria-hidden="true" className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-sage/60 font-serif text-2xl text-sage">{person.initials}</span>
            <span className="font-serif text-xl font-semibold leading-tight sm:text-2xl">{person.name}</span>
            <span className="mt-3 text-xs leading-relaxed text-cream/80 sm:text-sm">{person.role}</span>
            <span aria-hidden="true" className="mt-7 h-1 w-10 rounded-full bg-blush" />
          </span>
        </span>
      </button>
    </li>
  )
}

export const args = {
  videoSrc: '',
  flagReviewerNames: true,
}

export const argTypes = {
  videoSrc: { control: 'text' },
  flagReviewerNames: { control: 'boolean' },
}

function Feature({
  image,
  alt,
  title,
  link,
  onLink,
  linkReady = true,
  reverse,
  children,
}: {
  image: string
  alt: string
  title: string
  link: string
  onLink: () => void
  linkReady?: boolean
  reverse?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
      <div className={reverse ? 'md:order-2' : ''}>
         <img src={image} alt={alt} className="aspect-[4/3] w-full rounded-2xl border-[6px] border-tan object-cover" />
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-navy">{title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink/80">{children}</p>
         <button
           onClick={onLink}
           disabled={!linkReady}
           className="mt-7 inline-flex items-center gap-1.5 font-medium text-navy underline decoration-sage decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-navy disabled:cursor-not-allowed disabled:opacity-60"
         >
           {linkReady ? link : `${link} page in progress`} {linkReady && <ArrowUpRight className="h-4 w-4" />}
        </button>
      </div>
    </div>
  )
}

const TILES: { key: PageKey; title: string; line: string; image: string }[] = [
  { key: 'nonprofit', title: 'Nonprofit Accounting & Form 990 Preparation', line: 'Accurate tax reporting, ready for the public record.', image: '/images/service-nonprofit.jpg' },
  { key: 'tax', title: 'Tax Preparation', line: 'Planned ahead, never rushed.', image: '/images/service-tax.jpg' },
  { key: 'bookkeeping', title: 'Bookkeeping', line: 'Monthly or quarterly. Receivables, payables, and cash flow, handled.', image: '/images/service-bookkeeping.jpg' },
  { key: 'payroll', title: 'Payroll & Sales Tax', line: 'Run for you through Gusto, ADP, Paychex, or QuickBooks Payroll.', image: '/images/service-payroll.jpg' },
  { key: 'advisory', title: 'Advisory & Fractional CFO', line: 'A dedicated finance partner in your corner.', image: '/images/service-advisory.jpg' },
  { key: 'automation', title: 'Accounting Automation', line: 'Less busywork, more output.', image: '/images/service-automation.jpg' },
]

const TEAM = [
  { name: 'Luz Aquino-Darezzi', initials: 'LA', role: 'Founder, IRS-licensed Enrolled Agent', photo: '' },
  { name: 'Andrew Darezzi', initials: 'AD', role: 'Automation Solutions Lead, leads our cybersecurity', photo: '' },
  { name: 'Rebeca Lopez', initials: 'RL', role: 'Bookkeeping & Tax', photo: '' },
  { name: 'Chris Perez', initials: 'CP', role: 'Automation & Accounting Assistant', photo: '' },
]

const REVIEWS = [
  {
    name: 'Dane Washington',
    confirmed: true,
    text: 'I truly appreciate Aquino Accounting for providing us with not only great financial service, but for guiding us with some of the best financial advice. I manage two non profits and Aquino Accounting has been pivotal in helping us develop a sound financial picture for both businesses.',
  },
  {
    name: 'John Habbouch',
    confirmed: true,
    text: 'I had the pleasure of working with Luz when our company needed urgent accounting support to close the books across several of our entities. Luz was able to step in, ramp up very quickly and manage the accounting processes for the businesses with no interruptions.',
  },
  {
    name: 'Vernon Jones Jr.',
    confirmed: true,
    text: 'In all of my endeavors, from education to nonprofit work, I trust Aquino Accounting. Aquino Accounting helps me, not only with the day to day, but anticipates future needs and has me ready for critical filings, audits, and board meetings.',
  },
  {
    name: 'Victoria Polite',
    confirmed: true,
    text: 'Worked with Luz in the past, to be exact, she taught me everything I know about accounting as this was my first time working as an accountant. She was patient, helpful, but at the same time not micro-managing.',
  },
  {
    name: 'Ed Alemany',
    confirmed: true,
    text: 'Aquino Accounting has a way of turning complex data and intimidating actuals, and turning them into digestible, teachable moments. The ability to not only drive, but to guide through the intricacies of personal finance and potential future endeavors is unprecedented.',
  },
  {
    name: 'Micheal B',
    confirmed: true,
    text: 'Luz is the consummate professional. You can rely on her full heartedly for any accounting needs. She will go above and beyond for you, and when you think beyond is over, she keeps going. Just give her a shot and you will see. 5 stars all across the board.',
  },
]
