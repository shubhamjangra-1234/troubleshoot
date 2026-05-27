import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable Heading component for establishing clear typographic hierarchy.
 * Supports levels 1 to 6, custom styles, and aligns with the industrial theme.
 */
export const Heading = ({
  level = 1,
  className,
  children,
  weight = 'bold',
  color = 'primary',
  ...props
}) => {
  const Tag = `h${level}`
  
  const weights = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
  }

  const colors = {
    primary: 'text-slate-900 dark:text-white',
    secondary: 'text-slate-600 dark:text-slate-300',
    brand: 'text-blue-600 dark:text-blue-400',
    muted: 'text-slate-400 dark:text-slate-500',
    white: 'text-white',
  }

  const sizes = {
    1: 'text-3xl sm:text-4xl md:text-5xl tracking-tight',
    2: 'text-2xl sm:text-3xl md:text-4xl tracking-tight',
    3: 'text-xl sm:text-2xl md:text-3xl tracking-tight',
    4: 'text-lg sm:text-xl md:text-2xl tracking-normal',
    5: 'text-base sm:text-lg md:text-xl tracking-normal',
    6: 'text-sm sm:text-base md:text-lg tracking-normal',
  }

  return (
    <Tag
      className={cn(
        sizes[level],
        weights[weight],
        colors[color],
        'font-sans leading-tight',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/**
 * Reusable Paragraph component for body text.
 */
export const Paragraph = ({
  className,
  children,
  size = 'base',
  color = 'secondary',
  weight = 'normal',
  ...props
}) => {
  const sizes = {
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-relaxed',
  }

  const colors = {
    primary: 'text-slate-900 dark:text-white',
    secondary: 'text-slate-600 dark:text-slate-300',
    muted: 'text-slate-400 dark:text-slate-500',
    white: 'text-white',
  }

  const weights = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
  }

  return (
    <p
      className={cn(
        sizes[size],
        colors[color],
        weights[weight],
        'font-sans',
        className
      )}
      {...props}
    >
      {children}
    </p>
  )
}

/**
 * Reusable Label component for fields and input annotations.
 */
export const Label = ({ className, children, ...props }) => {
  return (
    <label
      className={cn(
        'text-sm font-semibold text-slate-700 dark:text-slate-300 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className
      )}
      {...props}
    >
      {children}
    </label>
  )
}

/**
 * Reusable Caption component for helper texts, status lines, and technical specifications.
 */
export const Caption = ({ className, children, color = 'muted', ...props }) => {
  const colors = {
    primary: 'text-slate-950 dark:text-slate-50',
    secondary: 'text-slate-600 dark:text-slate-400',
    muted: 'text-slate-400 dark:text-slate-500',
    brand: 'text-blue-500 dark:text-blue-400',
    error: 'text-red-500 dark:text-red-400',
  }

  return (
    <span
      className={cn('text-xs font-mono tracking-wider uppercase', colors[color], className)}
      {...props}
    >
      {children}
    </span>
  )
}
