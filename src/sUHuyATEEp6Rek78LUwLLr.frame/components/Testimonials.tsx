import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

type Review = { name: string; confirmed: boolean; text: string; business?: string; organizationType?: 'Nonprofit' | 'For-profit' }

const AVATAR_TONES = ['bg-navy', 'bg-[#f47b12]', 'bg-[#0097a7]', 'bg-[#3c5662]', 'bg-[#ec9e48]', 'bg-[#66848c]', 'bg-[#176a95]']
const EASE = [0.23, 1, 0.32, 1] as const

export function Testimonials({ reviews, flagNames }: { reviews: Review[]; flagNames: boolean }) {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const count = reviews.length
  const go = (direction: number) => setActive((current) => (current + direction + count) % count)
  const longest = reviews.reduce((previous, review) => review.text.length > previous.text.length ? review : previous, reviews[0])

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="relative overflow-hidden bg-tan-soft py-14 sm:py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-64 -top-72 h-[680px] w-[680px] rounded-full bg-cream/35" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-72 -left-56 h-[520px] w-[520px] rounded-full border-[100px] border-sage/15" />
      <div className="relative mx-auto max-w-[1320px] px-5 text-center sm:px-8">
        <h2 id="reviews-heading" className="font-serif text-4xl font-semibold tracking-tight text-navy sm:text-[44px]">
          What clients say
        </h2>
        <p className="mt-4 text-[15px] text-ink/75">Serving nonprofits and small businesses since 2017. Rated 5.0 on Google.</p>
      </div>

      <div className="relative mt-8 sm:mt-16">
        <div aria-hidden="true" className="invisible mx-auto w-[min(82vw,360px)] pb-10 pt-3 sm:w-[420px]">
          <Card review={longest} index={0} center flagNames />
        </div>
        {reviews.map((review, index) => {
          let offset = (index - active + count) % count
          if (offset > count / 2) offset -= count
          const center = offset === 0
          const visible = Math.abs(offset) <= 1
          return (
            <motion.figure
              key={index}
              initial={false}
              animate={{
                x: `calc(-50% + ${offset * 105}%)`,
                y: center ? 0 : 18,
                scale: center ? 1 : 0.9,
                opacity: visible ? 1 : 0,
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
              onClick={() => !center && visible && setActive(index)}
              aria-hidden={!center}
              className={`absolute left-1/2 top-3 w-[min(82vw,360px)] origin-top sm:w-[420px] ${center ? 'z-20' : 'z-10'} ${!center && visible ? 'cursor-pointer' : ''} ${visible ? '' : 'pointer-events-none'}`}
            >
              <Card review={review} index={index} center={center} flagNames={flagNames} />
            </motion.figure>
          )
        })}
      </div>

      <div className="relative z-20 flex items-center justify-center gap-5">
        <button onClick={() => go(-1)} aria-label="Previous review" className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-cream">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {reviews.map((_, index) => (
            <button key={index} onClick={() => setActive(index)} aria-label={`Show review ${index + 1}`} aria-current={index === active ? 'true' : undefined} className={`h-2 rounded-full transition-all duration-200 ${index === active ? 'w-7 bg-navy' : 'w-2 bg-navy/25 hover:bg-navy/50'}`} />
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next review" className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-cream">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

    </section>
  )
}

function Card({ review, index, center, flagNames }: { review: Review; index: number; center: boolean; flagNames: boolean }) {
  return (
    <div className={`flex min-h-[390px] flex-col rounded-[34px] bg-sage px-7 pb-8 pt-7 text-navy shadow-[0_10px_25px_rgba(22,50,74,0.16)] sm:min-h-[480px] sm:px-9 sm:pb-9 sm:pt-8 ${center ? 'shadow-[0_15px_32px_rgba(22,50,74,0.22)]' : ''}`}>
      <figcaption className="flex items-center gap-4">
        <span aria-hidden="true" className={`flex h-17 w-17 shrink-0 items-center justify-center rounded-full text-4xl font-medium text-white sm:h-20 sm:w-20 ${AVATAR_TONES[index % AVATAR_TONES.length]}`}>
          {review.confirmed ? initials(review.name).slice(0, 1) : 'G'}
        </span>
        <span className="min-w-0">
          <span className="block font-sans text-lg font-semibold leading-tight sm:text-xl">{review.confirmed ? review.name : 'Google reviewer'}</span>
          {review.confirmed ? (
            <span className="mt-1 flex gap-0.5 text-[#ffe500]" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} aria-hidden="true" className="h-5 w-5 fill-current sm:h-6 sm:w-6" />)}
            </span>
          ) : flagNames ? (
            <span className="mt-1 block text-xs text-navy/70">Name and rating pending verification</span>
          ) : null}
        </span>
      </figcaption>
      <blockquote className="mt-8 text-[15px] leading-[1.75] text-navy/85 sm:text-base">{review.text}</blockquote>
      {review.business && (
        <p className="mt-5 text-sm font-semibold leading-relaxed text-navy">
          {review.business}{review.organizationType && <span className="font-normal text-navy/70"> · {review.organizationType}</span>}
        </p>
      )}
      <span className="mt-auto flex items-center gap-3 pt-8 text-base text-navy/70">
        <span aria-hidden="true" className="google-g font-sans text-3xl font-bold leading-none">G</span>
        Google Reviews
      </span>
    </div>
  )
}

function initials(name: string) {
  return name.split(/[\s,]+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase()
}
