import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { 
  Wrench, 
  History, 
  BarChart3, 
  Search, 
  LogOut, 
  Home, 
  Settings, 
  User 
} from 'lucide-react'

/**
 * Dashboard Layout for administrative panels, analytics, and session history.
 * Built with a responsive sticky sidebar navigation and full responsive control.
 */
export default function DashboardLayout() {
  const location = useLocation()

  const navItems = [
    { label: 'Overview', path: ROUTES.DASHBOARD, icon: Home },
    { label: 'Session History', path: ROUTES.DASHBOARD_HISTORY, icon: History },
    { label: 'Diagnostics Analytics', path: ROUTES.DASHBOARD_ANALYTICS, icon: BarChart3 },
    { label: 'Troubleshoot Client', path: ROUTES.TROUBLESHOOT, icon: Wrench },
    { label: 'AI Diagnostic Search', path: ROUTES.AI_SEARCH, icon: Search },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200/80 bg-white dark:bg-slate-900 dark:border-slate-800/80">
        <div className="h-16 px-6 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm tracking-wider">
            FT
          </div>
          <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
            FUTech <span className="text-blue-500 font-normal">Console</span>
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-1">
          <Link
            to="#"
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 rounded-lg"
          >
            <Settings className="h-4.5 w-4.5" />
            System Settings
          </Link>
          <Link
            to={ROUTES.LANDING}
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg"
          >
            <LogOut className="h-4.5 w-4.5" />
            Exit Console
          </Link>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar header */}
        <header className="h-16 border-b border-slate-200/80 bg-white dark:bg-slate-900 dark:border-slate-800/80 px-6 flex items-center justify-between">
          <h2 className="text-sm font-semibold font-mono uppercase tracking-wider text-slate-500">
            Diagnostics Hub / Live Environment
          </h2>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors">
              <User className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Content canvas */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
