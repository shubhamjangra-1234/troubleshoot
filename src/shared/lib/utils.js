import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combines multiple tailwind classes and resolves conflicts using tailwind-merge.
 * @param {...(string|boolean|null|undefined|object|array)} inputs - Class names, conditional objects, or arrays of classes.
 * @returns {string} - Merged Tailwind CSS class list.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
