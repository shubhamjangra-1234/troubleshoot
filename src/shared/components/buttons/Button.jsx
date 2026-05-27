import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable primary button system with loading states, sizes, variants, 
 * and built-in subtle Framer Motion micro-animations.
 */
export const Button = React.forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  iconLeft: IconLeft,
  iconRight: IconRight,
  children,
  onClick,
  type = 'button',
  animated = true,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer font-sans select-none'

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-industrial-sm border border-transparent active:bg-blue-800',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200/60 active:bg-slate-350',
    outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 shadow-industrial-inset',
    ghost: 'hover:bg-slate-100/80 text-slate-600 hover:text-slate-900 active:bg-slate-100',
    danger: 'bg-red-600 hover:bg-red-700 text-white border border-transparent shadow-industrial-sm active:bg-red-800',
  }

  const sizes = {
    sm: 'h-9 px-3 text-xs gap-1.5',
    md: 'h-10 px-4 py-2 text-sm gap-2',
    lg: 'h-11 px-6 text-base gap-2.5',
  }

  const buttonContent = (
    <>
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!isLoading && IconLeft && <IconLeft className={cn('h-4 w-4', size === 'sm' ? 'h-3.5 w-3.5' : '')} />}
      <span>{children}</span>
      {!isLoading && IconRight && <IconRight className={cn('h-4 w-4', size === 'sm' ? 'h-3.5 w-3.5' : '')} />}
    </>
  )

  const combinedClasses = cn(variants[variant], sizes[size], baseStyles, className)
  const isButtonDisabled = disabled || isLoading

  if (animated && !isButtonDisabled) {
    return (
      <motion.button
        ref={ref}
        type={type}
        className={combinedClasses}
        onClick={onClick}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        {...props}
      >
        {buttonContent}
      </motion.button>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      className={combinedClasses}
      disabled={isButtonDisabled}
      onClick={onClick}
      {...props}
    >
      {buttonContent}
    </button>
  )
})

Button.displayName = 'Button'
