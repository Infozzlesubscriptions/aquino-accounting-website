import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Facebook, Instagram, Linkedin } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { LetsChat } from './LetsChat'
import { CONTACT, PageKey, SERVICES, SOCIAL } from './site'

const ICONS = { Facebook, Instagram, LinkedIn: Linkedin }

type Props = {
  onClose: () => void
  onHome: () => void
  onNavigate: (to: PageKey) => void
  onSection: (id: string) => void
}

export function MobileMenu({ onClose, onHome, onNavigate, onSection }: Props) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const menuRef = useRef<HTMLDivElement>(null)
  const homeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    homeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktop = () => { if (desktop.matches) onClose() }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
      if (previousFocus?.isConnected && getComputedStyle(previousFocus).display !== 'none') {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [onClose])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="fixed inset-x-0 bottom-0 top-20 z-[60] bg-navy/55 lg:hidden"
      onClick={onClose}
    >
      <motion.div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="absolute inset-y-0 right-0 flex w-[88vw] flex-col overflow-y-auto bg-cream text-navy shadow-[-16px_0_40px_rgba(0,0,0,0.12)]"
      >
        <nav aria-label="Mobile navigation" className="border-b border-navy/10">
          <button ref={homeRef} onClick={onHome} className="flex min-h-16 w-full items-center border-b border-navy/10 px-6 text-left text-sm font-semibold uppercase tracking-[0.1em] hover:bg-sage-soft/60 sm:px-8">Home</button>
          <button
            onClick={() => setServicesOpen((value) => !value)}
            aria-expanded={servicesOpen}
            aria-controls="mobile-services"
            className="flex min-h-16 w-full items-center justify-between border-b border-navy/10 px-6 text-left text-sm font-semibold uppercase tracking-[0.1em] hover:bg-sage-soft/60 sm:px-8"
          >
            Services <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {servicesOpen && (
              <motion.div
                id="mobile-services"
                key="services"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden bg-sage-soft/40"
              >
                {SERVICES.map((service) => (
                  <button
                    key={service.key}
                    onClick={() => onNavigate(service.key)}
                    disabled={!service.ready}
                    className="flex min-h-14 w-full items-center justify-between gap-4 border-b border-navy/10 px-8 py-3 text-left text-sm text-navy disabled:opacity-50 sm:px-12"
                  >
                    {service.name}
                    {!service.ready && <span className="shrink-0 text-xs">Coming soon</span>}
                  </button>
                ))}
                <button onClick={() => onNavigate('spanish')} className="flex min-h-14 w-full items-center border-b border-navy/10 px-8 py-3 text-left text-sm text-navy sm:px-12">
                  Servicios en español
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <button onClick={() => onSection('about')} className="flex min-h-16 w-full items-center border-b border-navy/10 px-6 text-left text-sm font-semibold uppercase tracking-[0.1em] hover:bg-sage-soft/60 sm:px-8">About</button>
          <button onClick={() => onSection('team')} className="flex min-h-16 w-full items-center border-b border-navy/10 px-6 text-left text-sm font-semibold uppercase tracking-[0.1em] hover:bg-sage-soft/60 sm:px-8">Meet the team</button>
          <button onClick={() => onSection('contact')} className="flex min-h-16 w-full items-center px-6 text-left text-sm font-semibold uppercase tracking-[0.1em] hover:bg-sage-soft/60 sm:px-8">Contact</button>
        </nav>

        <div className="mt-auto space-y-7 px-6 pb-8 pt-10 sm:px-8">
          <LetsChat className="w-full justify-center" />
          <div className="space-y-2 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="block break-all text-navy/80 underline decoration-sage underline-offset-4">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref} className="block text-navy/80">{CONTACT.phoneDisplay}</a>
          </div>
          <div className="flex items-center gap-3">
            {SOCIAL.map((social) => {
              const Icon = ICONS[social.name]
              return (
                <a key={social.name} href={social.href} aria-label={social.name} className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy hover:bg-sage-soft">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </a>
              )
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
