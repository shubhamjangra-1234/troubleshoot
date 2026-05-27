import { useTroubleshootContext } from '@/context/TroubleshootContext'

/**
 * Scalable hook that wraps TroubleshootContext.
 * Decouples presentation components from the raw React Context implementation.
 */
export function useTroubleshoot() {
  return useTroubleshootContext()
}
