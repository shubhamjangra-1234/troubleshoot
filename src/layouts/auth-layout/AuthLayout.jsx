import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'

/**
 * Auth Layout for hosting login, password resets, and account setup screens.
 * Focuses attention entirely on the centralized login card with soft industrial shadows.
 */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12 sm:px-6 lg:px-8 font-sans">
      <div className="w-full max-w-md space-y-8 flex flex-col items-center">
        <Link to={ROUTES.LANDING} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-base tracking-wider">
            FT
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            FUTech <span className="text-blue-600 font-normal">Troubleshoot</span>
          </span>
        </Link>
        
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-industrial-lg p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
