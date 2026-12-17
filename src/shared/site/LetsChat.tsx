import React from 'react'
import { ArrowRight } from 'lucide-react'

import { BOOKINGS_URL } from './site'

export function LetsChat({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-7 py-3.5 text-base',
  }
  const classes = `group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-blush font-semibold text-navy transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-blush-deep hover:shadow-[0_8px_18px_rgba(22,50,74,0.18)] enabled:hover:-translate-y-0.5 active:scale-[0.98] ${sizes[size]} ${className}`
  if (!BOOKINGS_URL) return (
    <button type="button" disabled title="Microsoft Bookings link pending" className={`${classes} cursor-default`}>
      Let's Talk <ArrowRight className="h-4 w-4" />
    </button>
  )
  return (
    <a
      href={BOOKINGS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      Let's Talk
      <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
    </a>
  )
}
