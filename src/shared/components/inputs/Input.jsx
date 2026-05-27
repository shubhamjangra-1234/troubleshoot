import React from 'react'
import { cn } from '@/shared/lib/utils'
import { Label } from '../typography/Typography'

/**
 * Reusable form Input component that handles standard states, labels, 
 * description text, icons, and validation error messages dynamically.
 */
export const Input = React.forwardRef(({
  className,
  type = 'text',
  label,
  error,
  helperText,
  iconLeft: IconLeft,
  iconRight: IconRight,
  disabled = false,
  id,
  required = false,
  ...props
}, ref) => {
  const inputId = id || React.useId()
  const errorId = `${inputId}-error`
  const helperId = `${inputId}-helper`

  return (
    <div className="flex flex-col w-full gap-1.5 font-sans">
      {label && (
        <Label htmlFor={inputId} className={cn(error ? 'text-red-500 dark:text-red-400' : '')}>
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      
      <div className="relative flex items-center">
        {IconLeft && (
          <div className="absolute left-3 text-slate-400 pointer-events-none">
            <IconLeft className="h-4.5 w-4.5" />
          </div>
        )}
        
        <input
          id={inputId}
          type={type}
          className={cn(
            'flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:ring-offset-0 focus-visible:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 transition-all dark:border-slate-800 dark:bg-slate-950 dark:placeholder:text-slate-500 dark:focus-visible:ring-blue-500/20',
            IconLeft ? 'pl-10' : '',
            IconRight ? 'pr-10' : '',
            error ? 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20 dark:border-red-500' : '',
            className
          )}
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={
            error ? errorId : helperText ? helperId : undefined
          }
          required={required}
          {...props}
        />

        {IconRight && (
          <div className="absolute right-3 text-slate-400 pointer-events-none">
            <IconRight className="h-4.5 w-4.5" />
          </div>
        )}
      </div>

      {error ? (
        <p id={errorId} className="text-xs text-red-500 dark:text-red-400 font-mono mt-0.5 leading-none">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-0.5 leading-none">
          {helperText}
        </p>
      ) : null}
    </div>
  )
})

Input.displayName = 'Input'
