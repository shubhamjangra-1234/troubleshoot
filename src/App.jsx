import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Lazy-loaded pages with explicit index.jsx targets to prevent Vite ERR_ABORTED 404
const LandingPage = lazy(() => import('@/modules/landing/index.jsx'))
const TroubleshootPage = lazy(() => import('@/modules/troubleshoot/index.jsx'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/troubleshoot',
    element: <TroubleshootPage />,
  },
  // Catch-all route to redirect back to landing
  {
    path: '*',
    element: <LandingPage />,
  }
])

function App() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
        <div className="w-8 h-8 border-2 border-slate-900 border-t-transparent dark:border-white dark:border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mt-4 uppercase tracking-wider">
          Initializing Diagnostics Gateway...
        </span>
      </div>
    }>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App
