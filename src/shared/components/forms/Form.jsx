import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable Form component that wraps native form submissions and manages focus/prevention.
 */
export const Form = React.forwardRef(({
  className,
  onSubmit,
  children,
  noValidate = true,
  ...props
}, ref) => {
  const handleSubmit = (event) => {
    if (onSubmit) {
      event.preventDefault()
      onSubmit(event)
    }
  }

  return (
    <form
      ref={ref}
      onSubmit={handleSubmit}
      className={cn('space-y-6 w-full', className)}
      noValidate={noValidate}
      {...props}
    >
      {children}
    </form>
  )
})

Form.displayName = 'Form'

/**
 * Reusable FormGroup container to group inputs, labels, and layouts logically (e.g. half-width columns).
 */
export const FormGroup = ({
  className,
  children,
  direction = 'col',
  ...props
}) => {
  const directions = {
    col: 'flex flex-col space-y-4',
    row: 'flex flex-row space-x-4 space-y-0',
    grid2: 'grid grid-cols-1 md:grid-cols-2 gap-4',
    grid3: 'grid grid-cols-1 md:grid-cols-3 gap-4',
  }

  return (
    <div
      className={cn(directions[direction], className)}
      {...props}
    >
      {children}
    </div>
  )
}
FormGroup.displayName = 'FormGroup'
