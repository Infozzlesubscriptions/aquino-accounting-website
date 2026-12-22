import React, { useCallback, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { LetsChat } from './LetsChat'
import { MobileMenu } from './MobileMenu'
import { LOGO_NAVY, PageKey, SERVICES } from './site'

type Props = {
  current: PageKey
  onNavigate?: (to: PageKey) => void
}

export function Header({ current, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const onService = current !== 'home'
  const closeMobile = useCallback(() => setMobile(false), [])

  const go = (to: PageKey) => {
    setOpen(false)
    setMobile(false)
    onNavigate?.(to)
  }
  const goToSection = (id: string) => {
    go('home')
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <header className={`sticky top-0 border-b border-navy/10 bg-cream/95 backdrop-blur ${mobile ? 'z-[70]' : 'z-30'}`}>
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <button onClick={() => go('home')} aria-label="Aquino Accounting & Advising, home" className="shrink-0">
          <img src={LOGO_NAVY} alt="Aquino Accounting" className="h-[52px] w-auto" />
        </button>

        <nav className="hidden items-center gap-8 text-[15px] font-medium text-navy lg:flex">
          <button
            onClick={() => go('home')}
            className={`py-2 transition-colors duration-150 ${current === 'home' ? 'text-navy underline decoration-sage decoration-2 underline-offset-8' : 'text-navy/75 hover:text-navy'}`}
          >
            Home
          </button>
          <div className="relative" onMouseLeave={() => setOpen(false)}>
            <button
              onMouseEnter={() => setOpen(true)}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className={`flex items-center gap-1.5 py-2 transition-colors duration-150 ${onService ? 'text-navy underline decoration-sage decoration-2 underline-offset-8' : 'text-navy/75 hover:text-navy'}`}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform duration-150 ease-out ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                >
                  <ul className="rounded-xl border border-navy/10 bg-white p-2 shadow-lg shadow-navy/10">
                    {SERVICES.map((s) => (
                      <li key={s.key}>
                         <button
                           onClick={() => s.ready && go(s.key)}
                           disabled={!s.ready}
                           className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[15px] transition-colors duration-150 ${s.ready ? 'hover:bg-sage-soft' : 'cursor-not-allowed opacity-60'} ${current === s.key ? 'bg-sage-soft text-navy' : 'text-navy/85'}`}
                        >
                          {s.name}
                          {!s.ready && <span className="text-xs font-normal text-muted">Coming soon</span>}
                        </button>
                      </li>
                    ))}
                    <li className="mt-1 border-t border-navy/10 pt-1">
                      <button onClick={() => go('spanish')} className="flex w-full rounded-lg px-3 py-2.5 text-left text-[15px] text-navy/85 hover:bg-sage-soft">
                        Servicios en español
                      </button>
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
            <button onClick={() => goToSection('about')} className="py-2 text-navy/75 transition-colors duration-150 hover:text-navy">About</button>
           <button onClick={() => goToSection('contact')} className="py-2 text-navy/75 transition-colors duration-150 hover:text-navy">Contact</button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <LetsChat size="sm" />
          </div>
            <button
              onClick={() => setMobile((value) => !value)}
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-expanded={mobile}
              aria-controls="mobile-navigation"
              className="rounded-lg p-2 text-navy hover:bg-navy/5 lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-6 w-6">
                <span className={`absolute left-[3px] top-[5px] h-0.5 w-[18px] bg-current transition-transform duration-300 ${mobile ? 'translate-y-[6px] rotate-45' : ''}`} />
                <span className={`absolute left-[3px] top-[11px] h-0.5 w-[18px] bg-current transition-[opacity,transform] duration-300 ${mobile ? 'scale-x-0 opacity-0' : ''}`} />
                <span className={`absolute left-[3px] top-[17px] h-0.5 w-[18px] bg-current transition-transform duration-300 ${mobile ? '-translate-y-[6px] -rotate-45' : ''}`} />
              </span>
            </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <MobileMenu
            onClose={closeMobile}
            onHome={() => {
              go('home')
              if (current === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            onNavigate={go}
            onSection={goToSection}
          />
        )}
      </AnimatePresence>
    </header>
  )
}
