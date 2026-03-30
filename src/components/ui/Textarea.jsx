import React from 'react'
import { cn } from '../../lib/utils'

export const Textarea = ({ className, ...props }) => (
  <textarea
    className={cn(
      'flex w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 resize-none',
      className
    )}
    {...props}
  />
)
