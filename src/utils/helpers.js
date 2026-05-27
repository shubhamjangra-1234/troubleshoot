/**
 * Centralized utility helper functions.
 */

/**
 * Formats a date to local string format.
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}
