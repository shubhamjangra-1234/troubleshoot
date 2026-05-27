/**
 * Global application and integration configurations.
 */
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  enableTelemetrySocket: true,
  offlineCacheDuration: 86400 * 1000 // 24 hours
}
