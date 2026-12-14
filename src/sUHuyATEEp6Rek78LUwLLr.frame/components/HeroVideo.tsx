import React, { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

import { LetsChat } from '../../shared/site/LetsChat'

/** Preview imagery until Luz supplies her welcome video. */
export function HeroVideo({ videoSrc }: { videoSrc: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const hasVideo = videoSrc.trim().length > 0

  useEffect(() => {
    if (ref.current) ref.current.muted = muted
  }, [muted])

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    if (muted) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
    setMuted((m) => !m)
  }

  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-navy">
      {hasVideo ? (
        <video
          ref={ref}
          src={videoSrc}
          poster="/images/hero-preview.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
      ) : (
        <img src="/images/hero-preview.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 -z-10 bg-navy/60" />

      <div className="hero-content mx-auto w-full max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="max-w-2xl">
          <h1 className="hero-headline font-serif text-[44px] font-semibold leading-[1.04] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            The finance partner for your mission.
          </h1>
          <p className="hero-lede mt-6 max-w-xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            Bookkeeping, payroll, tax, and advisory for nonprofits and small businesses, serving clients all throughout the US.
          </p>
          <p className="hero-spanish mt-5 max-w-xl border-l-2 border-sage pl-4 text-[15px] italic leading-relaxed text-cream/80" lang="es">
            Atendemos a organizaciones sin fines de lucro en todo el país, con el mismo cuidado en español.
          </p>
        </div>

        <div className="hero-bottom mt-10 flex flex-col gap-6 border-t border-cream/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <LetsChat size="lg" />
            <div>
              <p className="font-serif text-lg text-cream">Meet your accountant</p>
              <p className="text-sm text-cream/70">Luz Aquino-Darezzi, IRS-licensed Enrolled Agent</p>
            </div>
          </div>

          <button
            onClick={toggleSound}
            disabled={!hasVideo}
            className="inline-flex items-center gap-2.5 self-start whitespace-nowrap rounded-full border border-cream/40 bg-navy/40 px-4 py-2.5 text-sm font-medium text-cream backdrop-blur transition-colors duration-150 hover:border-cream hover:bg-navy/60 disabled:cursor-default disabled:opacity-70 sm:self-auto"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {!hasVideo ? 'Welcome video coming soon' : muted ? 'Unmute to hear from Luz' : 'Mute video'}
          </button>
        </div>
      </div>
    </section>
  )
}
