import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable SectionContainer component that standardizes widths, padding, 
 * and spacing layouts across different sections of the industrial platform.
 */
export const SectionContainer = React.forwardRef(({
  className,
  containerClassName,
  children,
  as: Tag = 'section',
  padding = 'md',
  width = 'lg',
  bg = 'transparent',
  id,
  ...props
}, ref) => {
  const paddings = {
    none: 'py-0',
    sm: 'py-8 md:py-12',
    md: 'py-16 md:py-24',
    lg: 'py-20 md:py-32',
  }

  const widths = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[90rem]',
    full: 'max-w-full',
  }

  const backgrounds = {
    transparent: 'bg-transparent',
    surface: 'bg-white dark:bg-slate-900 border-y border-slate-200/40 dark:border-slate-800/40',
    muted: 'bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900/60',
    dark: 'bg-slate-950 text-white border-y border-slate-900',
  }

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(paddings[padding], backgrounds[bg], 'w-full flex justify-center', className)}
      {...props}
    >
      <div
        className={cn(
          'w-full px-4 sm:px-6 lg:px-8',
          widths[width],
          containerClassName
        )}
      >
        {children}
      </div>
    </Tag>
  )
})

SectionContainer.displayName = 'SectionContainer'
