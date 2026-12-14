import React, { useEffect, useState } from 'react'

import Home from '../sUHuyATEEp6Rek78LUwLLr.frame'
import NonprofitForm990 from '../oHRsmx2pNdmmiAQcFXrG6g.frame'

import type { PageKey } from '../shared/site/site'
import { SERVICES } from '../shared/site/site'

const HOME = 'sUHuyATEEp6Rek78LUwLLr'
const NONPROFIT = 'oHRsmx2pNdmmiAQcFXrG6g'

/** Pages built so far. The other five service pages join here as their copy arrives. */
const FRAMES: Partial<Record<PageKey, string>> = {
  home: HOME,
  nonprofit: NONPROFIT,
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export default function Prototype({ start }: { start?: string }) {
  const [frame, setFrame] = useState(() =>
    start ?? (window.location.pathname === SERVICES[0].path ? NONPROFIT : HOME)
  )

  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.scrollingElement?.scrollTo({ top: 0 })
    const nonprofit = frame === NONPROFIT
    document.title = nonprofit
      ? 'Nonprofit Accounting & Form 990 Preparation | Aquino Accounting'
      : 'Aquino Accounting & Advising | Your Finance Partner'
    document.querySelector('meta[name="description"]')?.setAttribute('content', nonprofit
      ? 'Nonprofit accounting and Form 990 preparation for organizations in Netcong, NJ and across the US. Bookkeeping, reporting, audit prep and compliance.'
      : 'Aquino Accounting & Advising provides bookkeeping, payroll, tax and advisory support for nonprofits and small businesses in Netcong, NJ and across the US.')
  }, [frame])

  useEffect(() => {
    const back = () => setFrame(window.location.pathname === SERVICES[0].path ? NONPROFIT : HOME)
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  const navigate = (to: PageKey) => {
    const next = FRAMES[to]
    if (!next) return
    const path = to === 'nonprofit' ? SERVICES[0].path : '/'
    if (window.location.pathname !== path) window.history.pushState(null, '', path)
    setFrame(next)
  }

  if (frame === NONPROFIT) return <NonprofitForm990 onNavigate={navigate} />
  return <Home onNavigate={navigate} />
}
