/**
 * Simplified Route Paths for the Injection Moulding Troubleshooting application.
 * Consolidates all nested routes into single top-level endpoints.
 */
export const ROUTES = {
  LANDING: '/',
  TROUBLESHOOT: '/troubleshoot',
  
  // Backward compatibility mappings (pointing to unified wizard endpoint)
  MACHINE_SELECT: '/troubleshoot',
  PROBLEM_SELECT: '/troubleshoot',
  ENGINE: '/troubleshoot',
  
  // Public/Inactive page stubs redirecting to landing
  LOGIN: '/',
  DASHBOARD: '/',
  AI_SEARCH: '/',
}
