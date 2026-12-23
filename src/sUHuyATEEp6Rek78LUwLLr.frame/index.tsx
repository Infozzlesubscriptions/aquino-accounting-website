import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Lock, Play } from 'lucide-react'

import { Header } from '../shared/site/Header'
import { Footer } from '../shared/site/Footer'
import { LetsChat } from '../shared/site/LetsChat'
import { HeroVideo } from './components/HeroVideo'
import { Testimonials } from './components/Testimonials'
import { PageKey, SERVICES } from '../shared/site/site'

type Props = Partial<typeof args> & { onNavigate?: (to: PageKey) => void }

export default function Home(props: Props) {
  const { videoSrc, flagReviewerNames, onNavigate } = { ...args, ...props }
  const luzVideoRef = useRef<HTMLVideoElement>(null)
  const [luzVideoPlaying, setLuzVideoPlaying] = useState(false)
  const [luzVideoStarted, setLuzVideoStarted] = useState(false)
  const [showLuzControls, setShowLuzControls] = useState(false)
  useEffect(() => {
    const video = luzVideoRef.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.1) video.pause()
    }, { threshold: 0.1 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  const toggleLuzVideo = () => {
    const video = luzVideoRef.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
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
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/65 lg:hidden">About the founder</p>
          <div className="mt-7 grid items-start gap-7 sm:mt-10 sm:gap-10 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div
                className="luz-video-card relative mx-auto max-w-[550px]"
                onPointerEnter={(event) => { if (event.pointerType !== 'touch') setShowLuzControls(true) }}
                onPointerLeave={(event) => { if (event.pointerType !== 'touch') setShowLuzControls(false) }}
                onPointerDown={(event) => { if (event.pointerType === 'touch') setShowLuzControls(true) }}
                onFocusCapture={() => setShowLuzControls(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) setShowLuzControls(false)
                }}
              >
                <video
                  ref={luzVideoRef}
                  controls={luzVideoStarted && showLuzControls}
                  playsInline
                  preload="metadata"
                  poster="/images/welcome-video-poster-cropped.jpg"
                  aria-label="Meet Luz Aquino-Darezzi"
                  src="/videos/aquino-accounting-luz.mp4"
                  onPlay={() => {
                    setLuzVideoStarted(true)
                    setLuzVideoPlaying(true)
                  }}
                  onPause={() => setLuzVideoPlaying(false)}
                  className="h-auto w-full rounded-2xl"
                />
                {!luzVideoStarted && (
                  <img
                    src="/images/welcome-video-poster-cropped.jpg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl object-cover"
                  />
                )}
                {!luzVideoPlaying && (
                  <button
                    type="button"
                    aria-label="Play Luz's introduction video"
                    onClick={toggleLuzVideo}
                    className="absolute left-1/2 top-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/90 bg-black/35 text-white shadow-[0_2px_12px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blush"
                  >
                    <Play aria-hidden="true" className="ml-1 h-8 w-8 fill-current" />
                  </button>
                )}
              </div>
            </div>
            <div className="relative">
              <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-navy/65 lg:absolute lg:bottom-full lg:mb-4 lg:block">About the founder</p>
              <h2 id="about-heading" className="font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[48px]">Meet your accountant</h2>
              <div className="mt-5 max-w-[50ch] space-y-4 text-[16px] leading-[1.7] text-ink/85 sm:mt-6 sm:space-y-5 sm:text-[17px] sm:leading-[1.85]">
                <p>Hi, I’m Luz Aquino-Darezzi, owner of Aquino Accounting &amp; Advising Inc and an IRS-Licensed Enrolled Agent. We are a small boutique, family-led accounting and tax firm serving individuals, small businesses and nonprofit organizations.</p>
                <p>As a business owner myself, I understand how much you juggle, and how valuable it is to have someone you trust helping you make sense of the numbers. I built this firm to offer thoughtful, personalized support that goes beyond completing reports and filing returns.</p>
                <p>Our small team brings a collaborative, relationship-focused approach to individual and business tax preparation, bookkeeping and financial advisory services. We don’t just crunch the numbers; we become your trusted financial partner!</p>
                <p>To us, being a boutique firm means taking the time to understand your situation, explaining things clearly, and helping you feel comfortable asking questions. Whether you’re preparing your personal taxes, growing a business, or managing a nonprofit, we want you to feel supported, not overwhelmed.</p>
                <p>Our goal is simple: to help you stay organized and compliant, understand your finances, and move forward with greater confidence.</p>
              </div>
              <LetsChat size="lg" className="mt-6 w-full max-w-[480px] justify-center lg:w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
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
              <li key={person.name} className="flex min-h-[350px] shrink-0 basis-[82%] snap-start flex-col items-center justify-center rounded-[28px] border border-navy/10 bg-cream px-6 py-6 text-center shadow-[0_16px_34px_rgba(22,50,74,0.06)] sm:basis-[45%] lg:min-h-[380px] lg:shrink lg:basis-auto lg:py-10">
                <span className="block h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-sage-soft sm:h-40 sm:w-40">
                  <img src={person.image} alt={`Photo of ${person.name}`} loading="lazy" decoding="async" className={`h-full w-full object-cover ${person.photoPosition ?? ''}`} />
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-navy lg:mt-6">{person.name}</h3>
                <p className="mt-3 max-w-[28ch] whitespace-pre-line text-sm leading-relaxed text-ink/70">{person.role}</p>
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
              A small team, custom packages, and a finance partner that supports your mission and work.
            </p>
          </div>

          <div className="mt-10 lg:hidden">
            <h3 className="font-serif text-2xl font-semibold text-navy">Our services</h3>
            <ul aria-label="All services" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {TILES.map((tile) => (
                <li key={tile.key} className="flex min-h-20 items-center rounded-xl border border-navy/10 bg-white/75 px-3 py-3 text-sm font-semibold leading-snug text-navy shadow-sm sm:px-4 sm:text-[15px]">
                  {tile.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-9 lg:hidden">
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
            {[TILES.slice(0, 3), TILES.slice(3, 6), TILES.slice(6)].map((row, rowIndex) => (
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
            Education, mentoring, and youth-serving organizations are our specialty, wherever they are. Restricted funds tracked properly. <br className="hidden lg:block" />A Form 990 that is a filing, not a fire drill.
          </Feature>
        </div>
      </section>

      {/* Tailored to your business */}
      <section className="relative isolate overflow-hidden bg-[#f8f6ef]">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-60 -left-56 -z-10 h-[520px] w-[520px] rounded-full bg-tan/15" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
          <Feature
            reverse
            image="/images/construction-imagery.jpg"
            alt="Construction professionals reviewing plans at a worksite"
            imagePosition="100% center"
            title="Tailored to your business"
            link="Bookkeeping"
            onLink={() => onNavigate?.('bookkeeping')}
            linkReady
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
  imagePosition,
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
  imagePosition?: string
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
          <img src={image} alt={alt} style={{ objectPosition: imagePosition }} className="aspect-[4/3] w-full rounded-2xl border-[6px] border-tan object-cover" />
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
  { key: 'nonprofit', title: 'Nonprofit Accounting & Form 990', image: '/images/service-nonprofit.jpg' },
  { key: 'tax', title: 'Tax Preparation', image: '/images/service-tax.jpg' },
  { key: 'bookkeeping', title: 'Bookkeeping', image: '/images/service-bookkeeping.jpg' },
  { key: 'payroll', title: 'Payroll Services', image: '/images/service-payroll.jpg' },
  { key: 'advisory', title: 'Advisory & Fractional CFO', image: '/images/service-advisory.jpg' },
  { key: 'automation', title: 'Process Optimization and AI Automation', image: '/images/service-automation.jpg' },
  { key: 'audit', title: 'Audit Prep', image: '/images/service-audit-prep.jpg' },
  { key: 'irs', title: 'IRS Representation', image: '/images/service-irs-representation.jpg' },
]

const TEAM = [
  { name: 'Andrew Darezzi', image: '/images/andrew-headshot-new.png', photoPosition: 'object-[center_25%]', role: 'Cybersecurity and AI Automation Lead' },
  { name: 'Rebeca Lopez', image: '/images/rebeca-lopez-portrait.jpg', role: 'Accounting and Tax' },
  { name: 'Chris Perez', image: '/images/chris-perez-portrait.jpg', role: 'Automation and Bookkeeping' },
]

const REVIEWS = [
  {
    name: 'Vernon Jones Jr.',
    confirmed: true,
    business: 'FaithBridge',
    organizationType: 'Nonprofit' as const,
    text: 'In all of my endeavors, from education to nonprofit work, I trust Aquino Accounting. Aquino Accounting helps me, not only with the day to day, but anticipates future needs and has me ready for critical filings, audits, and board meetings.',
  },
  {
    name: 'Peter White',
    confirmed: true,
    business: 'Herbitual',
    organizationType: 'For-profit' as const,
    text: "Luz and the team at Aquino Accounting are a dream to work with. They offer prompt personalized service and take the stress out of running a small business by doing all the heavy lifting. They're always available to answer questions and keep me on top of my finances. I couldn't do it without them.",
  },
  {
    name: 'John Habbouch',
    confirmed: true,
    business: 'SuperOrdinary USA',
    organizationType: 'For-profit' as const,
    text: 'I had the pleasure of working with Luz when our company needed urgent accounting support to close the books across several of our entities. Luz was able to step in, ramp up very quickly and manage the accounting processes for the businesses with no interruptions.',
  },
  {
    name: 'Dane Washington',
    confirmed: true,
    business: 'Kids Above Everything and Park Hill Pirates',
    organizationType: 'Nonprofit' as const,
    text: 'I truly appreciate Aquino Accounting for providing us with not only great financial service, but for guiding us with some of the best financial advice. I manage two non profits and Aquino Accounting has been pivotal in helping us develop a sound financial picture for both businesses.',
  },
  {
    name: 'Laura Easley',
    confirmed: true,
    business: 'Regen',
    organizationType: 'Nonprofit' as const,
    text: "I can't say enough good things about working with Luz and Aquino Accounting and highly recommend this firm. Luz is absolutely the one you want in your corner if you run a small business or nonprofit; she is knowledgeable and cares about the success of your business.",
  },
]
