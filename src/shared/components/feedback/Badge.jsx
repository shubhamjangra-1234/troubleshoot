import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable Badge/Tag component for status, severity, and categories.
 * Follows the grayscale palette with blue accents.
 */
export function Badge({
  className,
  variant = 'default',
  children,
  ...props
}) {
  const baseStyles = 'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-mono font-semibold uppercase tracking-wider transition-colors'

  const variants = {
    default: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/40 dark:border-slate-700/40',
    primary: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100/60 dark:border-blue-900/40',
    dark: 'bg-slate-900 text-slate-100 dark:bg-slate-100 dark:text-slate-900',
    outline: 'border border-slate-205 text-slate-600 dark:border-slate-700 dark:text-slate-400',
    success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30',
    warning: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-450 border border-amber-100 dark:border-amber-900/30',
    danger: 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-450 border border-red-100 dark:border-red-900/30',
  }

  return (
    <span
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  )
}
