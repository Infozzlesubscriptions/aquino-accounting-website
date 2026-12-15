import React, { useRef, useState } from 'react'
import { ArrowUpRight, Lock, Pause, Play } from 'lucide-react'

import { Header } from '../shared/site/Header'
import { Footer } from '../shared/site/Footer'
import { HeroVideo } from './components/HeroVideo'
import { Testimonials } from './components/Testimonials'
import { PageKey, SERVICES } from '../shared/site/site'

type Props = Partial<typeof args> & { onNavigate?: (to: PageKey) => void }

export default function Home(props: Props) {
  const { videoSrc, flagReviewerNames, onNavigate } = { ...args, ...props }
  const luzVideoRef = useRef<HTMLVideoElement>(null)
  const [luzVideoPlaying, setLuzVideoPlaying] = useState(false)
  const toggleLuzVideo = () => {
    const video = luzVideoRef.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }
  const seekLuzVideo = (seconds: number) => {
    const video = luzVideoRef.current
    if (!video) return
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + seconds))
  }

  return (
    <div className="min-h-full bg-cream text-ink">
      <Header current="home" onNavigate={onNavigate} />

      {/* Full-bleed video hero */}
      <HeroVideo videoSrc={videoSrc} />

      {/* About Luz */}
      <section id="about" aria-labelledby="about-heading" className="relative isolate overflow-clip bg-cream px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -right-56 -top-48 -z-10 h-[560px] w-[560px] rounded-full bg-sage/10" />
        <div className="mx-auto max-w-[1320px]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/65">About the founder</p>
          <div className="mt-7 grid items-start gap-7 sm:mt-10 sm:gap-10 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative mx-auto max-w-[550px]">
                <video
                  ref={luzVideoRef}
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/luz-aquino-darezzi.png"
                  aria-label="Meet Luz Aquino-Darezzi"
                  src="/videos/aquino-accounting-luz.mp4"
                  onPlay={() => setLuzVideoPlaying(true)}
                  onPause={() => setLuzVideoPlaying(false)}
                  className="h-auto w-full rounded-[28px]"
                />
                {!luzVideoPlaying && (
                  <button
                    type="button"
                    aria-label="Play Luz's introduction video"
                    onClick={toggleLuzVideo}
                    className="absolute left-1/2 top-[45%] flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-navy/45 text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blush"
                  >
                    <Play aria-hidden="true" className="ml-1 h-8 w-8 fill-current" />
                  </button>
                )}
                <div className="absolute bottom-14 left-1/2 flex -translate-x-1/2 items-center gap-4 text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.85)]">
                  <button type="button" onClick={() => seekLuzVideo(-10)} aria-label="Rewind 10 seconds" className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <SkipTenIcon direction="back" />
                  </button>
                  <button type="button" onClick={toggleLuzVideo} aria-label={luzVideoPlaying ? 'Pause video' : 'Play video'} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm transition-colors hover:bg-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    {luzVideoPlaying ? <Pause aria-hidden="true" className="h-6 w-6 fill-current" /> : <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />}
                  </button>
                  <button type="button" onClick={() => seekLuzVideo(10)} aria-label="Forward 10 seconds" className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <SkipTenIcon direction="forward" />
                  </button>
                </div>
              </div>
            </div>
            <div>
              <h2 id="about-heading" className="font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[48px]">Meet your accountant</h2>
              <div className="mt-5 max-w-[50ch] space-y-4 text-[16px] leading-[1.7] text-ink/85 sm:mt-6 sm:space-y-5 sm:text-[17px] sm:leading-[1.85]">
                <p>Hi, I’m Luz Aquino-Darezzi, owner of Aquino Accounting &amp; Advising Inc and an IRS-Licensed Enrolled Agent. We are a small boutique, family-led accounting and tax firm serving individuals, small businesses and nonprofit organizations.</p>
                <p>As a business owner myself, I understand how much you juggle, and how valuable it is to have someone you trust helping you make sense of the numbers. I built this firm to offer thoughtful, personalized support that goes beyond completing reports and filing returns.</p>
                <p>Our small team brings a collaborative, relationship-focused approach to individual and business tax preparation, bookkeeping and financial advisory services. We don’t just crunch the numbers; we become your trusted financial partner!</p>
                <p>To us, being a boutique firm means taking the time to understand your situation, explaining things clearly, and helping you feel comfortable asking questions. Whether you’re preparing your personal taxes, growing a business, or managing a nonprofit, we want you to feel supported, not overwhelmed.</p>
                <p>Our goal is simple: to help you stay organized and compliant, understand your finances, and move forward with greater confidence.</p>
                <p className="font-semibold text-navy">Let’s talk about how we can support you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team: portraits will be added once real photos are supplied. */}
      <section id="team" aria-labelledby="team-heading" className="relative isolate overflow-hidden bg-navy px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -right-56 -top-56 -z-10 h-[560px] w-[560px] rounded-full bg-sage/10" />
        <div className="mx-auto max-w-[1320px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">The people behind the numbers</p>
            <h2 id="team-heading" className="mt-4 font-serif text-4xl font-semibold tracking-tight text-cream sm:text-[48px]">Meet the team</h2>
          </div>
          <p className="mt-6 text-center text-sm text-cream/75 lg:hidden">Swipe to meet the team →</p>
          <ul aria-label="Team members, scroll horizontally" tabIndex={0} className="horizontal-cards mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 touch-pan-x lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
            {TEAM.map((person) => (
              <li key={person.name} className="flex min-h-[220px] shrink-0 basis-[82%] snap-start flex-col items-center justify-center rounded-[28px] border border-navy/10 bg-cream px-6 py-6 text-center shadow-[0_16px_34px_rgba(22,50,74,0.06)] sm:basis-[45%] lg:min-h-[250px] lg:shrink lg:basis-auto lg:py-10">
                <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-soft font-serif text-xl font-semibold text-navy">{person.initials}</span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-navy lg:mt-6">{person.name}</h3>
                <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-ink/70">{person.role}</p>
                <span aria-hidden="true" className="mt-4 h-[3px] w-10 rounded-full bg-sage lg:mt-6" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do */}
      <section id="services" className="relative isolate overflow-hidden bg-[#f8f6ef] text-navy">
        <div aria-hidden="true" className="pointer-events-none absolute -right-56 -top-56 -z-10 h-[620px] w-[620px] rounded-full border-[120px] border-sage/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-64 -z-10 h-[560px] w-[560px] rounded-full bg-sage/10" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/65">What we do</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-[48px]">
                A boutique firm, by design.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-ink/80">
              A small team, custom packages, and a finance partner who knows your name.
            </p>
          </div>

          <div className="mt-12 lg:hidden">
            <p className="mb-4 text-sm font-medium text-navy/70">Swipe to explore services →</p>
            <ul aria-label="Services, scroll horizontally" tabIndex={0} className="horizontal-cards flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 touch-pan-x">
              {TILES.map((tile, index) => (
                <ServiceCard
                  key={tile.key}
                  tile={tile}
                  index={index}
                  onNavigate={onNavigate}
                  className="h-[330px] shrink-0 basis-[86%] snap-start sm:basis-[48%] md:basis-[42%]"
                />
              ))}
            </ul>
          </div>
          <div className="hidden lg:mt-14 lg:block lg:space-y-5">
            {[TILES.slice(0, 3), TILES.slice(3)].map((row, rowIndex) => (
              <ServiceRow key={rowIndex} row={row} rowIndex={rowIndex} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* Tailored to your mission */}
      <section className="relative isolate overflow-hidden bg-navy text-cream">
        <div aria-hidden="true" className="pointer-events-none absolute -right-56 top-12 -z-10 h-[600px] w-[600px] rounded-full bg-sage/10" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
          <Feature
            dark
            image="/images/nonprofit-preview.jpg"
            alt="Two people reviewing financial documents together"
            title="Tailored to your mission"
            link="Nonprofit Accounting & Form 990"
            onLink={() => onNavigate?.('nonprofit')}
          >
            Education, mentoring, and youth-serving organizations are our specialty, wherever they are. Restricted funds tracked properly. A Form 990 that is a filing, not a fire drill.
          </Feature>
        </div>
      </section>

      {/* Tailored to your business */}
      <section className="relative isolate overflow-hidden bg-[#f8f6ef]">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-60 -left-56 -z-10 h-[520px] w-[520px] rounded-full bg-tan/15" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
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
        </div>
      </section>

      {/* Security + AI */}
      <section className="bg-navy px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-4 md:grid-cols-2 lg:gap-6">
          <article className="relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[28px] border border-cream/10 bg-navy-soft p-7 text-cream shadow-[0_16px_40px_rgba(0,0,0,0.12)] sm:min-h-[390px] sm:p-10 lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-32 -z-10 h-80 w-80 rounded-full border-[70px] border-sage/10" />
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sage/50 bg-sage/10">
              <Lock aria-hidden="true" className="h-7 w-7 text-sage" />
            </div>
            <div className="mt-auto pt-8 sm:pt-14">
              <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Your data, protected</h2>
              <div aria-hidden="true" className="mt-5 h-1 w-12 rounded-full bg-sage" />
              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.85] text-cream/85 sm:text-base">
                Security is led by Andrew, and it is built into how we work every day. Following IRS and FTC guidance, we maintain a written information security plan (WISP), use secure systems for every document, and treat your information like it was our own.
              </p>
            </div>
          </article>
          <article className="relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[28px] border border-navy/10 bg-sage-soft p-7 text-navy shadow-[0_16px_40px_rgba(22,50,74,0.06)] sm:min-h-[390px] sm:p-10 lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-32 -z-10 h-80 w-80 rounded-full border-[70px] border-cream/70" />
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-navy/15 bg-cream/70">
              <span aria-hidden="true" className="font-serif text-xl font-semibold tracking-tight">AI</span>
            </div>
            <div className="mt-auto pt-8 sm:pt-14">
              <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">How we use AI</h2>
              <div aria-hidden="true" className="mt-5 h-1 w-12 rounded-full bg-[#718a70]" />
              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.85] text-navy/85 sm:text-base">
                We use AI tools on our own secure systems to work faster and catch more. Your information is never entered into public AI services. A person reviews everything, and AI never authorizes a payment or files anything on your behalf.
              </p>
            </div>
          </article>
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

function ServiceCard({ tile, index, onNavigate, onMouseEnter, onFocus, className = '' }: {
  tile: typeof TILES[number]
  index: number
  onNavigate?: (to: PageKey) => void
  onMouseEnter?: () => void
  onFocus?: () => void
  className?: string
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
        {service.ready && <span className="mt-7 inline-flex border-b border-sage pb-1 text-sm font-semibold">Explore this service</span>}
      </div>
    </>
  )
  return (
    <li onMouseEnter={onMouseEnter} onFocus={onFocus} className={`service-tile relative min-w-0 min-h-[270px] overflow-hidden rounded-2xl bg-navy text-cream ${className}`}>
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

function SkipTenIcon({ direction }: { direction: 'back' | 'forward' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="h-8 w-8 fill-none stroke-current stroke-[2.5]">
      <g transform={direction === 'back' ? 'translate(32 0) scale(-1 1)' : undefined}>
        <path strokeLinecap="round" d="M24.5 10.5A10.5 10.5 0 1 0 26.5 17" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 10.5h4.5V6" />
      </g>
      <text x="16" y="20" textAnchor="middle" className="fill-current stroke-none text-[11px] font-bold">10</text>
    </svg>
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
  dark = false,
  children,
}: {
  image: string
  alt: string
  title: string
  link: string
  onLink: () => void
  linkReady?: boolean
  reverse?: boolean
  dark?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="grid items-center gap-7 sm:gap-10 md:grid-cols-2 lg:gap-20">
      <div className={reverse ? 'md:order-2' : ''}>
         <img src={image} alt={alt} className="aspect-[4/3] w-full rounded-2xl border-[6px] border-tan object-cover" />
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
         <h2 className={`font-serif text-4xl font-semibold tracking-tight ${dark ? 'text-cream' : 'text-navy'}`}>{title}</h2>
         <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-cream/85' : 'text-ink/80'}`}>{children}</p>
          <button
            onClick={onLink}
            disabled={!linkReady}
            className={`mt-7 inline-flex items-center gap-1.5 font-medium underline decoration-sage decoration-2 underline-offset-4 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${dark ? 'text-cream hover:decoration-cream' : 'text-navy hover:decoration-navy'}`}
         >
           {linkReady ? link : `${link} page in progress`} {linkReady && <ArrowUpRight className="h-4 w-4" />}
        </button>
      </div>
    </div>
  )
}

const TILES: { key: PageKey; title: string; image: string }[] = [
  { key: 'nonprofit', title: 'Nonprofit Accounting & Form 990 Preparation', image: '/images/service-nonprofit.jpg' },
  { key: 'tax', title: 'Tax Preparation', image: '/images/service-tax.jpg' },
  { key: 'bookkeeping', title: 'Bookkeeping', image: '/images/service-bookkeeping.jpg' },
  { key: 'payroll', title: 'Payroll & Sales Tax', image: '/images/service-payroll.jpg' },
  { key: 'advisory', title: 'Advisory & Fractional CFO', image: '/images/service-advisory.jpg' },
  { key: 'automation', title: 'Accounting Automation', image: '/images/service-automation.jpg' },
]

const TEAM = [
  { name: 'Andrew Darezzi', initials: 'AD', role: 'Automation Solutions Lead, leads our cybersecurity' },
  { name: 'Rebeca Lopez', initials: 'RL', role: 'Bookkeeping & Tax' },
  { name: 'Chris Perez', initials: 'CP', role: 'Automation & Accounting Assistant' },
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
