import React from 'react'
import { AppProvider } from '@/context/AppContext'

/**
 * Higher Order Component to wrap root application with all context providers.
 */
export default function AppProviders({ children }) {
  return (
    <AppProvider>
      {children}
    </AppProvider>
  )
}
