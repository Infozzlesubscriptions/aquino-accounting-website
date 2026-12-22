/** Client-provided Microsoft Bookings URL. */
export const BOOKINGS_URL = 'https://bookings.cloud.microsoft/book/AquinoAccountingAdvisingInc@aquino-accounting.com/'

export const LOGO_NAVY = '/aquino-logo-NAVY.png'

export const CONTACT = {
  phoneDisplay: '973-370-2470',
  phoneHref: 'tel:+19733702470',
  email: 'info@aquino-accounting.com',
  address: '30 Main Street, #1014, Netcong, NJ 07857',
  tagline: 'Accounting. Tax. Advising. Automation.',
}

export type PageKey =
  | 'home'
  | 'nonprofit'
  | 'tax'
  | 'bookkeeping'
  | 'payroll'
  | 'advisory'
  | 'automation'
  | 'audit'
  | 'irs'
  | 'spanish'

/** Service labels and routes shared across the site. */
export const SERVICES: { key: PageKey; name: string; path: string; ready: boolean }[] = [
  { key: 'nonprofit', name: 'Nonprofit Accounting & Form 990 Preparation', path: '/nonprofit-accounting-form-990/', ready: true },
  { key: 'tax', name: 'Tax Preparation', path: '/tax-preparation/', ready: true },
  { key: 'bookkeeping', name: 'Bookkeeping', path: '/bookkeeping/', ready: true },
  { key: 'payroll', name: 'Payroll & Sales Tax', path: '/payroll-sales-tax/', ready: true },
  { key: 'advisory', name: 'Advisory & Fractional CFO', path: '/advisory-fractional-cfo/', ready: true },
  { key: 'automation', name: 'Accounting Automation', path: '/accounting-automation/', ready: true },
  { key: 'audit', name: 'Audit Prep', path: '/audit-prep/', ready: false },
  { key: 'irs', name: 'IRS Representation', path: '/irs-representation/', ready: false },
]

export const SPANISH_PATH = '/servicios-en-espanol/'

export const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/AquinoAccounting/' },
  { name: 'Instagram', href: 'https://www.instagram.com/aquinoaccounting/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/aquino-accounting-advising-inc/' },
]
