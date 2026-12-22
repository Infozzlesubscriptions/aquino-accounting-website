import React, { useEffect, useState } from 'react'

import Home from '../sUHuyATEEp6Rek78LUwLLr.frame'
import NonprofitForm990 from '../oHRsmx2pNdmmiAQcFXrG6g.frame'
import { ServicePage } from '../shared/site/ServicePage'

import type { PageKey } from '../shared/site/site'
import { SERVICES, SPANISH_PATH } from '../shared/site/site'
import { SERVICE_PAGES } from '../shared/site/servicePages'

const HOME = 'sUHuyATEEp6Rek78LUwLLr'
const NONPROFIT = 'oHRsmx2pNdmmiAQcFXrG6g'

function pageFromPath(): PageKey {
  if (window.location.pathname === SPANISH_PATH) return 'spanish'
  return SERVICES.find((service) => service.ready && service.path === window.location.pathname)?.key ?? 'home'
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function Prototype({ start }: { start?: string }) {
  const [page, setPage] = useState<PageKey>(() =>
    start === NONPROFIT ? 'nonprofit' : start === HOME ? 'home' : pageFromPath()
  )

  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.scrollingElement?.scrollTo({ top: 0 })
    const service = SERVICES.find((item) => item.key === page)
    const content = SERVICE_PAGES[page]
    document.title = page === 'home'
      ? 'Aquino Accounting & Advising | Your Finance Partner'
      : `${content?.label ?? service?.name} | Aquino Accounting`
    document.querySelector('meta[name="description"]')?.setAttribute('content', content?.introduction
      ?? (page === 'nonprofit'
        ? 'Nonprofit accounting and Form 990 preparation for organizations in Netcong, NJ and across the US. Bookkeeping, reporting, audit prep and compliance.'
        : 'Aquino Accounting & Advising provides bookkeeping, payroll, tax and advisory support for nonprofits and small businesses in Netcong, NJ and across the US.'))
  }, [page])

  useEffect(() => {
    const back = () => setPage(pageFromPath())
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  const navigate = (to: PageKey) => {
    const service = SERVICES.find((item) => item.key === to)
    if (service && !service.ready) return
    const path = to === 'home' ? '/' : to === 'spanish' ? SPANISH_PATH : service?.path
    if (!path) return
    if (window.location.pathname !== path) window.history.pushState(null, '', path)
    setPage(to)
  }

  if (page === 'nonprofit') return <NonprofitForm990 onNavigate={navigate} />
  const content = SERVICE_PAGES[page]
  if (content) return <ServicePage key={page} pageKey={page} content={content} onNavigate={navigate} />
  return <Home onNavigate={navigate} />
}
