import React from 'react'
import { Navbar } from '@/shared/components/navigation/Navbar'

/**
 * Main Layout for public pages (Landing Page).
 * Incorporates the shared responsive Navbar and standardizes basic page flow.
 */
export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased">
      {/* Shared Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-20">
        {children}
      </main>
    </div>
  )
}
