import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { Button } from '@/shared/components/buttons/Button'
import { Menu, X, Activity } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

/**
 * Reusable Navbar with a transparent blur scroll transition, 
 * responsive mobile drawer, and minimal industrial branding.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll helper for sections
  const handleScrollTo = (id) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { label: 'Home', path: ROUTES.LANDING, sectionId: 'hero' },
    { label: 'Machines', path: ROUTES.LANDING, sectionId: 'categories' },
    { label: 'Problems', path: ROUTES.LANDING, sectionId: 'problems' },
    { label: 'Troubleshoot', path: ROUTES.TROUBLESHOOT },
  ]

  const isCurrentPath = (path) => location.pathname === path

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 font-sans border-b border-transparent',
        isScrolled
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-md shadow-industrial-sm border-slate-200/50 dark:border-slate-800/50 py-3.5'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to={ROUTES.LANDING} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-950 font-mono font-bold text-sm tracking-wider group-hover:bg-blue-600 dark:group-hover:bg-blue-600 group-hover:text-white transition-colors">
            FT
          </div>
          <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
            FUTech <span className="text-slate-500 font-normal dark:text-slate-400">Troubleshoot</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <React.Fragment key={item.label}>
                {item.sectionId && location.pathname === ROUTES.LANDING ? (
                  <button
                    onClick={() => handleScrollTo(item.sectionId)}
                    className="text-sm font-medium text-slate-650 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={cn(
                      'text-sm font-medium transition-colors hover:text-blue-600',
                      isCurrentPath(item.path) ? 'text-blue-600' : 'text-slate-650'
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>

          <Link to={ROUTES.TROUBLESHOOT}>
            <Button size="sm" className="font-medium bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100">
              Start Diagnosis
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-2"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-x-0 top-[60px] z-40 w-full bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 shadow-industrial-lg p-6 space-y-4 md:hidden transition-all duration-300 transform origin-top',
          isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <React.Fragment key={item.label}>
              {item.sectionId && location.pathname === ROUTES.LANDING ? (
                <button
                  onClick={() => handleScrollTo(item.sectionId)}
                  className="text-left text-base font-medium text-slate-700 hover:text-blue-600 transition-colors py-2 border-b border-slate-50 dark:border-slate-900"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors py-2 border-b border-slate-50 dark:border-slate-900"
                >
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          ))}
          
          <Link to={ROUTES.TROUBLESHOOT} onClick={() => setIsOpen(false)}>
            <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 mt-2">
              Start Diagnosis
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
