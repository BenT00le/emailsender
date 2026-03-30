import React from 'react'
import { cn } from '../../lib/utils'

export const Button = ({ children, variant = 'default', className, ...rest }) => {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    default: 'bg-sky-600 text-white hover:bg-sky-700 px-4 py-2',
    ghost: 'bg-transparent border border-gray-200 px-3 py-2'
  }
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>{children}</button>
  )
}
