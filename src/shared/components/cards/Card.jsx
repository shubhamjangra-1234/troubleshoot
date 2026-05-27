import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable industrial card component with sub-sections (Header, Title, Description, Content, Footer)
 * and optional Framer Motion hover scale and elevation transitions.
 */
export const Card = React.forwardRef(({
  className,
  children,
  animated = true,
  hoverEffect = false,
  variant = 'default',
  onClick,
  ...props
}, ref) => {
  const baseClasses = 'rounded-xl border bg-white dark:bg-slate-905 text-slate-950 dark:text-slate-50 transition-all font-sans'
  
  const variants = {
    default: 'border-slate-200/80 shadow-industrial-sm dark:border-slate-800',
    flat: 'border-slate-200/50 shadow-none dark:border-slate-800/80',
    glass: 'bg-white/70 backdrop-blur-md border-white/40 shadow-industrial-md dark:bg-slate-900/60 dark:border-slate-800/40',
    interactive: 'border-slate-200/80 shadow-industrial-sm hover:shadow-industrial-md hover:border-blue-200 dark:hover:border-blue-900 cursor-pointer',
  }

  const combinedClasses = cn(
    baseClasses, 
    variants[variant],
    onClick || hoverEffect ? 'cursor-pointer' : '', 
    className
  )

  if (animated && (onClick || hoverEffect)) {
    return (
      <motion.div
        ref={ref}
        className={combinedClasses}
        onClick={onClick}
        whileHover={{ y: -4, scale: 1.005 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div
      ref={ref}
      className={combinedClasses}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export const CardHeader = ({ className, children, ...props }) => (
  <div
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  >
    {children}
  </div>
)
CardHeader.displayName = 'CardHeader'

export const CardTitle = ({ className, children, ...props }) => (
  <h3
    className={cn('text-lg font-semibold leading-tight tracking-tight text-slate-900 dark:text-white', className)}
    {...props}
  >
    {children}
  </h3>
)
CardTitle.displayName = 'CardTitle'

export const CardDescription = ({ className, children, ...props }) => (
  <p
    className={cn('text-sm text-slate-500 dark:text-slate-400', className)}
    {...props}
  >
    {children}
  </p>
)
CardDescription.displayName = 'CardDescription'

export const CardContent = ({ className, children, ...props }) => (
  <div className={cn('p-6 pt-0', className)} {...props}>
    {children}
  </div>
)
CardContent.displayName = 'CardContent'

export const CardFooter = ({ className, children, ...props }) => (
  <div
    className={cn('flex items-center p-6 pt-0 border-t border-slate-50 mt-4 dark:border-slate-800/40', className)}
    {...props}
  >
    {children}
  </div>
)
CardFooter.displayName = 'CardFooter'
