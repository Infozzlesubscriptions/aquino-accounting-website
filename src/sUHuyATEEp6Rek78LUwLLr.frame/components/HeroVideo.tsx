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
    <section className="relative isolate flex min-h-[min(76svh,680px)] items-center overflow-hidden bg-navy lg:min-h-[calc(100svh-80px)]">
      {hasVideo ? (
        <video
          ref={ref}
          src={videoSrc}
          poster="/images/andrew-desk-edited.webp"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
      ) : (
        <img src="/images/andrew-desk-edited.webp" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[72%_center] lg:object-center" />
      )}
      <div className="absolute inset-0 -z-10 bg-navy/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy/95 lg:via-navy/85 lg:to-navy/15" />

      <div className="hero-content mx-auto w-full max-w-[1320px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="max-w-2xl">
          <h1 className="hero-headline font-serif text-[46px] font-semibold leading-[1.04] tracking-tight text-cream sm:text-[62px] lg:text-[74px]">
            Your Dedicated<br className="hidden sm:block" />{' '}Finance Partner.
          </h1>
          <p className="hero-lede mt-6 max-w-xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            Bookkeeping, payroll, tax, and advisory for nonprofits and small businesses, serving clients all throughout the US.
          </p>
          <p lang="es" className="mt-4 max-w-xl text-sm italic leading-relaxed text-cream/90 sm:text-base">
            Atendemos a organizaciones sin fines de lucro en todo el país,<br className="hidden sm:block" />{' '}con el mismo cuidado en español.
          </p>
        </div>

        <div className="hero-bottom mt-10 flex flex-col gap-6 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <LetsChat size="lg" className="w-full max-w-[480px] justify-center self-center lg:w-auto lg:self-start" />

          {hasVideo && (
            <button
              onClick={toggleSound}
              className="inline-flex items-center gap-2.5 self-start whitespace-nowrap rounded-full border border-cream/40 bg-navy/40 px-4 py-2.5 text-sm font-medium text-cream backdrop-blur transition-colors duration-150 hover:border-cream hover:bg-navy/60 sm:self-auto"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {muted ? 'Unmute to hear from Luz' : 'Mute video'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
